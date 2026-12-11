package library

import (
	"archive/zip"
	"encoding/xml"
	"fmt"
	"io"
	"net/url"
	"path"
	"strings"
)

type opfPackage struct {
	Metadata struct {
		Title       string    `xml:"http://purl.org/dc/elements/1.1/ title"`
		Creator     string    `xml:"http://purl.org/dc/elements/1.1/ creator"`
		Language    string    `xml:"http://purl.org/dc/elements/1.1/ language"`
		Identifier  string    `xml:"http://purl.org/dc/elements/1.1/ identifier"`
		Description string    `xml:"http://purl.org/dc/elements/1.1/ description"`
		Meta        []opfMeta `xml:"meta"`
	} `xml:"metadata"`
	Manifest struct {
		Items []opfItem `xml:"item"`
	} `xml:"manifest"`
	Spine struct {
		Toc  string `xml:"toc,attr"`
		Refs []struct {
			IDRef string `xml:"idref,attr"`
		} `xml:"itemref"`
	} `xml:"spine"`
}

type opfMeta struct {
	Name    string `xml:"name,attr"`
	Content string `xml:"content,attr"`
}

type opfItem struct {
	ID         string `xml:"id,attr"`
	Href       string `xml:"href,attr"`
	MediaType  string `xml:"media-type,attr"`
	Properties string `xml:"properties,attr"`
}

type containerXML struct {
	Rootfiles []struct {
		FullPath string `xml:"full-path,attr"`
	} `xml:"rootfiles>rootfile"`
}

type ncxDocument struct {
	NavMap struct {
		Points []ncxPoint `xml:"navPoint"`
	} `xml:"navMap"`
}

type ncxPoint struct {
	Label struct {
		Text string `xml:"text"`
	} `xml:"navLabel"`
	Content struct {
		Src string `xml:"src,attr"`
	} `xml:"content"`
	Children []ncxPoint `xml:"navPoint"`
}

// parseEPUB 解析 EPUB：container.xml → OPF → spine + TOC + 封面。
func parseEPUB(filePath string) (Parsed, error) {
	zr, err := zip.OpenReader(filePath)
	if err != nil {
		return Parsed{}, fmt.Errorf("library: open epub: %w", err)
	}
	defer func() { _ = zr.Close() }()

	containerRaw, err := readZipEntry(&zr.Reader, "META-INF/container.xml")
	if err != nil {
		return Parsed{}, fmt.Errorf("library: missing container.xml: %w", err)
	}
	var container containerXML
	if err := xml.Unmarshal(containerRaw, &container); err != nil {
		return Parsed{}, fmt.Errorf("library: parse container.xml: %w", err)
	}
	if len(container.Rootfiles) == 0 {
		return Parsed{}, fmt.Errorf("library: container.xml has no rootfile")
	}

	opfPath := strings.TrimPrefix(container.Rootfiles[0].FullPath, "/")
	opfRaw, err := readZipEntry(&zr.Reader, opfPath)
	if err != nil {
		return Parsed{}, fmt.Errorf("library: read opf %s: %w", opfPath, err)
	}
	var pkg opfPackage
	if err := xml.Unmarshal(opfRaw, &pkg); err != nil {
		return Parsed{}, fmt.Errorf("library: parse opf: %w", err)
	}

	baseDir := path.Dir(opfPath)
	if baseDir == "." {
		baseDir = ""
	}

	items := make(map[string]opfItem, len(pkg.Manifest.Items))
	for _, item := range pkg.Manifest.Items {
		items[item.ID] = item
	}

	metaHref := make(map[string]opfMeta, len(pkg.Metadata.Meta))
	for _, m := range pkg.Metadata.Meta {
		metaHref[m.Name] = m
	}

	out := Parsed{Format: FormatEPUB}
	out.Meta.Title = strings.TrimSpace(pkg.Metadata.Title)
	out.Meta.Author = strings.TrimSpace(pkg.Metadata.Creator)
	out.Meta.Language = strings.TrimSpace(pkg.Metadata.Language)
	out.Meta.Identifier = strings.TrimSpace(pkg.Metadata.Identifier)
	out.Meta.Description = strings.TrimSpace(pkg.Metadata.Description)

	// 封面：优先 properties=cover-image，其次 meta name=cover 指向的 id
	for _, item := range pkg.Manifest.Items {
		if strings.Contains(item.Properties, "cover-image") {
			out.Meta.CoverHref = resolveHref(baseDir, item.Href)
			break
		}
	}
	if out.Meta.CoverHref == "" {
		if m, ok := metaHref["cover"]; ok && m.Content != "" {
			if item, ok := items[m.Content]; ok {
				out.Meta.CoverHref = resolveHref(baseDir, item.Href)
			}
		}
	}

	// TOC：EPUB3 nav 优先，退回 EPUB2 NCX
	toc := map[string]navEntry{}
	if navHref := findNavHref(pkg.Manifest.Items); navHref != "" {
		if entries, err := parseNav(&zr.Reader, resolveHref(baseDir, navHref)); err == nil {
			toc = entries
		} else {
			out.Warnings = append(out.Warnings, "parse nav toc: "+err.Error())
		}
	}
	if len(toc) == 0 {
		ncxHref := ""
		if pkg.Spine.Toc != "" {
			if item, ok := items[pkg.Spine.Toc]; ok {
				ncxHref = item.Href
			}
		}
		if ncxHref == "" {
			for _, item := range pkg.Manifest.Items {
				if item.MediaType == "application/x-dtbncx+xml" {
					ncxHref = item.Href
					break
				}
			}
		}
		if ncxHref != "" {
			if entries, err := parseNCX(&zr.Reader, resolveHref(baseDir, ncxHref)); err == nil {
				toc = entries
			} else {
				out.Warnings = append(out.Warnings, "parse NCX toc: "+err.Error())
			}
		}
	}

	for ordinal, ref := range pkg.Spine.Refs {
		item, ok := items[ref.IDRef]
		if !ok {
			out.Warnings = append(out.Warnings, "spine references unknown id: "+ref.IDRef)
			continue
		}
		href := resolveHref(baseDir, item.Href)

		ch := Chapter{Ordinal: ordinal, Href: href}
		if entry, ok := toc[href]; ok {
			ch.Title = entry.Title
			ch.Depth = entry.Depth
		}

		if raw, err := readZipEntry(&zr.Reader, href); err == nil {
			ch.CharCount = countVisibleChars(raw)
		}
		out.Chapters = append(out.Chapters, ch)
	}

	if len(out.Chapters) == 0 {
		return Parsed{}, fmt.Errorf("library: epub spine is empty")
	}
	return out, nil
}

type navEntry struct {
	Title string
	Depth int
}

func findNavHref(items []opfItem) string {
	for _, item := range items {
		if strings.Contains(item.Properties, "nav") {
			return item.Href
		}
	}
	return ""
}

func parseNav(zr *zip.Reader, href string) (map[string]navEntry, error) {
	raw, err := readZipEntry(zr, href)
	if err != nil {
		return nil, err
	}
	baseDir := path.Dir(href)
	if baseDir == "." {
		baseDir = ""
	}

	out := map[string]navEntry{}
	dec := xml.NewDecoder(strings.NewReader(string(raw)))
	depth := 0
	var currentHref string
	var text strings.Builder
	inAnchor := false

	for {
		tok, err := dec.Token()
		if err == io.EOF {
			break
		}
		if err != nil {
			return out, err
		}
		switch t := tok.(type) {
		case xml.StartElement:
			switch t.Name.Local {
			case "ol", "ul":
				depth++
			case "a":
				inAnchor = true
				currentHref = ""
				for _, attr := range t.Attr {
					if attr.Name.Local == "href" {
						currentHref = attr.Value
					}
				}
				text.Reset()
			}
		case xml.EndElement:
			switch t.Name.Local {
			case "ol", "ul":
				if depth > 0 {
					depth--
				}
			case "a":
				if inAnchor && currentHref != "" {
					resolved := resolveHref(baseDir, currentHref)
					label := strings.TrimSpace(text.String())
					d := depth - 1
					if d < 0 {
						d = 0
					}
					if _, exists := out[resolved]; !exists {
						out[resolved] = navEntry{Title: label, Depth: d}
					}
				}
				inAnchor = false
			}
		case xml.CharData:
			if inAnchor {
				text.Write(t)
			}
		}
	}
	return out, nil
}

func parseNCX(zr *zip.Reader, href string) (map[string]navEntry, error) {
	raw, err := readZipEntry(zr, href)
	if err != nil {
		return nil, err
	}
	var doc ncxDocument
	if err := xml.Unmarshal(raw, &doc); err != nil {
		return nil, err
	}

	baseDir := path.Dir(href)
	if baseDir == "." {
		baseDir = ""
	}

	out := map[string]navEntry{}
	var walk func(points []ncxPoint, depth int)
	walk = func(points []ncxPoint, depth int) {
		for _, p := range points {
			if p.Content.Src != "" {
				resolved := resolveHref(baseDir, p.Content.Src)
				if _, exists := out[resolved]; !exists {
					out[resolved] = navEntry{Title: strings.TrimSpace(p.Label.Text), Depth: depth}
				}
			}
			walk(p.Children, depth+1)
		}
	}
	walk(doc.NavMap.Points, 0)
	return out, nil
}

func readZipEntry(zr *zip.Reader, name string) ([]byte, error) {
	rc, err := zr.Open(name)
	if err != nil {
		return nil, err
	}
	defer func() { _ = rc.Close() }()
	return io.ReadAll(rc)
}

// resolveHref 把 href 相对于 base 解析成 zip 内路径，去掉锚点与查询串。
func resolveHref(baseDir, href string) string {
	h := strings.TrimSpace(href)
	if h == "" || strings.Contains(h, "://") {
		return ""
	}
	if i := strings.IndexByte(h, '#'); i >= 0 {
		h = h[:i]
	}
	if i := strings.IndexByte(h, '?'); i >= 0 {
		h = h[:i]
	}
	if decoded, err := url.PathUnescape(h); err == nil {
		h = decoded
	}
	h = strings.TrimPrefix(h, "/")
	if baseDir == "" {
		return path.Clean(h)
	}
	return path.Clean(path.Join(baseDir, h))
}
