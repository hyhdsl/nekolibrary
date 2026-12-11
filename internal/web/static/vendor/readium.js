(()=>{var Ma=Object.defineProperty;var ht=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var ct=(n,t)=>{for(var e in t)Ma(n,e,{get:t[e],enumerable:!0})};var ia={};ct(ia,{default:()=>Jh});var Jh,oa=ht(()=>{Jh=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

@-ms-viewport{
  width:device-width;
}

@viewport{
  width:device-width;
  zoom:1;
}

:root{

  --RS__sans-serif-ja-v:'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Hiragino Kaku Gothic Pro', '\u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3', 'YuGothic', 'Yu Gothic Medium', 'BIZ UDGothic', 'Yu Gothic', '\uFF2D\uFF33\u30B4\u30B7\u30C3\u30AF', 'MS Gothic', sans-serif;

  --RS__serif-ja-v:'Hiragino Mincho ProN', 'Hiragino Mincho Pro', 'YuMincho', 'BIZ UDMincho', 'Yu Mincho', '\uFF2D\uFF33\u660E\u671D', 'MS Mincho', serif;

  --RS__sans-serif-ja:'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Hiragino Kaku Gothic Pro', '\u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3', 'YuGothic', 'Yu Gothic Medium', 'BIZ UDPGothic', 'Yu Gothic', '\uFF2D\uFF33 \uFF30\u30B4\u30B7\u30C3\u30AF', 'MS PGothic', sans-serif;

  --RS__serif-ja:'Hiragino Mincho ProN', 'Hiragino Mincho Pro', 'YuMincho', 'BIZ UDPMincho', 'Yu Mincho', '\uFF2D\uFF33 \uFF30\u660E\u671D', 'MS PMincho', serif;

  --RS__monospaceTf:ui-monospace, 'Andale Mono', 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace;

  --RS__humanistTf:Seravek, Calibri, 'Gill Sans Nova', Roboto, Ubuntu, 'DejaVu Sans', source-sans-pro, sans-serif;

  --RS__sansTf:-ui-sans-serif, -apple-system, system-ui, BlinkMacSystemFont, 'Segoe UI Variable', 'Segoe UI', Inter, Roboto, 'Helvetica Neue', 'Arial Nova', 'Liberation Sans', Arial, sans-serif;

  --RS__modernTf:Athelas, Constantia, Charter, 'Bitstream Charter', Cambria, 'Georgia Pro', Georgia, serif;

  --RS__oldStyleTf:'Iowan Old Style', Sitka, 'Sitka Text', Palatino, 'Book Antiqua', 'URW Palladio L', P052, serif;

  --RS__zh-HK-lineHeightCompensation:1.167;

  --RS__zh-HK-baseFontFamily:'\u65B9\u9AD4', 'PingFang HK', '\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-TW-lineHeightCompensation:1.167;

  --RS__zh-TW-baseFontFamily:'\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-Hant-lineHeightCompensation:1.167;

  --RS__zh-Hant-baseFontFamily:'\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-lineHeightCompensation:1.167;

  --RS__zh-baseFontFamily:'\u65B9\u4F53', 'PingFang SC', '\u9ED1\u4F53', 'Heiti SC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK SC', sans-serif;

  --RS__th-lineHeightCompensation:1.067;

  --RS__th-baseFontFamily:Thonburi, 'Leelawadee UI', 'Cordia New', Roboto, Noto, 'Noto Sans Thai', sans-serif;

  --RS__te-baseFontFamily:'Kohinoor Telugu', 'Telugu Sangam MN', 'Nirmala UI', Gautami, Roboto, Noto, 'Noto Sans Telugu', sans-serif;

  --RS__ta-lineHeightCompensation:1.067;

  --RS__ta-baseFontFamily:'Tamil Sangam MN', 'Nirmala UI', Latha, Roboto, Noto, 'Noto Sans Tamil', sans-serif;

  --RS__si-lineHeightCompensation:1.167;

  --RS__si-baseFontFamily:'Sinhala Sangam MN', 'Nirmala UI', 'Iskoola Pota', Roboto, Noto, 'Noto Sans Sinhala', sans-serif;

  --RS__pa-lineHeightCompensation:1.1;

  --RS__pa-baseFontFamily:'Gurmukhi MN', 'Nirmala UI', Kartika, Roboto, Noto, 'Noto Sans Gurmukhi', sans-serif;

  --RS__or-lineHeightCompensation:1.167;

  --RS__or-baseFontFamily:'Oriya Sangam MN', 'Nirmala UI', Kalinga, Roboto, Noto, 'Noto Sans Oriya', sans-serif;

  --RS__ml-lineHeightCompensation:1.067;

  --RS__ml-baseFontFamily:'Malayalam Sangam MN', 'Nirmala UI', Kartika, Roboto, Noto, 'Noto Sans Malayalam', sans-serif;

  --RS__lo-baseFontFamily:'Lao Sangam MN', 'Leelawadee UI', 'Lao UI', Roboto, Noto, 'Noto Sans Lao', sans-serif;

  --RS__ko-lineHeightCompensation:1.167;

  --RS__ko-baseFontFamily:'Nanum Gothic', 'Apple SD Gothic Neo', 'Malgun Gothic', Roboto, Noto, 'Noto Sans CJK KR', sans-serif;

  --RS__kn-lineHeightCompensation:1.1;

  --RS__kn-baseFontFamily:'Kannada Sangam MN', 'Nirmala UI', Tunga, Roboto, Noto, 'Noto Sans Kannada', sans-serif;

  --RS__km-lineHeightCompensation:1.067;

  --RS__km-baseFontFamily:'Khmer Sangam MN', 'Leelawadee UI', 'Khmer UI', Roboto, Noto, 'Noto Sans Khmer', sans-serif;

  --RS__ja-lineHeightCompensation:1.167;

  --RS__ja-baseFontFamily:YuGothic, 'Hiragino Maru Gothic ProN', 'Hiragino Sans', 'Yu Gothic UI', 'Meiryo UI', 'MS Gothic', Roboto, Noto, 'Noto Sans CJK JP', sans-serif;

  --RS__iu-baseFontFamily:'Euphemia UCAS', Euphemia, Roboto, Noto, 'Noto Sans Canadian Aboriginal', sans-serif;

  --RS__hy-baseFontFamily:Mshtakan, Sylfaen, Roboto, Noto, 'Noto Serif Armenian', serif;

  --RS__hi-lineHeightCompensation:1.1;

  --RS__hi-baseFontFamily:'Kohinoor Devanagari', 'Devanagari Sangam MN', Kokila, 'Nirmala UI', Roboto, Noto, 'Noto Sans Devanagari', sans-serif;

  --RS__he-lineHeightCompensation:1.1;

  --RS__he-baseFontFamily:'New Peninim MT', 'Arial Hebrew', Gisha, 'Times New Roman', Roboto, Noto, 'Noto Sans Hebrew', sans-serif;

  --RS__gu-lineHeightCompensation:1.167;

  --RS__gu-baseFontFamily:'Gujarati Sangam MN', 'Nirmala UI', Shruti, Roboto, Noto, 'Noto Sans Gujarati', sans-serif;

  --RS__fa-baseFontFamily:'Geeza Pro', 'Arabic Typesetting', Roboto, Noto, 'Noto Naskh Arabic', 'Times New Roman', serif;

  --RS__chr-lineHeightCompensation:1.167;

  --RS__chr-baseFontFamily:'Plantagenet Cherokee', Roboto, Noto, 'Noto Sans Cherokee';

  --RS__bo-baseFontFamily:Kailasa, 'Microsoft Himalaya', Roboto, Noto, 'Noto Sans Tibetan', sans-serif;

  --RS__bn-lineHeightCompensation:1.067;

  --RS__bn-baseFontFamily:'Kohinoor Bangla', 'Bangla Sangam MN', Vrinda, Roboto, Noto, 'Noto Sans Bengali', sans-serif;

  --RS__ar-baseFontFamily:'Geeza Pro', 'Arabic Typesetting', Roboto, Noto, 'Noto Naskh Arabic', 'Times New Roman', serif;

  --RS__am-lineHeightCompensation:1.167;

  --RS__am-baseFontFamily:Kefa, Nyala, Roboto, Noto, 'Noto Sans Ethiopic', serif;

  --RS__latin-lineHeightCompensation:1;

  --RS__latin-baseFontFamily:var(--RS__oldStyleTf);
  --RS__baseFontFamily:var(--RS__latin-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__latin-lineHeightCompensation);
  --RS__baseLineHeight:calc(1.5 * var(--RS__lineHeightCompensation));

  --RS__selectionTextColor:inherit;

  --RS__selectionBackgroundColor:#b4d8fe;

  --RS__visitedColor:#551A8B;

  --RS__linkColor:#0000EE;

  --RS__textColor:#121212;

  --RS__backgroundColor:#FFFFFF;
  color:var(--RS__textColor) !important;

  background-color:var(--RS__backgroundColor) !important;
}

::-moz-selection{
  color:var(--RS__selectionTextColor);
  background-color:var(--RS__selectionBackgroundColor);
}

::selection{
  color:var(--RS__selectionTextColor);
  background-color:var(--RS__selectionBackgroundColor);
}

html{
  font-family:var(--RS__baseFontFamily);
  line-height:1.6;
  line-height:var(--RS__baseLineHeight);
  text-rendering:optimizelegibility;
}

h1, h2, h3{
  line-height:normal;
}

:lang(ja),
:lang(zh),
:lang(ko){
  word-wrap:break-word;
  -webkit-line-break:strict;
  -epub-line-break:strict;
  line-break:strict;
}

math{
  font-family:"Latin Modern Math", "STIX Two Math", "XITS Math", "STIX Math", "Libertinus Math", "TeX Gyre Termes Math", "TeX Gyre Bonum Math", "TeX Gyre Schola", "DejaVu Math TeX Gyre", "TeX Gyre Pagella Math", "Asana Math", "Cambria Math", "Lucida Bright Math", "Minion Math", STIXGeneral, STIXSizeOneSym, Symbol, "Times New Roman", serif;
}

:lang(am){
  --RS__baseFontFamily:var(--RS__am-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__am-lineHeightCompensation);
}

:lang(ar){
  --RS__baseFontFamily:var(--RS__ar-baseFontFamily);
}

:lang(bn){
  --RS__baseFontFamily:var(--RS__bn-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__bn-lineHeightCompensation);
}

:lang(bo){
  --RS__baseFontFamily:var(--RS__bo-baseFontFamily);
}

:lang(chr){
  --RS__baseFontFamily:var(--RS__chr-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__chr-lineHeightCompensation);
}

:lang(fa){
  --RS__baseFontFamily:var(--RS__fa-baseFontFamily);
}

:lang(gu){
  --RS__baseFontFamily:var(--RS__gu-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__gu-lineHeightCompensation);
}

:lang(he){
  --RS__baseFontFamily:var(--RS__he-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__he-lineHeightCompensation);
}

:lang(hi){
  --RS__baseFontFamily:var(--RS__hi-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__hi-lineHeightCompensation);
}

:lang(hy){
  --RS__baseFontFamily:var(--RS__hy-baseFontFamily);
}

:lang(iu){
  --RS__baseFontFamily:var(--RS__iu-baseFontFamily);
}

:lang(ja){
  --RS__baseFontFamily:var(--RS__ja-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ja-lineHeightCompensation);
}

:lang(km){
  --RS__baseFontFamily:var(--RS__km-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__km-lineHeightCompensation);
}

:lang(kn){
  --RS__baseFontFamily:var(--RS__kn-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__kn-lineHeightCompensation);
}

:lang(ko){
  --RS__baseFontFamily:var(--RS__ko-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ko-lineHeightCompensation);
}

:lang(lo){
  --RS__baseFontFamily:var(--RS__lo-baseFontFamily);
}

:lang(ml){
  --RS__baseFontFamily:var(--RS__ml-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ml-lineHeightCompensation);
}

:lang(or){
  --RS__baseFontFamily:var(--RS__or-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__or-lineHeightCompensation);
}

:lang(pa){
  --RS__baseFontFamily:var(--RS__pa-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__pa-lineHeightCompensation);
}

:lang(si){
  --RS__baseFontFamily:var(--RS__si-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__si-lineHeightCompensation);
}

:lang(ta){
  --RS__baseFontFamily:var(--RS__ta-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ta-lineHeightCompensation);
}

:lang(te){
  --RS__baseFontFamily:var(--RS__te-baseFontFamily);
}

:lang(th){
  --RS__baseFontFamily:var(--RS__th-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__th-lineHeightCompensation);
}

:lang(zh){
  --RS__baseFontFamily:var(--RS__zh-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-lineHeightCompensation);
}

:lang(zh-Hant){
  --RS__baseFontFamily:var(--RS__zh-Hant-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-Hant-lineHeightCompensation);
}

:lang(zh-TW){
  --RS__baseFontFamily:var(--RS__zh-TW-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-TW-lineHeightCompensation);
}

:lang(zh-HK){
  --RS__baseFontFamily:var(--RS__zh-HK-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-HK-lineHeightCompensation);
}

body{
  widows:2;
  orphans:2;
}

figcaption, th, td{
  widows:1;
  orphans:1;
}

h2, h3, h4, h5, h6, dt,
hr, caption{
  -webkit-column-break-after:avoid;
  page-break-after:avoid;
  break-after:avoid;
}

h1, h2, h3, h4, h5, h6, dt,
figure, tr{
  -webkit-column-break-inside:avoid;
  page-break-inside:avoid;
  break-inside:avoid;
}

body{
  -webkit-hyphenate-character:"\\002D";
  -moz-hyphenate-character:"\\002D";
  -ms-hyphenate-character:"\\002D";
  hyphenate-character:"\\002D";
  -webkit-hyphenate-limit-lines:3;
  -ms-hyphenate-limit-lines:3;
  hyphenate-limit-lines:3;
}

h1, h2, h3, h4, h5, h6, dt,
figcaption, pre, caption, address,
center, code, var{
  -ms-hyphens:none;
  -moz-hyphens:none;
  -webkit-hyphens:none;
  -epub-hyphens:none;
  hyphens:none;
}

body{
  font-variant-numeric:oldstyle-nums proportional-nums;
}

:lang(ja) body,
:lang(zh) body,
:lang(ko) body{
  font-variant-numeric:lining-nums proportional-nums;
}

h1, h2, h3, h4, h5, h6, dt{
  font-variant-numeric:lining-nums proportional-nums;
}

table{
  font-variant-numeric:lining-nums tabular-nums;
}

code, var{
  font-variant-ligatures:none;
  font-variant-numeric:lining-nums tabular-nums slashed-zero;
}

rt{
  font-variant-east-asian:ruby;
}

:lang(ar){
  font-variant-ligatures:common-ligatures;
}

:lang(ko){
  font-kerning:normal;
}

hr{
  color:inherit;
  border-color:currentcolor;
}

table, th, td{
  border-color:currentcolor;
}

figure, blockquote{
  margin:1em 5%;
}

ul, ol{
  padding-left:5%;
}

dd{
  margin-left:5%;
}

pre{
  white-space:pre-wrap;
  -ms-tab-size:2;
  -moz-tab-size:2;
  -webkit-tab-size:2;
  tab-size:2;
}

abbr[title], acronym[title]{
  text-decoration:dotted underline;
}

nobr wbr{
  white-space:normal;
}

ruby > rt, ruby > rp{
  -webkit-user-select:none;
  -moz-user-select:none;
  -ms-user-select:none;
  user-select:none;
}

*:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)),
*:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)),
*:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)),
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) cite, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) dfn, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) em, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) i,
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) cite, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) dfn, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) em, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) i,
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) cite, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) dfn, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) em, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) i{
  font-style:normal;
}

:lang(ja) a,
:lang(zh) a,
:lang(ko) a{
  text-decoration:none;
}

:root{
  --RS__maxMediaWidth:100%;
  --RS__maxMediaHeight:95vh;
  --RS__boxSizingMedia:border-box;
  --RS__boxSizingTable:border-box;
}

a, a span, span a, h1, h2, h3, h4, h5, h6{
  word-wrap:break-word;
}

div{
  max-width:var(--RS__maxMediaWidth);
}

img, svg|svg, video{
  object-fit:contain;

  width:auto;
  height:auto;
  max-width:var(--RS__maxMediaWidth);
  max-height:var(--RS__maxMediaHeight) !important;
  box-sizing:var(--RS__boxSizingMedia);
  -webkit-column-break-inside:avoid;
  page-break-inside:avoid;
  break-inside:avoid;
}

@supports (zoom: 1) and (not ((-webkit-column-axis: horizontal) and (-webkit-column-progression: normal))){

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] img,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] svg|svg,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] video{
    zoom:calc(100% / var(--USER__fontSize));
  }
}

audio{
    max-width:100%;
    -webkit-column-break-inside:avoid;
    page-break-inside:avoid;
    break-inside:avoid;
  }

table{
  max-width:var(--RS__maxMediaWidth);
  box-sizing:var(--RS__boxSizingTable);
}`});var na={};ct(na,{default:()=>Zh});var Zh,ra=ht(()=>{Zh=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

:root{
  --RS__compFontFamily:var(--RS__baseFontFamily);
  --RS__codeFontFamily:var(--RS__monospaceTf);

  --RS__typeScale:1.125;
  --RS__baseFontSize:100%;

  --RS__flowSpacing:1.5rem;
  --RS__paraSpacing:0;
  --RS__paraIndent:1em;

  --RS__linkColor:#0000EE;
  --RS__visitedColor:#551A8B;

  --RS__primaryColor:;
  --RS__secondaryColor:;
}

body{
  font-size:var(--RS__baseFontSize);
  text-align:justify;
}

h1, h2, h3, h4, h5, h6{
  font-family:var(--RS__compFontFamily);
  text-align:right;
}

blockquote, figure, p, pre,
aside, footer, form, hr{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
}

p{
  margin-top:var(--RS__paraSpacing);
  margin-bottom:var(--RS__paraSpacing);
  text-indent:var(--RS__paraIndent);
}

h1 + p, h2 + p, h3 + p, h4 + p, h5 + p, h6 + p,
hr + p{
  text-indent:0;
}

pre{
  font-family:var(--RS__codeFontFamily);
}

code, kbd, samp, tt{
  font-family:var(--RS__codeFontFamily);
}

sub, sup{
  position:relative;
  font-size:67.5%;
  line-height:1;
}

sub{
  bottom:-0.2ex;
}

sup{
  bottom:0;
}

:link{
  color:var(--RS__linkColor);
}

:visited{
  color:var(--RS__visitedColor);
}

h1{
  margin-top:calc(var(--RS__flowSpacing) * 2);
  margin-bottom:calc(var(--RS__flowSpacing) * 2);
  font-size:calc(((1em * var(--RS__typeScale)) * var(--RS__typeScale)) * var(--RS__typeScale));
}

h2{
  margin-top:calc(var(--RS__flowSpacing) * 2);
  margin-bottom:var(--RS__flowSpacing);
  font-size:calc((1em * var(--RS__typeScale)) * var(--RS__typeScale));
}

h3{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
  font-size:calc(1em * var(--RS__typeScale));
}

h4{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
  font-size:1em;
}

h5{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
  font-size:smaller;
}

h6{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:0;
  font-size:smaller;
  font-weight:normal;
}

dl, ol, ul{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
}

table{
  margin:var(--RS__flowSpacing) 0;
  border:1px solid currentcolor;
  border-collapse:collapse;
  empty-cells:show;
}

thead, tbody, tfoot, table > tr{
  vertical-align:top;
}

th{
  text-align:initial;
}

th, td{
  padding:4px;
  border:1px solid currentcolor;
}`});var sa={};ct(sa,{default:()=>Qh});var Qh,aa=ht(()=>{Qh=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

:root{

  --RS__viewportWidth:100%;

  --RS__pageGutter:0;

  --RS__defaultLineLength:100%;

  --RS__colGap:0;

  --RS__colCount:1;

  --RS__colWidth:100vw;
}

@page{
  margin:0 !important;
}

:root{
  position:relative;

  -webkit-column-width:var(--RS__colWidth);
  -moz-column-width:var(--RS__colWidth);
  column-width:var(--RS__colWidth);
  -webkit-column-count:var(--RS__colCount);
  -moz-column-count:var(--RS__colCount);
  column-count:var(--RS__colCount);

  -webkit-column-gap:var(--RS__colGap);
  -moz-column-gap:var(--RS__colGap);
  column-gap:var(--RS__colGap);
  -moz-column-fill:auto;
  column-fill:auto;
  width:var(--RS__viewportWidth);
  height:100vh;
  max-width:var(--RS__viewportWidth);
  max-height:100vh;
  min-width:var(--RS__viewportWidth);
  min-height:100vh;
  padding:0 !important;
  margin:0 !important;
  font-size:1rem !important;
  box-sizing:border-box;
  -webkit-touch-callout:none;
}

body{
  width:100%;
  max-width:var(--RS__defaultLineLength) !important;
  margin:0 auto !important;
  box-sizing:border-box;
}

:root:not([style*="readium-scroll-on"]) body{
  padding:0 var(--RS__pageGutter) !important;
}

:root:not([style*="readium-noOverflow-on"]) body{
  overflow:hidden;
}

@supports (overflow: clip){

   :root:not([style*="readium-noOverflow-on"]){
      overflow:clip;
   }

   :root:not([style*="readium-noOverflow-on"]) body{
      overflow:clip;
      overflow-clip-margin:content-box;
   }
}

:root[style*="readium-scroll-on"]{
  -webkit-columns:auto auto !important;
  -moz-columns:auto auto !important;
  columns:auto auto !important;
  width:auto !important;
  height:auto !important;
  max-width:none !important;
  max-height:none !important;
  min-width:0 !important;
  min-height:0 !important;
}

:root[style*="readium-scroll-on"] body{
  max-width:var(--RS__defaultLineLength) !important;
  box-sizing:border-box !important;
}

:root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]) body{
  overflow:auto;
}

@supports (overflow: clip){

  :root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]){
     overflow:auto;
  }

  :root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]) body{
     overflow:clip;
  }
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingTop"] body{
  padding-top:var(--RS__scrollPaddingTop) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingBottom"] body{
  padding-bottom:var(--RS__scrollPaddingBottom) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingLeft"] body{
  padding-left:var(--RS__scrollPaddingLeft) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingRight"] body{
  padding-right:var(--RS__scrollPaddingRight) !important;
}

:root[style*="--USER__backgroundColor"]{
  background-color:var(--USER__backgroundColor) !important;
}

:root[style*="--USER__backgroundColor"] *{
  background-color:transparent !important;
}

:root[style*="--USER__textColor"]{
  color:var(--USER__textColor) !important;
}

:root[style*="--USER__textColor"] *:not(a){
  color:inherit !important;
  background-color:transparent !important;
  border-color:currentcolor !important;
}

:root[style*="--USER__textColor"] svg text{
  fill:currentcolor !important;
  stroke:none !important;
}

:root[style*="--USER__linkColor"] a:link,
:root[style*="--USER__linkColor"] a:link *{
  color:var(--USER__linkColor) !important;
}

:root[style*="--USER__visitedColor"] a:visited,
:root[style*="--USER__visitedColor"] a:visited *{
  color:var(--USER__visitedColor) !important;
}

:root[style*="--USER__selectionBackgroundColor"][style*="--USER__selectionTextColor"] ::-moz-selection{
  color:var(--USER__selectionTextColor) !important;
  background-color:var(--USER__selectionBackgroundColor) !important;
}

:root[style*="--USER__selectionBackgroundColor"][style*="--USER__selectionTextColor"] ::selection{
  color:var(--USER__selectionTextColor) !important;
  background-color:var(--USER__selectionBackgroundColor) !important;
}

:root[style*="--USER__colCount"]{
  -webkit-column-count:var(--USER__colCount);
  -moz-column-count:var(--USER__colCount);
  column-count:var(--USER__colCount);

  --RS__colWidth:auto;
}

:root[style*="--USER__colCount: 0"],
:root[style*="--USER__colCount:0"]{
  -webkit-column-count:1;
  -moz-column-count:1;
  column-count:1;
}

:root[style*="--USER__colCount: 0"],
:root[style*="--USER__colCount:0"],
:root[style*="--USER__colCount: 1"],
:root[style*="--USER__colCount:1"]{
  --RS__colWidth:100vw;
}

:root[style*="--USER__lineLength"] body{
    max-width:var(--USER__lineLength) !important;
  }

:root[style*="--USER__textAlign"]{
  text-align:var(--USER__textAlign);
}

:root[style*="--USER__textAlign"] body,
:root[style*="--USER__textAlign"] p:not(
  blockquote p,
  figcaption p,
  header p,
  hgroup p,
  :root[style*="readium-experimentalHeaderFiltering-on"] p[class*="title"],
  :root[style*="readium-experimentalHeaderFiltering-on"] div:has(+ *) > h1 + p,
  :root[style*="readium-experimentalHeaderFiltering-on"] div:has(+ *) > p:has(+ h1)
),
:root[style*="--USER__textAlign"] li,
:root[style*="--USER__textAlign"] dd{
  text-align:var(--USER__textAlign) !important;
  -moz-text-align-last:auto !important;
  -epub-text-align-last:auto !important;
  text-align-last:auto !important;
}

:root[style*="--USER__fontFamily"]{
  font-family:var(--USER__fontFamily) !important;
}

:root[style*="--USER__fontFamily"] *{
  font-family:revert !important;
}

:root:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] body{
  zoom:var(--USER__fontSize) !important;
}

:root:not([style*="readium-deprecatedFontSize-on"])[style*="readium-iOSPatch-on"][style*="--USER__fontSize"] body{
  -webkit-text-size-adjust:var(--USER__fontSize) !important;
}

@supports selector(figure:has(> img)){

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> img),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> video),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> svg),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> canvas),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> iframe),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> audio),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> img:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> video:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> svg:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> canvas:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> iframe:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> audio:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] table{
    zoom:calc(100% / var(--USER__fontSize)) !important;
  }

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figcaption,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] caption,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] td,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] th{
    zoom:var(--USER__fontSize) !important;
  }
}

@supports not (zoom: 1){

  :root[style*="--USER__fontSize"]{
    font-size:var(--USER__fontSize) !important;
  }
}

:root[style*="readium-deprecatedFontSize-on"][style*="--USER__fontSize"]{
  font-size:var(--USER__fontSize) !important;
}

:root[style*="--USER__lineHeight"]{
  line-height:var(--USER__lineHeight) !important;
}

:root[style*="--USER__lineHeight"] body,
:root[style*="--USER__lineHeight"] p,
:root[style*="--USER__lineHeight"] li,
:root[style*="--USER__lineHeight"] div{
  line-height:var(--USER__lineHeight) !important;
}

:root[style*="--USER__paraSpacing"] p{
  margin-top:var(--USER__paraSpacing) !important;
  margin-bottom:var(--USER__paraSpacing) !important;
}

:root[style*="--USER__paraIndent"] p:not(
  blockquote p,
  figcaption p,
  header p,
  hgroup p,
  :root[style*="readium-experimentalHeaderFiltering-on"] p[class*="title"],
  :root[style*="readium-experimentalHeaderFiltering-on"] div:has(+ *) > h1 + p,
  :root[style*="readium-experimentalHeaderFiltering-on"] div:has(+ *) > p:has(+ h1)
){
  text-indent:var(--USER__paraIndent) !important;
}

:root[style*="--USER__paraIndent"] p *{
  text-indent:0 !important;
}

:root[style*="--USER__wordSpacing"] h1,
:root[style*="--USER__wordSpacing"] h2,
:root[style*="--USER__wordSpacing"] h3,
:root[style*="--USER__wordSpacing"] h4,
:root[style*="--USER__wordSpacing"] h5,
:root[style*="--USER__wordSpacing"] h6,
:root[style*="--USER__wordSpacing"] p,
:root[style*="--USER__wordSpacing"] li,
:root[style*="--USER__wordSpacing"] div,
:root[style*="--USER__wordSpacing"] dt,
:root[style*="--USER__wordSpacing"] dd{
  word-spacing:var(--USER__wordSpacing) !important;
}

:root[style*="--USER__ligatures"]{
  font-variant-ligatures:var(--USER__ligatures) !important;
}

:root[style*="--USER__ligatures"] *{
  font-variant-ligatures:inherit !important;
}

:root[style*="--USER__fontWeight"] body{
  font-weight:var(--USER__fontWeight) !important;
}

:root[style*="--USER__fontWeight"] b,
:root[style*="--USER__fontWeight"] strong{
  font-weight:bolder;
}

:root[style*="--USER__fontWidth"] body{
  font-stretch:var(--USER__fontWidth) !important;
}

:root[style*="--USER__fontOpticalSizing"] body{
  font-optical-sizing:var(--USER__fontOpticalSizing) !important;
}

:root[style*="readium-blend-on"] svg,
:root[style*="readium-blend-on"] img{
  background-color:transparent !important;
  mix-blend-mode:multiply !important;
}

:root[style*="--USER__darkenImages"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) !important;
  filter:brightness(var(--USER__darkenImages)) !important;
}

:root[style*="readium-darken-on"] img{
  -webkit-filter:brightness(80%) !important;
  filter:brightness(80%) !important;
}

:root[style*="--USER__invertImages"] img{
  -webkit-filter:invert(var(--USER__invertImages)) !important;
  filter:invert(var(--USER__invertImages)) !important;
}

:root[style*="readium-invert-on"] img{
  -webkit-filter:invert(100%) !important;
  filter:invert(100%) !important;
}

:root[style*="--USER__darkenImages"][style*="--USER__invertImages"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) invert(var(--USER__invertImages)) !important;
  filter:brightness(var(--USER__darkenImages)) invert(var(--USER__invertImages)) !important;
}

:root[style*="readium-darken-on"][style*="--USER__invertImages"] img{
  -webkit-filter:brightness(80%) invert(var(--USER__invertImages)) !important;
  filter:brightness(80%) invert(var(--USER__invertImages)) !important;
}

:root[style*="--USER__darkenImages"][style*="readium-invert-on"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) invert(100%) !important;
  filter:brightness(var(--USER__darkenImages)) invert(100%) !important;
}

:root[style*="readium-darken-on"][style*="readium-invert-on"] img{
  -webkit-filter:brightness(80%) invert(100%) !important;
  filter:brightness(80%) invert(100%) !important;
}

:root[style*="--USER__invertGaiji"] img[class*="gaiji"]{
  -webkit-filter:invert(var(--USER__invertGaiji)) !important;
  filter:invert(var(--USER__invertGaiji)) !important;
}

:root[style*="readium-invertGaiji-on"] img[class*="gaiji"]{
  -webkit-filter:invert(100%) !important;
  filter:invert(100%) !important;
}

:root[style*="readium-normalize-on"]{
  --USER__typeScale:1.2;
}

:root[style*="readium-normalize-on"] p,
:root[style*="readium-normalize-on"] li,
:root[style*="readium-normalize-on"] div,
:root[style*="readium-normalize-on"] pre,
:root[style*="readium-normalize-on"] dd{
  font-size:1rem !important;
}

:root[style*="readium-normalize-on"] h1{
  font-size:1.75rem !important;
  font-size:calc(((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h2{
  font-size:1.5rem !important;
  font-size:calc((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h3{
  font-size:1.25rem !important;
  font-size:calc(1rem * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h4,
:root[style*="readium-normalize-on"] h5,
:root[style*="readium-normalize-on"] h6{
  font-size:1rem !important;
}

:root[style*="readium-normalize-on"] small{
  font-size:smaller !important;
}

:root[style*="readium-normalize-on"] sub,
:root[style*="readium-normalize-on"] sup{
  font-size:67.5% !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h1{
  font-size:calc(((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h2{
  font-size:calc((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h3{
  font-size:calc(1rem * var(--USER__typeScale)) !important;
}

:root[style*="readium-iPadOSPatch-on"] body{
  -webkit-text-size-adjust:none;
}

:root[style*="readium-iPadOSPatch-on"] p, 
:root[style*="readium-iPadOSPatch-on"] h1, 
:root[style*="readium-iPadOSPatch-on"] h2, 
:root[style*="readium-iPadOSPatch-on"] h3, 
:root[style*="readium-iPadOSPatch-on"] h4, 
:root[style*="readium-iPadOSPatch-on"] h5, 
:root[style*="readium-iPadOSPatch-on"] h6, 
:root[style*="readium-iPadOSPatch-on"] li, 
:root[style*="readium-iPadOSPatch-on"] th, 
:root[style*="readium-iPadOSPatch-on"] td, 
:root[style*="readium-iPadOSPatch-on"] dt, 
:root[style*="readium-iPadOSPatch-on"] dd, 
:root[style*="readium-iPadOSPatch-on"] pre, 
:root[style*="readium-iPadOSPatch-on"] address, 
:root[style*="readium-iPadOSPatch-on"] details, 
:root[style*="readium-iPadOSPatch-on"] summary,
:root[style*="readium-iPadOSPatch-on"] figcaption,
:root[style*="readium-iPadOSPatch-on"] div:not(:has(p, h1, h2, h3, h4, h5, h6, li, th, td, dt, dd, pre, address, aside, details, figcaption, summary)),
:root[style*="readium-iPadOSPatch-on"] aside:not(:has(p, h1, h2, h3, h4, h5, h6, li, th, td, dt, dd, pre, address, aside, details, figcaption, summary)){
  -webkit-text-zoom:reset;
}

:root[style*="readium-iPadOSPatch-on"] abbr, 
:root[style*="readium-iPadOSPatch-on"] b, 
:root[style*="readium-iPadOSPatch-on"] bdi, 
:root[style*="readium-iPadOSPatch-on"] bdo, 
:root[style*="readium-iPadOSPatch-on"] cite, 
:root[style*="readium-iPadOSPatch-on"] code, 
:root[style*="readium-iPadOSPatch-on"] dfn, 
:root[style*="readium-iPadOSPatch-on"] em, 
:root[style*="readium-iPadOSPatch-on"] i, 
:root[style*="readium-iPadOSPatch-on"] kbd, 
:root[style*="readium-iPadOSPatch-on"] mark, 
:root[style*="readium-iPadOSPatch-on"] q, 
:root[style*="readium-iPadOSPatch-on"] rp, 
:root[style*="readium-iPadOSPatch-on"] rt, 
:root[style*="readium-iPadOSPatch-on"] ruby, 
:root[style*="readium-iPadOSPatch-on"] s, 
:root[style*="readium-iPadOSPatch-on"] samp, 
:root[style*="readium-iPadOSPatch-on"] small, 
:root[style*="readium-iPadOSPatch-on"] span, 
:root[style*="readium-iPadOSPatch-on"] strong, 
:root[style*="readium-iPadOSPatch-on"] sub, 
:root[style*="readium-iPadOSPatch-on"] sup, 
:root[style*="readium-iPadOSPatch-on"] time, 
:root[style*="readium-iPadOSPatch-on"] u, 
:root[style*="readium-iPadOSPatch-on"] var{
  -webkit-text-zoom:normal;
}

:root[style*="readium-iPadOSPatch-on"] p:not(:has(b, cite, em, i, q, s, small, span, strong)):first-line{
  -webkit-text-zoom:normal;
}`});var la={};ct(la,{default:()=>tc});var tc,ha=ht(()=>{tc=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

@-ms-viewport{
  width:device-width;
}

@viewport{
  width:device-width;
  zoom:1;
}

:root{

  --RS__sans-serif-ja-v:'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Hiragino Kaku Gothic Pro', '\u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3', 'YuGothic', 'Yu Gothic Medium', 'BIZ UDGothic', 'Yu Gothic', '\uFF2D\uFF33\u30B4\u30B7\u30C3\u30AF', 'MS Gothic', sans-serif;

  --RS__serif-ja-v:'Hiragino Mincho ProN', 'Hiragino Mincho Pro', 'YuMincho', 'BIZ UDMincho', 'Yu Mincho', '\uFF2D\uFF33\u660E\u671D', 'MS Mincho', serif;

  --RS__sans-serif-ja:'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Hiragino Kaku Gothic Pro', '\u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3', 'YuGothic', 'Yu Gothic Medium', 'BIZ UDPGothic', 'Yu Gothic', '\uFF2D\uFF33 \uFF30\u30B4\u30B7\u30C3\u30AF', 'MS PGothic', sans-serif;

  --RS__serif-ja:'Hiragino Mincho ProN', 'Hiragino Mincho Pro', 'YuMincho', 'BIZ UDPMincho', 'Yu Mincho', '\uFF2D\uFF33 \uFF30\u660E\u671D', 'MS PMincho', serif;

  --RS__monospaceTf:ui-monospace, 'Andale Mono', 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace;

  --RS__humanistTf:Seravek, Calibri, 'Gill Sans Nova', Roboto, Ubuntu, 'DejaVu Sans', source-sans-pro, sans-serif;

  --RS__sansTf:-ui-sans-serif, -apple-system, system-ui, BlinkMacSystemFont, 'Segoe UI Variable', 'Segoe UI', Inter, Roboto, 'Helvetica Neue', 'Arial Nova', 'Liberation Sans', Arial, sans-serif;

  --RS__modernTf:Athelas, Constantia, Charter, 'Bitstream Charter', Cambria, 'Georgia Pro', Georgia, serif;

  --RS__oldStyleTf:'Iowan Old Style', Sitka, 'Sitka Text', Palatino, 'Book Antiqua', 'URW Palladio L', P052, serif;

  --RS__zh-HK-lineHeightCompensation:1.167;

  --RS__zh-HK-baseFontFamily:'\u65B9\u9AD4', 'PingFang HK', '\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-TW-lineHeightCompensation:1.167;

  --RS__zh-TW-baseFontFamily:'\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-Hant-lineHeightCompensation:1.167;

  --RS__zh-Hant-baseFontFamily:'\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-lineHeightCompensation:1.167;

  --RS__zh-baseFontFamily:'\u65B9\u4F53', 'PingFang SC', '\u9ED1\u4F53', 'Heiti SC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK SC', sans-serif;

  --RS__th-lineHeightCompensation:1.067;

  --RS__th-baseFontFamily:Thonburi, 'Leelawadee UI', 'Cordia New', Roboto, Noto, 'Noto Sans Thai', sans-serif;

  --RS__te-baseFontFamily:'Kohinoor Telugu', 'Telugu Sangam MN', 'Nirmala UI', Gautami, Roboto, Noto, 'Noto Sans Telugu', sans-serif;

  --RS__ta-lineHeightCompensation:1.067;

  --RS__ta-baseFontFamily:'Tamil Sangam MN', 'Nirmala UI', Latha, Roboto, Noto, 'Noto Sans Tamil', sans-serif;

  --RS__si-lineHeightCompensation:1.167;

  --RS__si-baseFontFamily:'Sinhala Sangam MN', 'Nirmala UI', 'Iskoola Pota', Roboto, Noto, 'Noto Sans Sinhala', sans-serif;

  --RS__pa-lineHeightCompensation:1.1;

  --RS__pa-baseFontFamily:'Gurmukhi MN', 'Nirmala UI', Kartika, Roboto, Noto, 'Noto Sans Gurmukhi', sans-serif;

  --RS__or-lineHeightCompensation:1.167;

  --RS__or-baseFontFamily:'Oriya Sangam MN', 'Nirmala UI', Kalinga, Roboto, Noto, 'Noto Sans Oriya', sans-serif;

  --RS__ml-lineHeightCompensation:1.067;

  --RS__ml-baseFontFamily:'Malayalam Sangam MN', 'Nirmala UI', Kartika, Roboto, Noto, 'Noto Sans Malayalam', sans-serif;

  --RS__lo-baseFontFamily:'Lao Sangam MN', 'Leelawadee UI', 'Lao UI', Roboto, Noto, 'Noto Sans Lao', sans-serif;

  --RS__ko-lineHeightCompensation:1.167;

  --RS__ko-baseFontFamily:'Nanum Gothic', 'Apple SD Gothic Neo', 'Malgun Gothic', Roboto, Noto, 'Noto Sans CJK KR', sans-serif;

  --RS__kn-lineHeightCompensation:1.1;

  --RS__kn-baseFontFamily:'Kannada Sangam MN', 'Nirmala UI', Tunga, Roboto, Noto, 'Noto Sans Kannada', sans-serif;

  --RS__km-lineHeightCompensation:1.067;

  --RS__km-baseFontFamily:'Khmer Sangam MN', 'Leelawadee UI', 'Khmer UI', Roboto, Noto, 'Noto Sans Khmer', sans-serif;

  --RS__ja-lineHeightCompensation:1.167;

  --RS__ja-baseFontFamily:YuGothic, 'Hiragino Maru Gothic ProN', 'Hiragino Sans', 'Yu Gothic UI', 'Meiryo UI', 'MS Gothic', Roboto, Noto, 'Noto Sans CJK JP', sans-serif;

  --RS__iu-baseFontFamily:'Euphemia UCAS', Euphemia, Roboto, Noto, 'Noto Sans Canadian Aboriginal', sans-serif;

  --RS__hy-baseFontFamily:Mshtakan, Sylfaen, Roboto, Noto, 'Noto Serif Armenian', serif;

  --RS__hi-lineHeightCompensation:1.1;

  --RS__hi-baseFontFamily:'Kohinoor Devanagari', 'Devanagari Sangam MN', Kokila, 'Nirmala UI', Roboto, Noto, 'Noto Sans Devanagari', sans-serif;

  --RS__he-lineHeightCompensation:1.1;

  --RS__he-baseFontFamily:'New Peninim MT', 'Arial Hebrew', Gisha, 'Times New Roman', Roboto, Noto, 'Noto Sans Hebrew', sans-serif;

  --RS__gu-lineHeightCompensation:1.167;

  --RS__gu-baseFontFamily:'Gujarati Sangam MN', 'Nirmala UI', Shruti, Roboto, Noto, 'Noto Sans Gujarati', sans-serif;

  --RS__fa-baseFontFamily:'Geeza Pro', 'Arabic Typesetting', Roboto, Noto, 'Noto Naskh Arabic', 'Times New Roman', serif;

  --RS__chr-lineHeightCompensation:1.167;

  --RS__chr-baseFontFamily:'Plantagenet Cherokee', Roboto, Noto, 'Noto Sans Cherokee';

  --RS__bo-baseFontFamily:Kailasa, 'Microsoft Himalaya', Roboto, Noto, 'Noto Sans Tibetan', sans-serif;

  --RS__bn-lineHeightCompensation:1.067;

  --RS__bn-baseFontFamily:'Kohinoor Bangla', 'Bangla Sangam MN', Vrinda, Roboto, Noto, 'Noto Sans Bengali', sans-serif;

  --RS__ar-baseFontFamily:'Geeza Pro', 'Arabic Typesetting', Roboto, Noto, 'Noto Naskh Arabic', 'Times New Roman', serif;

  --RS__am-lineHeightCompensation:1.167;

  --RS__am-baseFontFamily:Kefa, Nyala, Roboto, Noto, 'Noto Sans Ethiopic', serif;

  --RS__latin-lineHeightCompensation:1;

  --RS__latin-baseFontFamily:var(--RS__oldStyleTf);
  --RS__baseFontFamily:var(--RS__latin-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__latin-lineHeightCompensation);
  --RS__baseLineHeight:calc(1.5 * var(--RS__lineHeightCompensation));

  --RS__selectionTextColor:inherit;

  --RS__selectionBackgroundColor:#b4d8fe;

  --RS__visitedColor:#551A8B;

  --RS__linkColor:#0000EE;

  --RS__textColor:#121212;

  --RS__backgroundColor:#FFFFFF;
  color:var(--RS__textColor) !important;

  background-color:var(--RS__backgroundColor) !important;
}

::-moz-selection{
  color:var(--RS__selectionTextColor);
  background-color:var(--RS__selectionBackgroundColor);
}

::selection{
  color:var(--RS__selectionTextColor);
  background-color:var(--RS__selectionBackgroundColor);
}

html{
  font-family:var(--RS__baseFontFamily);
  line-height:1.6;
  line-height:var(--RS__baseLineHeight);
  text-rendering:optimizelegibility;
}

h1, h2, h3{
  line-height:normal;
}

:lang(ja),
:lang(zh),
:lang(ko){
  word-wrap:break-word;
  -webkit-line-break:strict;
  -epub-line-break:strict;
  line-break:strict;
}

math{
  font-family:"Latin Modern Math", "STIX Two Math", "XITS Math", "STIX Math", "Libertinus Math", "TeX Gyre Termes Math", "TeX Gyre Bonum Math", "TeX Gyre Schola", "DejaVu Math TeX Gyre", "TeX Gyre Pagella Math", "Asana Math", "Cambria Math", "Lucida Bright Math", "Minion Math", STIXGeneral, STIXSizeOneSym, Symbol, "Times New Roman", serif;
}

:lang(am){
  --RS__baseFontFamily:var(--RS__am-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__am-lineHeightCompensation);
}

:lang(ar){
  --RS__baseFontFamily:var(--RS__ar-baseFontFamily);
}

:lang(bn){
  --RS__baseFontFamily:var(--RS__bn-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__bn-lineHeightCompensation);
}

:lang(bo){
  --RS__baseFontFamily:var(--RS__bo-baseFontFamily);
}

:lang(chr){
  --RS__baseFontFamily:var(--RS__chr-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__chr-lineHeightCompensation);
}

:lang(fa){
  --RS__baseFontFamily:var(--RS__fa-baseFontFamily);
}

:lang(gu){
  --RS__baseFontFamily:var(--RS__gu-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__gu-lineHeightCompensation);
}

:lang(he){
  --RS__baseFontFamily:var(--RS__he-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__he-lineHeightCompensation);
}

:lang(hi){
  --RS__baseFontFamily:var(--RS__hi-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__hi-lineHeightCompensation);
}

:lang(hy){
  --RS__baseFontFamily:var(--RS__hy-baseFontFamily);
}

:lang(iu){
  --RS__baseFontFamily:var(--RS__iu-baseFontFamily);
}

:lang(ja){
  --RS__baseFontFamily:var(--RS__ja-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ja-lineHeightCompensation);
}

:lang(km){
  --RS__baseFontFamily:var(--RS__km-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__km-lineHeightCompensation);
}

:lang(kn){
  --RS__baseFontFamily:var(--RS__kn-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__kn-lineHeightCompensation);
}

:lang(ko){
  --RS__baseFontFamily:var(--RS__ko-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ko-lineHeightCompensation);
}

:lang(lo){
  --RS__baseFontFamily:var(--RS__lo-baseFontFamily);
}

:lang(ml){
  --RS__baseFontFamily:var(--RS__ml-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ml-lineHeightCompensation);
}

:lang(or){
  --RS__baseFontFamily:var(--RS__or-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__or-lineHeightCompensation);
}

:lang(pa){
  --RS__baseFontFamily:var(--RS__pa-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__pa-lineHeightCompensation);
}

:lang(si){
  --RS__baseFontFamily:var(--RS__si-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__si-lineHeightCompensation);
}

:lang(ta){
  --RS__baseFontFamily:var(--RS__ta-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ta-lineHeightCompensation);
}

:lang(te){
  --RS__baseFontFamily:var(--RS__te-baseFontFamily);
}

:lang(th){
  --RS__baseFontFamily:var(--RS__th-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__th-lineHeightCompensation);
}

:lang(zh){
  --RS__baseFontFamily:var(--RS__zh-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-lineHeightCompensation);
}

:lang(zh-Hant){
  --RS__baseFontFamily:var(--RS__zh-Hant-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-Hant-lineHeightCompensation);
}

:lang(zh-TW){
  --RS__baseFontFamily:var(--RS__zh-TW-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-TW-lineHeightCompensation);
}

:lang(zh-HK){
  --RS__baseFontFamily:var(--RS__zh-HK-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-HK-lineHeightCompensation);
}

body{
  widows:2;
  orphans:2;
}

figcaption, th, td{
  widows:1;
  orphans:1;
}

h2, h3, h4, h5, h6, dt,
hr, caption{
  -webkit-column-break-after:avoid;
  page-break-after:avoid;
  break-after:avoid;
}

h1, h2, h3, h4, h5, h6, dt,
figure, tr{
  -webkit-column-break-inside:avoid;
  page-break-inside:avoid;
  break-inside:avoid;
}

body{
  -webkit-hyphenate-character:"\\002D";
  -moz-hyphenate-character:"\\002D";
  -ms-hyphenate-character:"\\002D";
  hyphenate-character:"\\002D";
  -webkit-hyphenate-limit-lines:3;
  -ms-hyphenate-limit-lines:3;
  hyphenate-limit-lines:3;
}

h1, h2, h3, h4, h5, h6, dt,
figcaption, pre, caption, address,
center, code, var{
  -ms-hyphens:none;
  -moz-hyphens:none;
  -webkit-hyphens:none;
  -epub-hyphens:none;
  hyphens:none;
}

body{
  font-variant-numeric:oldstyle-nums proportional-nums;
}

:lang(ja) body,
:lang(zh) body,
:lang(ko) body{
  font-variant-numeric:lining-nums proportional-nums;
}

h1, h2, h3, h4, h5, h6, dt{
  font-variant-numeric:lining-nums proportional-nums;
}

table{
  font-variant-numeric:lining-nums tabular-nums;
}

code, var{
  font-variant-ligatures:none;
  font-variant-numeric:lining-nums tabular-nums slashed-zero;
}

rt{
  font-variant-east-asian:ruby;
}

:lang(ar){
  font-variant-ligatures:common-ligatures;
}

:lang(ko){
  font-kerning:normal;
}

hr{
  color:inherit;
  border-color:currentcolor;
}

table, th, td{
  border-color:currentcolor;
}

figure, blockquote{
  margin:1em 5%;
}

ul, ol{
  padding-left:5%;
}

dd{
  margin-left:5%;
}

pre{
  white-space:pre-wrap;
  -ms-tab-size:2;
  -moz-tab-size:2;
  -webkit-tab-size:2;
  tab-size:2;
}

abbr[title], acronym[title]{
  text-decoration:dotted underline;
}

nobr wbr{
  white-space:normal;
}

ruby > rt, ruby > rp{
  -webkit-user-select:none;
  -moz-user-select:none;
  -ms-user-select:none;
  user-select:none;
}

*:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)),
*:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)),
*:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)),
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) cite, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) dfn, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) em, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) i,
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) cite, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) dfn, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) em, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) i,
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) cite, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) dfn, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) em, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) i{
  font-style:normal;
}

:lang(ja) a,
:lang(zh) a,
:lang(ko) a{
  text-decoration:none;
}

:root{
  --RS__maxMediaWidth:100%;
  --RS__maxMediaHeight:95vh;
  --RS__boxSizingMedia:border-box;
  --RS__boxSizingTable:border-box;
}

a, a span, span a, h1, h2, h3, h4, h5, h6{
  word-wrap:break-word;
}

div{
  max-width:var(--RS__maxMediaWidth);
}

img, svg|svg, video{
  object-fit:contain;

  width:auto;
  height:auto;
  max-width:var(--RS__maxMediaWidth);
  max-height:var(--RS__maxMediaHeight) !important;
  box-sizing:var(--RS__boxSizingMedia);
  -webkit-column-break-inside:avoid;
  page-break-inside:avoid;
  break-inside:avoid;
}

@supports (zoom: 1) and (not ((-webkit-column-axis: horizontal) and (-webkit-column-progression: normal))){

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] img,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] svg|svg,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] video{
    zoom:calc(100% / var(--USER__fontSize));
  }
}

audio{
    max-width:100%;
    -webkit-column-break-inside:avoid;
    page-break-inside:avoid;
    break-inside:avoid;
  }

table{
  max-width:var(--RS__maxMediaWidth);
  box-sizing:var(--RS__boxSizingTable);
}`});var ca={};ct(ca,{default:()=>ec});var ec,da=ht(()=>{ec=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

:root{

  --RS__compFontFamily:var(--RS__baseFontFamily);
  --RS__codeFontFamily:var(--RS__monospaceTf);

  --RS__typeScale:1.125;
  --RS__baseFontSize:87.5%;

  --RS__flowSpacing:1.5rem;
  --RS__paraSpacing:0;
  --RS__paraIndent:1em;

  --RS__linkColor:#0000EE;
  --RS__visitedColor:#551A8B;

  --RS__primaryColor:;
  --RS__secondaryColor:;
}

:root:lang(zh){
  --RS__paraIndent:2em;
}

:root{
  quotes:"\\201c" "\\201d" "\\2018" "\\2019";
}

body{
  font-size:var(--RS__baseFontSize);
  text-align:justify;
  text-justify:inter-character;
}

h1, h2, h3, h4, h5, h6{
  font-family:var(--RS__baseFontFamily);
  text-align:left;
  text-align:start;
}

blockquote, figure, p, pre,
aside, footer, form, hr{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
}

p{
  margin-top:var(--RS__paraSpacing);
  margin-bottom:var(--RS__paraSpacing);
  text-indent:var(--RS__paraIndent);
}

pre{
  font-family:var(--RS__codeFontFamily);
}

code, kbd, samp, tt{
  font-family:var(--RS__codeFontFamily);
}

sub, sup{
  position:relative;
  font-size:67.5%;
  line-height:1;
}

sub{
  bottom:-0.2ex;
}

sup{
  bottom:0;
}

em{
  -webkit-text-emphasis:dot;
  -epub-text-emphasis:dot;
  text-emphasis:dot;
}

:link{
  color:var(--RS__linkColor);
}

:visited{
  color:var(--RS__visitedColor);
}

h1{
  margin-top:calc(var(--RS__flowSpacing) * 2);
  margin-bottom:calc(var(--RS__flowSpacing) * 2);
  font-size:calc(((1em * var(--RS__typeScale)) * var(--RS__typeScale)) * var(--RS__typeScale));
  text-align:center;
}

h2{
  margin-top:calc(var(--RS__flowSpacing) * 2);
  margin-bottom:var(--RS__flowSpacing);
  font-size:calc((1em * var(--RS__typeScale)) * var(--RS__typeScale));
  text-align:center;
}

h3{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
  font-size:calc(1em * var(--RS__typeScale));
  text-align:center;
}

h4{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
  font-family:var(--RS__compFontFamily);
  font-size:1em;
}

h5{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
  font-family:var(--RS__compFontFamily);
  font-size:smaller;
}

h6{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:0;
  font-family:var(--RS__compFontFamily);
  font-size:smaller;
  font-weight:normal;
}

dl, ol, ul{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
}

table{
  margin:var(--RS__flowSpacing) 0;
  border:1px solid currentcolor;
  border-collapse:collapse;
  empty-cells:show;
}

thead, tbody, tfoot, table > tr{
  vertical-align:top;
}

th{
  text-align:left;
}

th, td{
  padding:4px;
  border:1px solid currentcolor;
}`});var ma={};ct(ma,{default:()=>ic});var ic,ua=ht(()=>{ic=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

:root{

  --RS__viewportWidth:100%;

  --RS__pageGutter:0;

  --RS__defaultLineLength:100%;

  --RS__colGap:0;

  --RS__colCount:1;

  --RS__colWidth:100vw;
}

@page{
  margin:0 !important;
}

:root{
  position:relative;

  -webkit-column-width:var(--RS__colWidth);
  -moz-column-width:var(--RS__colWidth);
  column-width:var(--RS__colWidth);
  -webkit-column-count:var(--RS__colCount);
  -moz-column-count:var(--RS__colCount);
  column-count:var(--RS__colCount);

  -webkit-column-gap:var(--RS__colGap);
  -moz-column-gap:var(--RS__colGap);
  column-gap:var(--RS__colGap);
  -moz-column-fill:auto;
  column-fill:auto;
  width:var(--RS__viewportWidth);
  height:100vh;
  max-width:var(--RS__viewportWidth);
  max-height:100vh;
  min-width:var(--RS__viewportWidth);
  min-height:100vh;
  padding:0 !important;
  margin:0 !important;
  font-size:1rem !important;
  box-sizing:border-box;
  -webkit-touch-callout:none;
}

body{
  width:100%;
  max-width:var(--RS__defaultLineLength) !important;
  margin:0 auto !important;
  box-sizing:border-box;
}

:root:not([style*="readium-scroll-on"]) body{
  padding:0 var(--RS__pageGutter) !important;
}

:root:not([style*="readium-noOverflow-on"]) body{
  overflow:hidden;
}

@supports (overflow: clip){

   :root:not([style*="readium-noOverflow-on"]){
      overflow:clip;
   }

   :root:not([style*="readium-noOverflow-on"]) body{
      overflow:clip;
      overflow-clip-margin:content-box;
   }
}

:root[style*="readium-scroll-on"]{
  -webkit-columns:auto auto !important;
  -moz-columns:auto auto !important;
  columns:auto auto !important;
  width:auto !important;
  height:auto !important;
  max-width:none !important;
  max-height:none !important;
  min-width:0 !important;
  min-height:0 !important;
}

:root[style*="readium-scroll-on"] body{
  max-width:var(--RS__defaultLineLength) !important;
  box-sizing:border-box !important;
}

:root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]) body{
  overflow:auto;
}

@supports (overflow: clip){

  :root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]){
     overflow:auto;
  }

  :root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]) body{
     overflow:clip;
  }
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingTop"] body{
  padding-top:var(--RS__scrollPaddingTop) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingBottom"] body{
  padding-bottom:var(--RS__scrollPaddingBottom) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingLeft"] body{
  padding-left:var(--RS__scrollPaddingLeft) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingRight"] body{
  padding-right:var(--RS__scrollPaddingRight) !important;
}

:root[style*="--USER__backgroundColor"]{
  background-color:var(--USER__backgroundColor) !important;
}

:root[style*="--USER__backgroundColor"] *{
  background-color:transparent !important;
}

:root[style*="--USER__textColor"]{
  color:var(--USER__textColor) !important;
}

:root[style*="--USER__textColor"] *:not(a){
  color:inherit !important;
  background-color:transparent !important;
  border-color:currentcolor !important;
}

:root[style*="--USER__textColor"] svg text{
  fill:currentcolor !important;
  stroke:none !important;
}

:root[style*="--USER__linkColor"] a:link,
:root[style*="--USER__linkColor"] a:link *{
  color:var(--USER__linkColor) !important;
}

:root[style*="--USER__visitedColor"] a:visited,
:root[style*="--USER__visitedColor"] a:visited *{
  color:var(--USER__visitedColor) !important;
}

:root[style*="--USER__selectionBackgroundColor"][style*="--USER__selectionTextColor"] ::-moz-selection{
  color:var(--USER__selectionTextColor) !important;
  background-color:var(--USER__selectionBackgroundColor) !important;
}

:root[style*="--USER__selectionBackgroundColor"][style*="--USER__selectionTextColor"] ::selection{
  color:var(--USER__selectionTextColor) !important;
  background-color:var(--USER__selectionBackgroundColor) !important;
}

:root[style*="--USER__colCount"]{
  -webkit-column-count:var(--USER__colCount);
  -moz-column-count:var(--USER__colCount);
  column-count:var(--USER__colCount);

  --RS__colWidth:auto;
}

:root[style*="--USER__colCount: 0"],
:root[style*="--USER__colCount:0"]{
  -webkit-column-count:1;
  -moz-column-count:1;
  column-count:1;
}

:root[style*="--USER__colCount: 0"],
:root[style*="--USER__colCount:0"],
:root[style*="--USER__colCount: 1"],
:root[style*="--USER__colCount:1"]{
  --RS__colWidth:100vw;
}

:root[style*="--USER__lineLength"] body{
    max-width:var(--USER__lineLength) !important;
  }

:root[style*="--USER__fontFamily"]{
  font-family:var(--USER__fontFamily) !important;
}

:root[style*="--USER__fontFamily"] *{
  font-family:revert !important;
}

:root:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] body{
  zoom:var(--USER__fontSize) !important;
}

:root:not([style*="readium-deprecatedFontSize-on"])[style*="readium-iOSPatch-on"][style*="--USER__fontSize"] body{
  -webkit-text-size-adjust:var(--USER__fontSize) !important;
}

@supports selector(figure:has(> img)){

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> img),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> video),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> svg),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> canvas),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> iframe),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> audio),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> img:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> video:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> svg:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> canvas:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> iframe:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> audio:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] table{
    zoom:calc(100% / var(--USER__fontSize)) !important;
  }

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figcaption,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] caption,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] td,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] th{
    zoom:var(--USER__fontSize) !important;
  }
}

@supports not (zoom: 1){

  :root[style*="--USER__fontSize"]{
    font-size:var(--USER__fontSize) !important;
  }
}

:root[style*="readium-deprecatedFontSize-on"][style*="--USER__fontSize"]{
  font-size:var(--USER__fontSize) !important;
}

:root[style*="--USER__lineHeight"]{
  line-height:var(--USER__lineHeight) !important;
}

:root[style*="--USER__lineHeight"] body,
:root[style*="--USER__lineHeight"] p,
:root[style*="--USER__lineHeight"] li,
:root[style*="--USER__lineHeight"] div{
  line-height:var(--USER__lineHeight) !important;
}

:root[style*="--USER__paraSpacing"] p{
  margin-top:var(--USER__paraSpacing) !important;
  margin-bottom:var(--USER__paraSpacing) !important;
}

:root[style*="--USER__fontWeight"] body{
  font-weight:var(--USER__fontWeight) !important;
}

:root[style*="--USER__fontWeight"] b,
:root[style*="--USER__fontWeight"] strong{
  font-weight:bolder;
}

:root[style*="--USER__fontWidth"] body{
  font-stretch:var(--USER__fontWidth) !important;
}

:root[style*="--USER__fontOpticalSizing"] body{
  font-optical-sizing:var(--USER__fontOpticalSizing) !important;
}

:root[style*="--USER__letterSpacing"] h1,
:root[style*="--USER__letterSpacing"] h2,
:root[style*="--USER__letterSpacing"] h3,
:root[style*="--USER__letterSpacing"] h4,
:root[style*="--USER__letterSpacing"] h5,
:root[style*="--USER__letterSpacing"] h6,
:root[style*="--USER__letterSpacing"] p,
:root[style*="--USER__letterSpacing"] li,
:root[style*="--USER__letterSpacing"] div,
:root[style*="--USER__letterSpacing"] dt,
:root[style*="--USER__letterSpacing"] dd{
  letter-spacing:var(--USER__letterSpacing) !important;
  font-variant:none !important;
}

:root[style*="readium-noRuby-on"] body rt,
:root[style*="readium-noRuby-on"] body rp{
  display:none;
}

:root[style*="readium-blend-on"] svg,
:root[style*="readium-blend-on"] img{
  background-color:transparent !important;
  mix-blend-mode:multiply !important;
}

:root[style*="--USER__darkenImages"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) !important;
  filter:brightness(var(--USER__darkenImages)) !important;
}

:root[style*="readium-darken-on"] img{
  -webkit-filter:brightness(80%) !important;
  filter:brightness(80%) !important;
}

:root[style*="--USER__invertImages"] img{
  -webkit-filter:invert(var(--USER__invertImages)) !important;
  filter:invert(var(--USER__invertImages)) !important;
}

:root[style*="readium-invert-on"] img{
  -webkit-filter:invert(100%) !important;
  filter:invert(100%) !important;
}

:root[style*="--USER__darkenImages"][style*="--USER__invertImages"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) invert(var(--USER__invertImages)) !important;
  filter:brightness(var(--USER__darkenImages)) invert(var(--USER__invertImages)) !important;
}

:root[style*="readium-darken-on"][style*="--USER__invertImages"] img{
  -webkit-filter:brightness(80%) invert(var(--USER__invertImages)) !important;
  filter:brightness(80%) invert(var(--USER__invertImages)) !important;
}

:root[style*="--USER__darkenImages"][style*="readium-invert-on"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) invert(100%) !important;
  filter:brightness(var(--USER__darkenImages)) invert(100%) !important;
}

:root[style*="readium-darken-on"][style*="readium-invert-on"] img{
  -webkit-filter:brightness(80%) invert(100%) !important;
  filter:brightness(80%) invert(100%) !important;
}

:root[style*="--USER__invertGaiji"] img[class*="gaiji"]{
  -webkit-filter:invert(var(--USER__invertGaiji)) !important;
  filter:invert(var(--USER__invertGaiji)) !important;
}

:root[style*="readium-invertGaiji-on"] img[class*="gaiji"]{
  -webkit-filter:invert(100%) !important;
  filter:invert(100%) !important;
}

:root[style*="readium-normalize-on"]{
  --USER__typeScale:1.2;
}

:root[style*="readium-normalize-on"] p,
:root[style*="readium-normalize-on"] li,
:root[style*="readium-normalize-on"] div,
:root[style*="readium-normalize-on"] pre,
:root[style*="readium-normalize-on"] dd{
  font-size:1rem !important;
}

:root[style*="readium-normalize-on"] h1{
  font-size:1.75rem !important;
  font-size:calc(((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h2{
  font-size:1.5rem !important;
  font-size:calc((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h3{
  font-size:1.25rem !important;
  font-size:calc(1rem * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h4,
:root[style*="readium-normalize-on"] h5,
:root[style*="readium-normalize-on"] h6{
  font-size:1rem !important;
}

:root[style*="readium-normalize-on"] small{
  font-size:smaller !important;
}

:root[style*="readium-normalize-on"] sub,
:root[style*="readium-normalize-on"] sup{
  font-size:67.5% !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h1{
  font-size:calc(((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h2{
  font-size:calc((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h3{
  font-size:calc(1rem * var(--USER__typeScale)) !important;
}

:root[style*="readium-iPadOSPatch-on"] body{
  -webkit-text-size-adjust:none;
}

:root[style*="readium-iPadOSPatch-on"] p, 
:root[style*="readium-iPadOSPatch-on"] h1, 
:root[style*="readium-iPadOSPatch-on"] h2, 
:root[style*="readium-iPadOSPatch-on"] h3, 
:root[style*="readium-iPadOSPatch-on"] h4, 
:root[style*="readium-iPadOSPatch-on"] h5, 
:root[style*="readium-iPadOSPatch-on"] h6, 
:root[style*="readium-iPadOSPatch-on"] li, 
:root[style*="readium-iPadOSPatch-on"] th, 
:root[style*="readium-iPadOSPatch-on"] td, 
:root[style*="readium-iPadOSPatch-on"] dt, 
:root[style*="readium-iPadOSPatch-on"] dd, 
:root[style*="readium-iPadOSPatch-on"] pre, 
:root[style*="readium-iPadOSPatch-on"] address, 
:root[style*="readium-iPadOSPatch-on"] details, 
:root[style*="readium-iPadOSPatch-on"] summary,
:root[style*="readium-iPadOSPatch-on"] figcaption,
:root[style*="readium-iPadOSPatch-on"] div:not(:has(p, h1, h2, h3, h4, h5, h6, li, th, td, dt, dd, pre, address, aside, details, figcaption, summary)),
:root[style*="readium-iPadOSPatch-on"] aside:not(:has(p, h1, h2, h3, h4, h5, h6, li, th, td, dt, dd, pre, address, aside, details, figcaption, summary)){
  -webkit-text-zoom:reset;
}

:root[style*="readium-iPadOSPatch-on"] abbr, 
:root[style*="readium-iPadOSPatch-on"] b, 
:root[style*="readium-iPadOSPatch-on"] bdi, 
:root[style*="readium-iPadOSPatch-on"] bdo, 
:root[style*="readium-iPadOSPatch-on"] cite, 
:root[style*="readium-iPadOSPatch-on"] code, 
:root[style*="readium-iPadOSPatch-on"] dfn, 
:root[style*="readium-iPadOSPatch-on"] em, 
:root[style*="readium-iPadOSPatch-on"] i, 
:root[style*="readium-iPadOSPatch-on"] kbd, 
:root[style*="readium-iPadOSPatch-on"] mark, 
:root[style*="readium-iPadOSPatch-on"] q, 
:root[style*="readium-iPadOSPatch-on"] rp, 
:root[style*="readium-iPadOSPatch-on"] rt, 
:root[style*="readium-iPadOSPatch-on"] ruby, 
:root[style*="readium-iPadOSPatch-on"] s, 
:root[style*="readium-iPadOSPatch-on"] samp, 
:root[style*="readium-iPadOSPatch-on"] small, 
:root[style*="readium-iPadOSPatch-on"] span, 
:root[style*="readium-iPadOSPatch-on"] strong, 
:root[style*="readium-iPadOSPatch-on"] sub, 
:root[style*="readium-iPadOSPatch-on"] sup, 
:root[style*="readium-iPadOSPatch-on"] time, 
:root[style*="readium-iPadOSPatch-on"] u, 
:root[style*="readium-iPadOSPatch-on"] var{
  -webkit-text-zoom:normal;
}

:root[style*="readium-iPadOSPatch-on"] p:not(:has(b, cite, em, i, q, s, small, span, strong)):first-line{
  -webkit-text-zoom:normal;
}`});var pa={};ct(pa,{default:()=>oc});var oc,ga=ht(()=>{oc=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

@-ms-viewport{
  width:device-width;
}

@viewport{
  width:device-width;
  zoom:1;
}

:root{

  --RS__sans-serif-ja-v:'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Hiragino Kaku Gothic Pro', '\u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3', 'YuGothic', 'Yu Gothic Medium', 'BIZ UDGothic', 'Yu Gothic', '\uFF2D\uFF33\u30B4\u30B7\u30C3\u30AF', 'MS Gothic', sans-serif;

  --RS__serif-ja-v:'Hiragino Mincho ProN', 'Hiragino Mincho Pro', 'YuMincho', 'BIZ UDMincho', 'Yu Mincho', '\uFF2D\uFF33\u660E\u671D', 'MS Mincho', serif;

  --RS__sans-serif-ja:'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Hiragino Kaku Gothic Pro', '\u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3', 'YuGothic', 'Yu Gothic Medium', 'BIZ UDPGothic', 'Yu Gothic', '\uFF2D\uFF33 \uFF30\u30B4\u30B7\u30C3\u30AF', 'MS PGothic', sans-serif;

  --RS__serif-ja:'Hiragino Mincho ProN', 'Hiragino Mincho Pro', 'YuMincho', 'BIZ UDPMincho', 'Yu Mincho', '\uFF2D\uFF33 \uFF30\u660E\u671D', 'MS PMincho', serif;

  --RS__monospaceTf:ui-monospace, 'Andale Mono', 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace;

  --RS__humanistTf:Seravek, Calibri, 'Gill Sans Nova', Roboto, Ubuntu, 'DejaVu Sans', source-sans-pro, sans-serif;

  --RS__sansTf:-ui-sans-serif, -apple-system, system-ui, BlinkMacSystemFont, 'Segoe UI Variable', 'Segoe UI', Inter, Roboto, 'Helvetica Neue', 'Arial Nova', 'Liberation Sans', Arial, sans-serif;

  --RS__modernTf:Athelas, Constantia, Charter, 'Bitstream Charter', Cambria, 'Georgia Pro', Georgia, serif;

  --RS__oldStyleTf:'Iowan Old Style', Sitka, 'Sitka Text', Palatino, 'Book Antiqua', 'URW Palladio L', P052, serif;

  --RS__zh-HK-lineHeightCompensation:1.167;

  --RS__zh-HK-baseFontFamily:'\u65B9\u9AD4', 'PingFang HK', '\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-TW-lineHeightCompensation:1.167;

  --RS__zh-TW-baseFontFamily:'\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-Hant-lineHeightCompensation:1.167;

  --RS__zh-Hant-baseFontFamily:'\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-lineHeightCompensation:1.167;

  --RS__zh-baseFontFamily:'\u65B9\u4F53', 'PingFang SC', '\u9ED1\u4F53', 'Heiti SC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK SC', sans-serif;

  --RS__th-lineHeightCompensation:1.067;

  --RS__th-baseFontFamily:Thonburi, 'Leelawadee UI', 'Cordia New', Roboto, Noto, 'Noto Sans Thai', sans-serif;

  --RS__te-baseFontFamily:'Kohinoor Telugu', 'Telugu Sangam MN', 'Nirmala UI', Gautami, Roboto, Noto, 'Noto Sans Telugu', sans-serif;

  --RS__ta-lineHeightCompensation:1.067;

  --RS__ta-baseFontFamily:'Tamil Sangam MN', 'Nirmala UI', Latha, Roboto, Noto, 'Noto Sans Tamil', sans-serif;

  --RS__si-lineHeightCompensation:1.167;

  --RS__si-baseFontFamily:'Sinhala Sangam MN', 'Nirmala UI', 'Iskoola Pota', Roboto, Noto, 'Noto Sans Sinhala', sans-serif;

  --RS__pa-lineHeightCompensation:1.1;

  --RS__pa-baseFontFamily:'Gurmukhi MN', 'Nirmala UI', Kartika, Roboto, Noto, 'Noto Sans Gurmukhi', sans-serif;

  --RS__or-lineHeightCompensation:1.167;

  --RS__or-baseFontFamily:'Oriya Sangam MN', 'Nirmala UI', Kalinga, Roboto, Noto, 'Noto Sans Oriya', sans-serif;

  --RS__ml-lineHeightCompensation:1.067;

  --RS__ml-baseFontFamily:'Malayalam Sangam MN', 'Nirmala UI', Kartika, Roboto, Noto, 'Noto Sans Malayalam', sans-serif;

  --RS__lo-baseFontFamily:'Lao Sangam MN', 'Leelawadee UI', 'Lao UI', Roboto, Noto, 'Noto Sans Lao', sans-serif;

  --RS__ko-lineHeightCompensation:1.167;

  --RS__ko-baseFontFamily:'Nanum Gothic', 'Apple SD Gothic Neo', 'Malgun Gothic', Roboto, Noto, 'Noto Sans CJK KR', sans-serif;

  --RS__kn-lineHeightCompensation:1.1;

  --RS__kn-baseFontFamily:'Kannada Sangam MN', 'Nirmala UI', Tunga, Roboto, Noto, 'Noto Sans Kannada', sans-serif;

  --RS__km-lineHeightCompensation:1.067;

  --RS__km-baseFontFamily:'Khmer Sangam MN', 'Leelawadee UI', 'Khmer UI', Roboto, Noto, 'Noto Sans Khmer', sans-serif;

  --RS__ja-lineHeightCompensation:1.167;

  --RS__ja-baseFontFamily:YuGothic, 'Hiragino Maru Gothic ProN', 'Hiragino Sans', 'Yu Gothic UI', 'Meiryo UI', 'MS Gothic', Roboto, Noto, 'Noto Sans CJK JP', sans-serif;

  --RS__iu-baseFontFamily:'Euphemia UCAS', Euphemia, Roboto, Noto, 'Noto Sans Canadian Aboriginal', sans-serif;

  --RS__hy-baseFontFamily:Mshtakan, Sylfaen, Roboto, Noto, 'Noto Serif Armenian', serif;

  --RS__hi-lineHeightCompensation:1.1;

  --RS__hi-baseFontFamily:'Kohinoor Devanagari', 'Devanagari Sangam MN', Kokila, 'Nirmala UI', Roboto, Noto, 'Noto Sans Devanagari', sans-serif;

  --RS__he-lineHeightCompensation:1.1;

  --RS__he-baseFontFamily:'New Peninim MT', 'Arial Hebrew', Gisha, 'Times New Roman', Roboto, Noto, 'Noto Sans Hebrew', sans-serif;

  --RS__gu-lineHeightCompensation:1.167;

  --RS__gu-baseFontFamily:'Gujarati Sangam MN', 'Nirmala UI', Shruti, Roboto, Noto, 'Noto Sans Gujarati', sans-serif;

  --RS__fa-baseFontFamily:'Geeza Pro', 'Arabic Typesetting', Roboto, Noto, 'Noto Naskh Arabic', 'Times New Roman', serif;

  --RS__chr-lineHeightCompensation:1.167;

  --RS__chr-baseFontFamily:'Plantagenet Cherokee', Roboto, Noto, 'Noto Sans Cherokee';

  --RS__bo-baseFontFamily:Kailasa, 'Microsoft Himalaya', Roboto, Noto, 'Noto Sans Tibetan', sans-serif;

  --RS__bn-lineHeightCompensation:1.067;

  --RS__bn-baseFontFamily:'Kohinoor Bangla', 'Bangla Sangam MN', Vrinda, Roboto, Noto, 'Noto Sans Bengali', sans-serif;

  --RS__ar-baseFontFamily:'Geeza Pro', 'Arabic Typesetting', Roboto, Noto, 'Noto Naskh Arabic', 'Times New Roman', serif;

  --RS__am-lineHeightCompensation:1.167;

  --RS__am-baseFontFamily:Kefa, Nyala, Roboto, Noto, 'Noto Sans Ethiopic', serif;

  --RS__latin-lineHeightCompensation:1;

  --RS__latin-baseFontFamily:var(--RS__oldStyleTf);
  --RS__baseFontFamily:var(--RS__latin-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__latin-lineHeightCompensation);
  --RS__baseLineHeight:calc(1.5 * var(--RS__lineHeightCompensation));

  --RS__selectionTextColor:inherit;

  --RS__selectionBackgroundColor:#b4d8fe;

  --RS__visitedColor:#551A8B;

  --RS__linkColor:#0000EE;

  --RS__textColor:#121212;

  --RS__backgroundColor:#FFFFFF;
  color:var(--RS__textColor) !important;

  background-color:var(--RS__backgroundColor) !important;
}

::-moz-selection{
  color:var(--RS__selectionTextColor);
  background-color:var(--RS__selectionBackgroundColor);
}

::selection{
  color:var(--RS__selectionTextColor);
  background-color:var(--RS__selectionBackgroundColor);
}

html{
  font-family:var(--RS__baseFontFamily);
  line-height:1.6;
  line-height:var(--RS__baseLineHeight);
  text-rendering:optimizelegibility;
}

h1, h2, h3{
  line-height:normal;
}

:lang(ja),
:lang(zh),
:lang(ko){
  word-wrap:break-word;
  -webkit-line-break:strict;
  -epub-line-break:strict;
  line-break:strict;
}

math{
  font-family:"Latin Modern Math", "STIX Two Math", "XITS Math", "STIX Math", "Libertinus Math", "TeX Gyre Termes Math", "TeX Gyre Bonum Math", "TeX Gyre Schola", "DejaVu Math TeX Gyre", "TeX Gyre Pagella Math", "Asana Math", "Cambria Math", "Lucida Bright Math", "Minion Math", STIXGeneral, STIXSizeOneSym, Symbol, "Times New Roman", serif;
}

:lang(am){
  --RS__baseFontFamily:var(--RS__am-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__am-lineHeightCompensation);
}

:lang(ar){
  --RS__baseFontFamily:var(--RS__ar-baseFontFamily);
}

:lang(bn){
  --RS__baseFontFamily:var(--RS__bn-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__bn-lineHeightCompensation);
}

:lang(bo){
  --RS__baseFontFamily:var(--RS__bo-baseFontFamily);
}

:lang(chr){
  --RS__baseFontFamily:var(--RS__chr-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__chr-lineHeightCompensation);
}

:lang(fa){
  --RS__baseFontFamily:var(--RS__fa-baseFontFamily);
}

:lang(gu){
  --RS__baseFontFamily:var(--RS__gu-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__gu-lineHeightCompensation);
}

:lang(he){
  --RS__baseFontFamily:var(--RS__he-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__he-lineHeightCompensation);
}

:lang(hi){
  --RS__baseFontFamily:var(--RS__hi-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__hi-lineHeightCompensation);
}

:lang(hy){
  --RS__baseFontFamily:var(--RS__hy-baseFontFamily);
}

:lang(iu){
  --RS__baseFontFamily:var(--RS__iu-baseFontFamily);
}

:lang(ja){
  --RS__baseFontFamily:var(--RS__ja-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ja-lineHeightCompensation);
}

:lang(km){
  --RS__baseFontFamily:var(--RS__km-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__km-lineHeightCompensation);
}

:lang(kn){
  --RS__baseFontFamily:var(--RS__kn-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__kn-lineHeightCompensation);
}

:lang(ko){
  --RS__baseFontFamily:var(--RS__ko-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ko-lineHeightCompensation);
}

:lang(lo){
  --RS__baseFontFamily:var(--RS__lo-baseFontFamily);
}

:lang(ml){
  --RS__baseFontFamily:var(--RS__ml-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ml-lineHeightCompensation);
}

:lang(or){
  --RS__baseFontFamily:var(--RS__or-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__or-lineHeightCompensation);
}

:lang(pa){
  --RS__baseFontFamily:var(--RS__pa-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__pa-lineHeightCompensation);
}

:lang(si){
  --RS__baseFontFamily:var(--RS__si-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__si-lineHeightCompensation);
}

:lang(ta){
  --RS__baseFontFamily:var(--RS__ta-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ta-lineHeightCompensation);
}

:lang(te){
  --RS__baseFontFamily:var(--RS__te-baseFontFamily);
}

:lang(th){
  --RS__baseFontFamily:var(--RS__th-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__th-lineHeightCompensation);
}

:lang(zh){
  --RS__baseFontFamily:var(--RS__zh-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-lineHeightCompensation);
}

:lang(zh-Hant){
  --RS__baseFontFamily:var(--RS__zh-Hant-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-Hant-lineHeightCompensation);
}

:lang(zh-TW){
  --RS__baseFontFamily:var(--RS__zh-TW-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-TW-lineHeightCompensation);
}

:lang(zh-HK){
  --RS__baseFontFamily:var(--RS__zh-HK-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-HK-lineHeightCompensation);
}

body{
  widows:2;
  orphans:2;
}

figcaption, th, td{
  widows:1;
  orphans:1;
}

h2, h3, h4, h5, h6, dt,
hr, caption{
  -webkit-column-break-after:avoid;
  page-break-after:avoid;
  break-after:avoid;
}

h1, h2, h3, h4, h5, h6, dt,
figure, tr{
  -webkit-column-break-inside:avoid;
  page-break-inside:avoid;
  break-inside:avoid;
}

body{
  -webkit-hyphenate-character:"\\002D";
  -moz-hyphenate-character:"\\002D";
  -ms-hyphenate-character:"\\002D";
  hyphenate-character:"\\002D";
  -webkit-hyphenate-limit-lines:3;
  -ms-hyphenate-limit-lines:3;
  hyphenate-limit-lines:3;
}

h1, h2, h3, h4, h5, h6, dt,
figcaption, pre, caption, address,
center, code, var{
  -ms-hyphens:none;
  -moz-hyphens:none;
  -webkit-hyphens:none;
  -epub-hyphens:none;
  hyphens:none;
}

body{
  font-variant-numeric:oldstyle-nums proportional-nums;
}

:lang(ja) body,
:lang(zh) body,
:lang(ko) body{
  font-variant-numeric:lining-nums proportional-nums;
}

h1, h2, h3, h4, h5, h6, dt{
  font-variant-numeric:lining-nums proportional-nums;
}

table{
  font-variant-numeric:lining-nums tabular-nums;
}

code, var{
  font-variant-ligatures:none;
  font-variant-numeric:lining-nums tabular-nums slashed-zero;
}

rt{
  font-variant-east-asian:ruby;
}

:lang(ar){
  font-variant-ligatures:common-ligatures;
}

:lang(ko){
  font-kerning:normal;
}

hr{
  color:inherit;
  border-color:currentcolor;
}

table, th, td{
  border-color:currentcolor;
}

figure, blockquote{
  margin:1em 5%;
}

ul, ol{
  padding-left:5%;
}

dd{
  margin-left:5%;
}

pre{
  white-space:pre-wrap;
  -ms-tab-size:2;
  -moz-tab-size:2;
  -webkit-tab-size:2;
  tab-size:2;
}

abbr[title], acronym[title]{
  text-decoration:dotted underline;
}

nobr wbr{
  white-space:normal;
}

ruby > rt, ruby > rp{
  -webkit-user-select:none;
  -moz-user-select:none;
  -ms-user-select:none;
  user-select:none;
}

*:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)),
*:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)),
*:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)),
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) cite, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) dfn, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) em, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) i,
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) cite, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) dfn, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) em, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) i,
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) cite, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) dfn, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) em, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) i{
  font-style:normal;
}

:lang(ja) a,
:lang(zh) a,
:lang(ko) a{
  text-decoration:none;
}

:root{
  --RS__maxMediaWidth:100%;
  --RS__maxMediaHeight:100vw;
  --RS__boxSizingMedia:border-box;
  --RS__boxSizingTable:border-box;
}

a, a span, span a, h1, h2, h3, h4, h5, h6{
  word-wrap:break-word;
}

div{
  max-width:var(--RS__maxMediaHeight);
}

img, svg|svg, video{
  object-fit:contain;

  width:auto;
  height:auto;
  max-width:var(--RS__maxMediaHeight);
  max-height:var(--RS__maxMediaWidth) !important;
  box-sizing:var(--RS__boxSizingMedia);
  -webkit-column-break-inside:avoid;
  page-break-inside:avoid;
  break-inside:avoid;
}

@supports (zoom: 1) and (not ((-webkit-column-axis: horizontal) and (-webkit-column-progression: normal))){

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] img,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] svg|svg,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] video,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div{
    zoom:calc(100% / var(--USER__fontSize));
  }
}

audio{
  max-width:100%;
  -webkit-column-break-inside:avoid;
  page-break-inside:avoid;
  break-inside:avoid;
}

table{
  max-height:var(--RS__maxMediaWidth);
  box-sizing:var(--RS__boxSizingTable);
}`});var fa={};ct(fa,{default:()=>nc});var nc,Sa=ht(()=>{nc=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

:root{

  --RS__compFontFamily:var(--RS__baseFontFamily);
  --RS__codeFontFamily:var(--RS__monospaceTf);

  --RS__typeScale:1.125;
  --RS__baseFontSize:87.5%;

  --RS__flowSpacing:1.5rem;
  --RS__paraSpacing:0;
  --RS__paraIndent:1em;

  --RS__linkColor:#0000EE;
  --RS__visitedColor:#551A8B;

  --RS__primaryColor:;
  --RS__secondaryColor:;
}

:root:lang(zh){
  --RS__paraIndent:2em;
}

:lang("mn-Mong"){
  --RS__baseFontSize:100%;
}

body{
  font-size:var(--RS__baseFontSize);
  text-align:justify;
  text-justify:inter-character;
}

h1, h2, h3, h4, h5, h6{
  font-family:var(--RS__baseFontFamily);
  text-align:left;
  text-align:start;
}

blockquote, figure, p, pre,
aside, footer, form, hr{
  margin-right:var(--RS__flowSpacing);
  margin-left:var(--RS__flowSpacing);
}

p{
  margin-right:var(--RS__paraSpacing);
  margin-left:var(--RS__paraSpacing);
  text-indent:var(--RS__paraIndent);
}

pre{
  font-family:var(--RS__codeFontFamily);
}

code, kbd, samp, tt{
  font-family:var(--RS__codeFontFamily);
}

sub, sup{
  position:relative;
  font-size:67.5%;
  line-height:1;
}

sub{
  left:-0.2ex;
}

sup{
  right:0;
}

em{
  -webkit-text-emphasis:sesame;
  -epub-text-emphasis:sesame;
  text-emphasis:sesame;
}

:link{
  color:var(--RS__linkColor);
}

:visited{
  color:var(--RS__visitedColor);
}

h1{
  margin-right:calc(var(--RS__flowSpacing) * 2);
  margin-left:calc(var(--RS__flowSpacing) * 2);
  font-size:calc(((1em * var(--RS__typeScale)) * var(--RS__typeScale)) * var(--RS__typeScale));
  text-indent:2rem;
}

h2{
  margin-right:calc(var(--RS__flowSpacing) * 2);
  margin-left:var(--RS__flowSpacing);
  font-size:calc((1em * var(--RS__typeScale)) * var(--RS__typeScale));
  text-indent:3rem;
}

h3{
  margin-right:var(--RS__flowSpacing);
  margin-left:var(--RS__flowSpacing);
  font-size:calc(1em * var(--RS__typeScale));
  text-indent:4rem;
}

h4{
  margin-right:var(--RS__flowSpacing);
  margin-left:var(--RS__flowSpacing);
  font-family:var(--RS__compFontFamily);
  font-size:1em;
  text-indent:4rem;
}

h5{
  margin-right:var(--RS__flowSpacing);
  margin-left:var(--RS__flowSpacing);
  font-family:var(--RS__compFontFamily);
  font-size:smaller;
  text-indent:4rem;
}

h6{
  margin-right:var(--RS__flowSpacing);
  margin-left:0;
  font-family:var(--RS__compFontFamily);
  font-size:smaller;
  font-weight:normal;
  text-indent:4rem;
}

dl, ol, ul{
  margin-right:var(--RS__flowSpacing);
  margin-left:var(--RS__flowSpacing);
}

table{
  margin:0 var(--RS__flowSpacing);
  border:1px solid currentcolor;
  border-collapse:collapse;
  empty-cells:show;
}

thead, tbody, tfoot, table > tr{
  vertical-align:top;
}

th{
  text-align:left;
}

th, td{
  padding:4px;
  border:1px solid currentcolor;
}`});var ya={};ct(ya,{default:()=>rc});var rc,_a=ht(()=>{rc=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

:root{

   --RS__viewportWidth:100%;

   --RS__pageGutter:0;

   --RS__defaultLineLength:100%;

   --RS__colGap:0;

   --RS__colCount:1;

   --RS__colWidth:100vw;
}

@page{
  margin:0 !important;
}

:root{
  position:relative;

  -webkit-column-width:var(--RS__colWidth);
  -moz-column-width:var(--RS__colWidth);
  column-width:var(--RS__colWidth);
  -webkit-column-count:var(--RS__colCount);
  -moz-column-count:var(--RS__colCount);
  column-count:var(--RS__colCount);

  -webkit-column-gap:var(--RS__colGap);
  -moz-column-gap:var(--RS__colGap);
  column-gap:var(--RS__colGap);
  -moz-column-fill:auto;
  column-fill:auto;
  width:100%;
  height:100vh;
  max-width:100%;
  max-height:100vh;
  min-width:100%;
  min-height:100vh;
  padding:0 !important;
  margin:0 !important;
  font-size:1rem !important;
  box-sizing:border-box;

  hanging-punctuation:last allow-end;
  -webkit-touch-callout:none;
  -ms-writing-mode:tb-rl;
  -webkit-writing-mode:vertical-rl;
  writing-mode:vertical-rl;
}

:root:lang(mn-Mong){
  -ms-writing-mode:tb;
  -webkit-writing-mode:vertical-lr;
  writing-mode:vertical-lr;
}

body{
  width:100%;
  max-height:var(--RS__defaultLineLength) !important;
  margin:auto 0 !important;
  box-sizing:border-box;
}

:root:not([style*="readium-scroll-on"]) body{
  padding:var(--RS__pageGutter) 0 !important;
}

:root:not([style*="readium-noOverflow-on"]) body{
  overflow:hidden;
}

@supports (overflow: clip){

  :root:not([style*="readium-noOverflow-on"]){
     overflow:clip;
  }

  :root:not([style*="readium-noOverflow-on"]) body{
     overflow:clip;
     overflow-clip-margin:content-box;
  }
}

:root[style*="readium-scroll-on"],
:root[style*="readium-noVerticalPagination-on"]{
  -webkit-columns:auto auto !important;
  -moz-columns:auto auto !important;
  columns:auto auto !important;
  width:auto !important;
  max-width:none !important;
  max-height:100vh !important;
  min-width:0 !important;
}

:root[style*="readium-scroll-on"] body,
:root[style*="readium-noVerticalPagination-on"] body{
  max-width:var(--RS__defaultLineLength) !important;
  box-sizing:border-box !important;
}

@supports (overflow: clip){

  :root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]){
     overflow:auto;
  }

  :root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]) body{
     overflow:clip;
  }
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingTop"] body{
  padding-top:var(--RS__scrollPaddingTop) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingBottom"] body{
  padding-bottom:var(--RS__scrollPaddingBottom) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingLeft"] body{
  padding-left:var(--RS__scrollPaddingLeft) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingRight"] body{
  padding-right:var(--RS__scrollPaddingRight) !important;
}

:root[style*="--USER__backgroundColor"]{
  background-color:var(--USER__backgroundColor) !important;
}

:root[style*="--USER__backgroundColor"] *{
  background-color:transparent !important;
}

:root[style*="--USER__textColor"]{
  color:var(--USER__textColor) !important;
}

:root[style*="--USER__textColor"] *:not(a){
  color:inherit !important;
  background-color:transparent !important;
  border-color:currentcolor !important;
}

:root[style*="--USER__textColor"] svg text{
  fill:currentcolor !important;
  stroke:none !important;
}

:root[style*="--USER__linkColor"] a:link,
:root[style*="--USER__linkColor"] a:link *{
  color:var(--USER__linkColor) !important;
}

:root[style*="--USER__visitedColor"] a:visited,
:root[style*="--USER__visitedColor"] a:visited *{
  color:var(--USER__visitedColor) !important;
}

:root[style*="--USER__selectionBackgroundColor"][style*="--USER__selectionTextColor"] ::-moz-selection{
  color:var(--USER__selectionTextColor) !important;
  background-color:var(--USER__selectionBackgroundColor) !important;
}

:root[style*="--USER__selectionBackgroundColor"][style*="--USER__selectionTextColor"] ::selection{
  color:var(--USER__selectionTextColor) !important;
  background-color:var(--USER__selectionBackgroundColor) !important;
}

:root[style*="--USER__lineLength"] body{
    max-height:var(--USER__lineLength) !important;
  }

:root[style*="--USER__fontFamily"]{
  font-family:var(--USER__fontFamily) !important;
}

:root[style*="--USER__fontFamily"] *{
  font-family:revert !important;
}

:root:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] body{
  zoom:var(--USER__fontSize) !important;
}

:root:not([style*="readium-deprecatedFontSize-on"])[style*="readium-iOSPatch-on"][style*="--USER__fontSize"] body{
  -webkit-text-size-adjust:var(--USER__fontSize) !important;
}

@supports selector(figure:has(> img)){

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> img),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> video),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> svg),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> canvas),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> iframe),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> audio),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> img:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> video:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> svg:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> canvas:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> iframe:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> audio:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] table{
    zoom:calc(100% / var(--USER__fontSize)) !important;
  }

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figcaption,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] caption,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] td,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] th{
    zoom:var(--USER__fontSize) !important;
  }
}

@supports not (zoom: 1){

  :root[style*="--USER__fontSize"]{
    font-size:var(--USER__fontSize) !important;
  }
}

:root[style*="readium-deprecatedFontSize-on"][style*="--USER__fontSize"]{
  font-size:var(--USER__fontSize) !important;
}

:root[style*="--USER__lineHeight"]{
  line-height:var(--USER__lineHeight) !important;
}

:root[style*="--USER__lineHeight"] body,
:root[style*="--USER__lineHeight"] p,
:root[style*="--USER__lineHeight"] li,
:root[style*="--USER__lineHeight"] div{
  line-height:var(--USER__lineHeight) !important;
}

:root[style*="--USER__paraSpacing"] p{
  margin-right:var(--USER__paraSpacing) !important;
  margin-left:var(--USER__paraSpacing) !important;
}

:root[style*="--USER__fontWeight"] body{
  font-weight:var(--USER__fontWeight) !important;
}

:root[style*="--USER__fontWeight"] b,
:root[style*="--USER__fontWeight"] strong{
  font-weight:bolder;
}

:root[style*="--USER__fontWidth"] body{
  font-stretch:var(--USER__fontWidth) !important;
}

:root[style*="--USER__fontOpticalSizing"] body{
  font-optical-sizing:var(--USER__fontOpticalSizing) !important;
}

:root[style*="--USER__letterSpacing"] h1,
:root[style*="--USER__letterSpacing"] h2,
:root[style*="--USER__letterSpacing"] h3,
:root[style*="--USER__letterSpacing"] h4,
:root[style*="--USER__letterSpacing"] h5,
:root[style*="--USER__letterSpacing"] h6,
:root[style*="--USER__letterSpacing"] p,
:root[style*="--USER__letterSpacing"] li,
:root[style*="--USER__letterSpacing"] div,
:root[style*="--USER__letterSpacing"] dt,
:root[style*="--USER__letterSpacing"] dd{
  letter-spacing:var(--USER__letterSpacing) !important;
  font-variant:none !important;
}

:root[style*="readium-noRuby-on"] body rt,
:root[style*="readium-noRuby-on"] body rp{
  display:none;
}

:root[style*="readium-blend-on"] svg,
:root[style*="readium-blend-on"] img{
  background-color:transparent !important;
  mix-blend-mode:multiply !important;
}

:root[style*="--USER__darkenImages"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) !important;
  filter:brightness(var(--USER__darkenImages)) !important;
}

:root[style*="readium-darken-on"] img{
  -webkit-filter:brightness(80%) !important;
  filter:brightness(80%) !important;
}

:root[style*="--USER__invertImages"] img{
  -webkit-filter:invert(var(--USER__invertImages)) !important;
  filter:invert(var(--USER__invertImages)) !important;
}

:root[style*="readium-invert-on"] img{
  -webkit-filter:invert(100%) !important;
  filter:invert(100%) !important;
}

:root[style*="--USER__darkenImages"][style*="--USER__invertImages"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) invert(var(--USER__invertImages)) !important;
  filter:brightness(var(--USER__darkenImages)) invert(var(--USER__invertImages)) !important;
}

:root[style*="readium-darken-on"][style*="--USER__invertImages"] img{
  -webkit-filter:brightness(80%) invert(var(--USER__invertImages)) !important;
  filter:brightness(80%) invert(var(--USER__invertImages)) !important;
}

:root[style*="--USER__darkenImages"][style*="readium-invert-on"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) invert(100%) !important;
  filter:brightness(var(--USER__darkenImages)) invert(100%) !important;
}

:root[style*="readium-darken-on"][style*="readium-invert-on"] img{
  -webkit-filter:brightness(80%) invert(100%) !important;
  filter:brightness(80%) invert(100%) !important;
}

:root[style*="--USER__invertGaiji"] img[class*="gaiji"]{
  -webkit-filter:invert(var(--USER__invertGaiji)) !important;
  filter:invert(var(--USER__invertGaiji)) !important;
}

:root[style*="readium-invertGaiji-on"] img[class*="gaiji"]{
  -webkit-filter:invert(100%) !important;
  filter:invert(100%) !important;
}

:root[style*="readium-normalize-on"]{
  --USER__typeScale:1.2;
}

:root[style*="readium-normalize-on"] p,
:root[style*="readium-normalize-on"] li,
:root[style*="readium-normalize-on"] div,
:root[style*="readium-normalize-on"] pre,
:root[style*="readium-normalize-on"] dd{
  font-size:1rem !important;
}

:root[style*="readium-normalize-on"] h1{
  font-size:1.75rem !important;
  font-size:calc(((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h2{
  font-size:1.5rem !important;
  font-size:calc((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h3{
  font-size:1.25rem !important;
  font-size:calc(1rem * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h4,
:root[style*="readium-normalize-on"] h5,
:root[style*="readium-normalize-on"] h6{
  font-size:1rem !important;
}

:root[style*="readium-normalize-on"] small{
  font-size:smaller !important;
}

:root[style*="readium-normalize-on"] sub,
:root[style*="readium-normalize-on"] sup{
  font-size:67.5% !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h1{
  font-size:calc(((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h2{
  font-size:calc((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h3{
  font-size:calc(1rem * var(--USER__typeScale)) !important;
}

:root[style*="readium-iPadOSPatch-on"] body{
  -webkit-text-size-adjust:none;
}

:root[style*="readium-iPadOSPatch-on"] p, 
:root[style*="readium-iPadOSPatch-on"] h1, 
:root[style*="readium-iPadOSPatch-on"] h2, 
:root[style*="readium-iPadOSPatch-on"] h3, 
:root[style*="readium-iPadOSPatch-on"] h4, 
:root[style*="readium-iPadOSPatch-on"] h5, 
:root[style*="readium-iPadOSPatch-on"] h6, 
:root[style*="readium-iPadOSPatch-on"] li, 
:root[style*="readium-iPadOSPatch-on"] th, 
:root[style*="readium-iPadOSPatch-on"] td, 
:root[style*="readium-iPadOSPatch-on"] dt, 
:root[style*="readium-iPadOSPatch-on"] dd, 
:root[style*="readium-iPadOSPatch-on"] pre, 
:root[style*="readium-iPadOSPatch-on"] address, 
:root[style*="readium-iPadOSPatch-on"] details, 
:root[style*="readium-iPadOSPatch-on"] summary,
:root[style*="readium-iPadOSPatch-on"] figcaption,
:root[style*="readium-iPadOSPatch-on"] div:not(:has(p, h1, h2, h3, h4, h5, h6, li, th, td, dt, dd, pre, address, aside, details, figcaption, summary)),
:root[style*="readium-iPadOSPatch-on"] aside:not(:has(p, h1, h2, h3, h4, h5, h6, li, th, td, dt, dd, pre, address, aside, details, figcaption, summary)){
  -webkit-text-zoom:reset;
}

:root[style*="readium-iPadOSPatch-on"] abbr, 
:root[style*="readium-iPadOSPatch-on"] b, 
:root[style*="readium-iPadOSPatch-on"] bdi, 
:root[style*="readium-iPadOSPatch-on"] bdo, 
:root[style*="readium-iPadOSPatch-on"] cite, 
:root[style*="readium-iPadOSPatch-on"] code, 
:root[style*="readium-iPadOSPatch-on"] dfn, 
:root[style*="readium-iPadOSPatch-on"] em, 
:root[style*="readium-iPadOSPatch-on"] i, 
:root[style*="readium-iPadOSPatch-on"] kbd, 
:root[style*="readium-iPadOSPatch-on"] mark, 
:root[style*="readium-iPadOSPatch-on"] q, 
:root[style*="readium-iPadOSPatch-on"] rp, 
:root[style*="readium-iPadOSPatch-on"] rt, 
:root[style*="readium-iPadOSPatch-on"] ruby, 
:root[style*="readium-iPadOSPatch-on"] s, 
:root[style*="readium-iPadOSPatch-on"] samp, 
:root[style*="readium-iPadOSPatch-on"] small, 
:root[style*="readium-iPadOSPatch-on"] span, 
:root[style*="readium-iPadOSPatch-on"] strong, 
:root[style*="readium-iPadOSPatch-on"] sub, 
:root[style*="readium-iPadOSPatch-on"] sup, 
:root[style*="readium-iPadOSPatch-on"] time, 
:root[style*="readium-iPadOSPatch-on"] u, 
:root[style*="readium-iPadOSPatch-on"] var{
  -webkit-text-zoom:normal;
}

:root[style*="readium-iPadOSPatch-on"] p:not(:has(b, cite, em, i, q, s, small, span, strong)):first-line{
  -webkit-text-zoom:normal;
}`});var ba={};ct(ba,{default:()=>sc});var sc,va=ht(()=>{sc=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

@-ms-viewport{
  width:device-width;
}

@viewport{
  width:device-width;
  zoom:1;
}

:root{

  --RS__sans-serif-ja-v:'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Hiragino Kaku Gothic Pro', '\u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3', 'YuGothic', 'Yu Gothic Medium', 'BIZ UDGothic', 'Yu Gothic', '\uFF2D\uFF33\u30B4\u30B7\u30C3\u30AF', 'MS Gothic', sans-serif;

  --RS__serif-ja-v:'Hiragino Mincho ProN', 'Hiragino Mincho Pro', 'YuMincho', 'BIZ UDMincho', 'Yu Mincho', '\uFF2D\uFF33\u660E\u671D', 'MS Mincho', serif;

  --RS__sans-serif-ja:'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Hiragino Kaku Gothic Pro', '\u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3', 'YuGothic', 'Yu Gothic Medium', 'BIZ UDPGothic', 'Yu Gothic', '\uFF2D\uFF33 \uFF30\u30B4\u30B7\u30C3\u30AF', 'MS PGothic', sans-serif;

  --RS__serif-ja:'Hiragino Mincho ProN', 'Hiragino Mincho Pro', 'YuMincho', 'BIZ UDPMincho', 'Yu Mincho', '\uFF2D\uFF33 \uFF30\u660E\u671D', 'MS PMincho', serif;

  --RS__monospaceTf:ui-monospace, 'Andale Mono', 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace;

  --RS__humanistTf:Seravek, Calibri, 'Gill Sans Nova', Roboto, Ubuntu, 'DejaVu Sans', source-sans-pro, sans-serif;

  --RS__sansTf:-ui-sans-serif, -apple-system, system-ui, BlinkMacSystemFont, 'Segoe UI Variable', 'Segoe UI', Inter, Roboto, 'Helvetica Neue', 'Arial Nova', 'Liberation Sans', Arial, sans-serif;

  --RS__modernTf:Athelas, Constantia, Charter, 'Bitstream Charter', Cambria, 'Georgia Pro', Georgia, serif;

  --RS__oldStyleTf:'Iowan Old Style', Sitka, 'Sitka Text', Palatino, 'Book Antiqua', 'URW Palladio L', P052, serif;

  --RS__zh-HK-lineHeightCompensation:1.167;

  --RS__zh-HK-baseFontFamily:'\u65B9\u9AD4', 'PingFang HK', '\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-TW-lineHeightCompensation:1.167;

  --RS__zh-TW-baseFontFamily:'\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-Hant-lineHeightCompensation:1.167;

  --RS__zh-Hant-baseFontFamily:'\u65B9\u9AD4', 'PingFang TC', '\u9ED1\u9AD4', 'Heiti TC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK TC', sans-serif;

  --RS__zh-lineHeightCompensation:1.167;

  --RS__zh-baseFontFamily:'\u65B9\u4F53', 'PingFang SC', '\u9ED1\u4F53', 'Heiti SC', 'Microsoft JhengHei UI', 'Microsoft JhengHei', Roboto, Noto, 'Noto Sans CJK SC', sans-serif;

  --RS__th-lineHeightCompensation:1.067;

  --RS__th-baseFontFamily:Thonburi, 'Leelawadee UI', 'Cordia New', Roboto, Noto, 'Noto Sans Thai', sans-serif;

  --RS__te-baseFontFamily:'Kohinoor Telugu', 'Telugu Sangam MN', 'Nirmala UI', Gautami, Roboto, Noto, 'Noto Sans Telugu', sans-serif;

  --RS__ta-lineHeightCompensation:1.067;

  --RS__ta-baseFontFamily:'Tamil Sangam MN', 'Nirmala UI', Latha, Roboto, Noto, 'Noto Sans Tamil', sans-serif;

  --RS__si-lineHeightCompensation:1.167;

  --RS__si-baseFontFamily:'Sinhala Sangam MN', 'Nirmala UI', 'Iskoola Pota', Roboto, Noto, 'Noto Sans Sinhala', sans-serif;

  --RS__pa-lineHeightCompensation:1.1;

  --RS__pa-baseFontFamily:'Gurmukhi MN', 'Nirmala UI', Kartika, Roboto, Noto, 'Noto Sans Gurmukhi', sans-serif;

  --RS__or-lineHeightCompensation:1.167;

  --RS__or-baseFontFamily:'Oriya Sangam MN', 'Nirmala UI', Kalinga, Roboto, Noto, 'Noto Sans Oriya', sans-serif;

  --RS__ml-lineHeightCompensation:1.067;

  --RS__ml-baseFontFamily:'Malayalam Sangam MN', 'Nirmala UI', Kartika, Roboto, Noto, 'Noto Sans Malayalam', sans-serif;

  --RS__lo-baseFontFamily:'Lao Sangam MN', 'Leelawadee UI', 'Lao UI', Roboto, Noto, 'Noto Sans Lao', sans-serif;

  --RS__ko-lineHeightCompensation:1.167;

  --RS__ko-baseFontFamily:'Nanum Gothic', 'Apple SD Gothic Neo', 'Malgun Gothic', Roboto, Noto, 'Noto Sans CJK KR', sans-serif;

  --RS__kn-lineHeightCompensation:1.1;

  --RS__kn-baseFontFamily:'Kannada Sangam MN', 'Nirmala UI', Tunga, Roboto, Noto, 'Noto Sans Kannada', sans-serif;

  --RS__km-lineHeightCompensation:1.067;

  --RS__km-baseFontFamily:'Khmer Sangam MN', 'Leelawadee UI', 'Khmer UI', Roboto, Noto, 'Noto Sans Khmer', sans-serif;

  --RS__ja-lineHeightCompensation:1.167;

  --RS__ja-baseFontFamily:YuGothic, 'Hiragino Maru Gothic ProN', 'Hiragino Sans', 'Yu Gothic UI', 'Meiryo UI', 'MS Gothic', Roboto, Noto, 'Noto Sans CJK JP', sans-serif;

  --RS__iu-baseFontFamily:'Euphemia UCAS', Euphemia, Roboto, Noto, 'Noto Sans Canadian Aboriginal', sans-serif;

  --RS__hy-baseFontFamily:Mshtakan, Sylfaen, Roboto, Noto, 'Noto Serif Armenian', serif;

  --RS__hi-lineHeightCompensation:1.1;

  --RS__hi-baseFontFamily:'Kohinoor Devanagari', 'Devanagari Sangam MN', Kokila, 'Nirmala UI', Roboto, Noto, 'Noto Sans Devanagari', sans-serif;

  --RS__he-lineHeightCompensation:1.1;

  --RS__he-baseFontFamily:'New Peninim MT', 'Arial Hebrew', Gisha, 'Times New Roman', Roboto, Noto, 'Noto Sans Hebrew', sans-serif;

  --RS__gu-lineHeightCompensation:1.167;

  --RS__gu-baseFontFamily:'Gujarati Sangam MN', 'Nirmala UI', Shruti, Roboto, Noto, 'Noto Sans Gujarati', sans-serif;

  --RS__fa-baseFontFamily:'Geeza Pro', 'Arabic Typesetting', Roboto, Noto, 'Noto Naskh Arabic', 'Times New Roman', serif;

  --RS__chr-lineHeightCompensation:1.167;

  --RS__chr-baseFontFamily:'Plantagenet Cherokee', Roboto, Noto, 'Noto Sans Cherokee';

  --RS__bo-baseFontFamily:Kailasa, 'Microsoft Himalaya', Roboto, Noto, 'Noto Sans Tibetan', sans-serif;

  --RS__bn-lineHeightCompensation:1.067;

  --RS__bn-baseFontFamily:'Kohinoor Bangla', 'Bangla Sangam MN', Vrinda, Roboto, Noto, 'Noto Sans Bengali', sans-serif;

  --RS__ar-baseFontFamily:'Geeza Pro', 'Arabic Typesetting', Roboto, Noto, 'Noto Naskh Arabic', 'Times New Roman', serif;

  --RS__am-lineHeightCompensation:1.167;

  --RS__am-baseFontFamily:Kefa, Nyala, Roboto, Noto, 'Noto Sans Ethiopic', serif;

  --RS__latin-lineHeightCompensation:1;

  --RS__latin-baseFontFamily:var(--RS__oldStyleTf);
  --RS__baseFontFamily:var(--RS__latin-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__latin-lineHeightCompensation);
  --RS__baseLineHeight:calc(1.5 * var(--RS__lineHeightCompensation));

  --RS__selectionTextColor:inherit;

  --RS__selectionBackgroundColor:#b4d8fe;

  --RS__visitedColor:#551A8B;

  --RS__linkColor:#0000EE;

  --RS__textColor:#121212;

  --RS__backgroundColor:#FFFFFF;
  color:var(--RS__textColor) !important;

  background-color:var(--RS__backgroundColor) !important;
}

::-moz-selection{
  color:var(--RS__selectionTextColor);
  background-color:var(--RS__selectionBackgroundColor);
}

::selection{
  color:var(--RS__selectionTextColor);
  background-color:var(--RS__selectionBackgroundColor);
}

html{
  font-family:var(--RS__baseFontFamily);
  line-height:1.6;
  line-height:var(--RS__baseLineHeight);
  text-rendering:optimizelegibility;
}

h1, h2, h3{
  line-height:normal;
}

:lang(ja),
:lang(zh),
:lang(ko){
  word-wrap:break-word;
  -webkit-line-break:strict;
  -epub-line-break:strict;
  line-break:strict;
}

math{
  font-family:"Latin Modern Math", "STIX Two Math", "XITS Math", "STIX Math", "Libertinus Math", "TeX Gyre Termes Math", "TeX Gyre Bonum Math", "TeX Gyre Schola", "DejaVu Math TeX Gyre", "TeX Gyre Pagella Math", "Asana Math", "Cambria Math", "Lucida Bright Math", "Minion Math", STIXGeneral, STIXSizeOneSym, Symbol, "Times New Roman", serif;
}

:lang(am){
  --RS__baseFontFamily:var(--RS__am-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__am-lineHeightCompensation);
}

:lang(ar){
  --RS__baseFontFamily:var(--RS__ar-baseFontFamily);
}

:lang(bn){
  --RS__baseFontFamily:var(--RS__bn-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__bn-lineHeightCompensation);
}

:lang(bo){
  --RS__baseFontFamily:var(--RS__bo-baseFontFamily);
}

:lang(chr){
  --RS__baseFontFamily:var(--RS__chr-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__chr-lineHeightCompensation);
}

:lang(fa){
  --RS__baseFontFamily:var(--RS__fa-baseFontFamily);
}

:lang(gu){
  --RS__baseFontFamily:var(--RS__gu-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__gu-lineHeightCompensation);
}

:lang(he){
  --RS__baseFontFamily:var(--RS__he-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__he-lineHeightCompensation);
}

:lang(hi){
  --RS__baseFontFamily:var(--RS__hi-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__hi-lineHeightCompensation);
}

:lang(hy){
  --RS__baseFontFamily:var(--RS__hy-baseFontFamily);
}

:lang(iu){
  --RS__baseFontFamily:var(--RS__iu-baseFontFamily);
}

:lang(ja){
  --RS__baseFontFamily:var(--RS__ja-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ja-lineHeightCompensation);
}

:lang(km){
  --RS__baseFontFamily:var(--RS__km-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__km-lineHeightCompensation);
}

:lang(kn){
  --RS__baseFontFamily:var(--RS__kn-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__kn-lineHeightCompensation);
}

:lang(ko){
  --RS__baseFontFamily:var(--RS__ko-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ko-lineHeightCompensation);
}

:lang(lo){
  --RS__baseFontFamily:var(--RS__lo-baseFontFamily);
}

:lang(ml){
  --RS__baseFontFamily:var(--RS__ml-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ml-lineHeightCompensation);
}

:lang(or){
  --RS__baseFontFamily:var(--RS__or-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__or-lineHeightCompensation);
}

:lang(pa){
  --RS__baseFontFamily:var(--RS__pa-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__pa-lineHeightCompensation);
}

:lang(si){
  --RS__baseFontFamily:var(--RS__si-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__si-lineHeightCompensation);
}

:lang(ta){
  --RS__baseFontFamily:var(--RS__ta-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__ta-lineHeightCompensation);
}

:lang(te){
  --RS__baseFontFamily:var(--RS__te-baseFontFamily);
}

:lang(th){
  --RS__baseFontFamily:var(--RS__th-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__th-lineHeightCompensation);
}

:lang(zh){
  --RS__baseFontFamily:var(--RS__zh-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-lineHeightCompensation);
}

:lang(zh-Hant){
  --RS__baseFontFamily:var(--RS__zh-Hant-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-Hant-lineHeightCompensation);
}

:lang(zh-TW){
  --RS__baseFontFamily:var(--RS__zh-TW-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-TW-lineHeightCompensation);
}

:lang(zh-HK){
  --RS__baseFontFamily:var(--RS__zh-HK-baseFontFamily);
  --RS__lineHeightCompensation:var(--RS__zh-HK-lineHeightCompensation);
}

body{
  widows:2;
  orphans:2;
}

figcaption, th, td{
  widows:1;
  orphans:1;
}

h2, h3, h4, h5, h6, dt,
hr, caption{
  -webkit-column-break-after:avoid;
  page-break-after:avoid;
  break-after:avoid;
}

h1, h2, h3, h4, h5, h6, dt,
figure, tr{
  -webkit-column-break-inside:avoid;
  page-break-inside:avoid;
  break-inside:avoid;
}

body{
  -webkit-hyphenate-character:"\\002D";
  -moz-hyphenate-character:"\\002D";
  -ms-hyphenate-character:"\\002D";
  hyphenate-character:"\\002D";
  -webkit-hyphenate-limit-lines:3;
  -ms-hyphenate-limit-lines:3;
  hyphenate-limit-lines:3;
}

h1, h2, h3, h4, h5, h6, dt,
figcaption, pre, caption, address,
center, code, var{
  -ms-hyphens:none;
  -moz-hyphens:none;
  -webkit-hyphens:none;
  -epub-hyphens:none;
  hyphens:none;
}

body{
  font-variant-numeric:oldstyle-nums proportional-nums;
}

:lang(ja) body,
:lang(zh) body,
:lang(ko) body{
  font-variant-numeric:lining-nums proportional-nums;
}

h1, h2, h3, h4, h5, h6, dt{
  font-variant-numeric:lining-nums proportional-nums;
}

table{
  font-variant-numeric:lining-nums tabular-nums;
}

code, var{
  font-variant-ligatures:none;
  font-variant-numeric:lining-nums tabular-nums slashed-zero;
}

rt{
  font-variant-east-asian:ruby;
}

:lang(ar){
  font-variant-ligatures:common-ligatures;
}

:lang(ko){
  font-kerning:normal;
}

hr{
  color:inherit;
  border-color:currentcolor;
}

table, th, td{
  border-color:currentcolor;
}

figure, blockquote{
  margin:1em 5%;
}

ul, ol{
  padding-left:5%;
}

dd{
  margin-left:5%;
}

pre{
  white-space:pre-wrap;
  -ms-tab-size:2;
  -moz-tab-size:2;
  -webkit-tab-size:2;
  tab-size:2;
}

abbr[title], acronym[title]{
  text-decoration:dotted underline;
}

nobr wbr{
  white-space:normal;
}

ruby > rt, ruby > rp{
  -webkit-user-select:none;
  -moz-user-select:none;
  -ms-user-select:none;
  user-select:none;
}

*:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)),
*:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)),
*:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)),
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) cite, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) dfn, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) em, 
:lang(ja):not(:lang(ja-Latn)):not(:lang(ja-Cyrl)) i,
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) cite, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) dfn, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) em, 
:lang(zh):not(:lang(zh-Latn)):not(:lang(zh-Cyrl)) i,
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) cite, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) dfn, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) em, 
:lang(ko):not(:lang(ko-Latn)):not(:lang(ko-Cyrl)) i{
  font-style:normal;
}

:lang(ja) a,
:lang(zh) a,
:lang(ko) a{
  text-decoration:none;
}

:root{
  --RS__maxMediaWidth:100%;
  --RS__maxMediaHeight:95vh;
  --RS__boxSizingMedia:border-box;
  --RS__boxSizingTable:border-box;
}

a, a span, span a, h1, h2, h3, h4, h5, h6{
  word-wrap:break-word;
}

div{
  max-width:var(--RS__maxMediaWidth);
}

img, svg|svg, video{
  object-fit:contain;

  width:auto;
  height:auto;
  max-width:var(--RS__maxMediaWidth);
  max-height:var(--RS__maxMediaHeight) !important;
  box-sizing:var(--RS__boxSizingMedia);
  -webkit-column-break-inside:avoid;
  page-break-inside:avoid;
  break-inside:avoid;
}

@supports (zoom: 1) and (not ((-webkit-column-axis: horizontal) and (-webkit-column-progression: normal))){

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] img,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] svg|svg,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] video{
    zoom:calc(100% / var(--USER__fontSize));
  }
}

audio{
    max-width:100%;
    -webkit-column-break-inside:avoid;
    page-break-inside:avoid;
    break-inside:avoid;
  }

table{
  max-width:var(--RS__maxMediaWidth);
  box-sizing:var(--RS__boxSizingTable);
}`});var wa={};ct(wa,{default:()=>ac});var ac,Ra=ht(()=>{ac=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

:root{
  --RS__compFontFamily:var(--RS__baseFontFamily);
  --RS__codeFontFamily:var(--RS__monospaceTf);

  --RS__typeScale:1.125;
  --RS__baseFontSize:100%;

  --RS__flowSpacing:1.5rem;
  --RS__paraSpacing:0;
  --RS__paraIndent:1em;

  --RS__linkColor:#0000EE;
  --RS__visitedColor:#551A8B;

  --RS__primaryColor:;
  --RS__secondaryColor:;
}

body{
  font-size:var(--RS__baseFontSize);
}

h1, h2, h3, h4, h5, h6{
  font-family:var(--RS__compFontFamily);
}

blockquote, figure, p, pre,
aside, footer, form, hr{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
}

p{
  margin-top:var(--RS__paraSpacing);
  margin-bottom:var(--RS__paraSpacing);
  text-indent:var(--RS__paraIndent);
}

h1 + p, h2 + p, h3 + p, h4 + p, h5 + p, h6 + p,
hr + p{
  text-indent:0;
}

pre{
  font-family:var(--RS__codeFontFamily);
}

code, kbd, samp, tt{
  font-family:var(--RS__codeFontFamily);
}

sub, sup{
  position:relative;
  font-size:67.5%;
  line-height:1;
}

sub{
  bottom:-0.2ex;
}

sup{
  bottom:0;
}

:link{
  color:var(--RS__linkColor);
}

:visited{
  color:var(--RS__visitedColor);
}

h1{
  margin-top:calc(var(--RS__flowSpacing) * 2);
  margin-bottom:calc(var(--RS__flowSpacing) * 2);
  font-size:calc(((1em * var(--RS__typeScale)) * var(--RS__typeScale)) * var(--RS__typeScale));
}

h2{
  margin-top:calc(var(--RS__flowSpacing) * 2);
  margin-bottom:var(--RS__flowSpacing);
  font-size:calc((1em * var(--RS__typeScale)) * var(--RS__typeScale));
}

h3{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
  font-size:calc(1em * var(--RS__typeScale));
}

h4{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
  font-size:1em;
}

h5{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
  font-size:1em;
  font-variant:small-caps;
}

h6{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:0;
  font-size:1em;
  text-transform:lowercase;
  font-variant:small-caps;
}

dl, ol, ul{
  margin-top:var(--RS__flowSpacing);
  margin-bottom:var(--RS__flowSpacing);
}

table{
  margin:var(--RS__flowSpacing) 0;
  border:1px solid currentcolor;
  border-collapse:collapse;
  empty-cells:show;
}

thead, tbody, tfoot, table > tr{
  vertical-align:top;
}

th{
  text-align:left;
}

th, td{
  padding:4px;
  border:1px solid currentcolor;
}`});var Ca={};ct(Ca,{default:()=>lc});var lc,Ea=ht(()=>{lc=`/*!
 * Readium CSS v.2.0.5
 * Copyright (c) 2017\u20132026. Readium Foundation. All rights reserved.
 * Use of this source code is governed by a BSD-style license which is detailed in the
 * LICENSE file present in the project repository where this source code is maintained.
 * Core maintainer: Jiminy Panoz <jiminy.panoz@edrlab.org> 
 * Contributors: 
 * Daniel Weck
 * Hadrien Gardeur
 * Innovimax
 * L. Le Meur
 * Mickae\u0308l Menu
 * k_taka
 */

@namespace url("http://www.w3.org/1999/xhtml");

@namespace epub url("http://www.idpf.org/2007/ops");

@namespace m url("http://www.w3.org/1998/Math/MathML");

@namespace svg url("http://www.w3.org/2000/svg");

:root{

  --RS__viewportWidth:100%;

  --RS__pageGutter:0;

  --RS__defaultLineLength:100%;

  --RS__colGap:0;

  --RS__colCount:1;

  --RS__colWidth:100vw;
}

@page{
  margin:0 !important;
}

:root{
  position:relative;

  -webkit-column-width:var(--RS__colWidth);
  -moz-column-width:var(--RS__colWidth);
  column-width:var(--RS__colWidth);
  -webkit-column-count:var(--RS__colCount);
  -moz-column-count:var(--RS__colCount);
  column-count:var(--RS__colCount);

  -webkit-column-gap:var(--RS__colGap);
  -moz-column-gap:var(--RS__colGap);
  column-gap:var(--RS__colGap);
  -moz-column-fill:auto;
  column-fill:auto;
  width:var(--RS__viewportWidth);
  height:100vh;
  max-width:var(--RS__viewportWidth);
  max-height:100vh;
  min-width:var(--RS__viewportWidth);
  min-height:100vh;
  padding:0 !important;
  margin:0 !important;
  font-size:1rem !important;
  box-sizing:border-box;
  -webkit-touch-callout:none;
}

body{
  width:100%;
  max-width:var(--RS__defaultLineLength) !important;
  margin:0 auto !important;
  box-sizing:border-box;
}

:root:not([style*="readium-scroll-on"]) body{
  padding:0 var(--RS__pageGutter) !important;
}

:root:not([style*="readium-noOverflow-on"]) body{
  overflow:hidden;
}

@supports (overflow: clip){

   :root:not([style*="readium-noOverflow-on"]){
      overflow:clip;
   }

   :root:not([style*="readium-noOverflow-on"]) body{
      overflow:clip;
      overflow-clip-margin:content-box;
   }
}

:root[style*="readium-scroll-on"]{
  -webkit-columns:auto auto !important;
  -moz-columns:auto auto !important;
  columns:auto auto !important;
  width:auto !important;
  height:auto !important;
  max-width:none !important;
  max-height:none !important;
  min-width:0 !important;
  min-height:0 !important;
}

:root[style*="readium-scroll-on"] body{
  max-width:var(--RS__defaultLineLength) !important;
  box-sizing:border-box !important;
}

:root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]) body{
  overflow:auto;
}

@supports (overflow: clip){

  :root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]){
     overflow:auto;
  }

  :root[style*="readium-scroll-on"]:not([style*="readium-noOverflow-on"]) body{
     overflow:clip;
  }
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingTop"] body{
  padding-top:var(--RS__scrollPaddingTop) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingBottom"] body{
  padding-bottom:var(--RS__scrollPaddingBottom) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingLeft"] body{
  padding-left:var(--RS__scrollPaddingLeft) !important;
}

:root[style*="readium-scroll-on"][style*="--RS__scrollPaddingRight"] body{
  padding-right:var(--RS__scrollPaddingRight) !important;
}

:root[style*="--USER__backgroundColor"]{
  background-color:var(--USER__backgroundColor) !important;
}

:root[style*="--USER__backgroundColor"] *{
  background-color:transparent !important;
}

:root[style*="--USER__textColor"]{
  color:var(--USER__textColor) !important;
}

:root[style*="--USER__textColor"] *:not(a){
  color:inherit !important;
  background-color:transparent !important;
  border-color:currentcolor !important;
}

:root[style*="--USER__textColor"] svg text{
  fill:currentcolor !important;
  stroke:none !important;
}

:root[style*="--USER__linkColor"] a:link,
:root[style*="--USER__linkColor"] a:link *{
  color:var(--USER__linkColor) !important;
}

:root[style*="--USER__visitedColor"] a:visited,
:root[style*="--USER__visitedColor"] a:visited *{
  color:var(--USER__visitedColor) !important;
}

:root[style*="--USER__selectionBackgroundColor"][style*="--USER__selectionTextColor"] ::-moz-selection{
  color:var(--USER__selectionTextColor) !important;
  background-color:var(--USER__selectionBackgroundColor) !important;
}

:root[style*="--USER__selectionBackgroundColor"][style*="--USER__selectionTextColor"] ::selection{
  color:var(--USER__selectionTextColor) !important;
  background-color:var(--USER__selectionBackgroundColor) !important;
}

:root[style*="--USER__colCount"]{
  -webkit-column-count:var(--USER__colCount);
  -moz-column-count:var(--USER__colCount);
  column-count:var(--USER__colCount);

  --RS__colWidth:auto;
}

:root[style*="--USER__colCount: 0"],
:root[style*="--USER__colCount:0"]{
  -webkit-column-count:1;
  -moz-column-count:1;
  column-count:1;
}

:root[style*="--USER__colCount: 0"],
:root[style*="--USER__colCount:0"],
:root[style*="--USER__colCount: 1"],
:root[style*="--USER__colCount:1"]{
  --RS__colWidth:100vw;
}

:root[style*="--USER__lineLength"] body{
    max-width:var(--USER__lineLength) !important;
  }

:root[style*="--USER__textAlign"]{
  text-align:var(--USER__textAlign);
}

:root[style*="--USER__textAlign"] body,
:root[style*="--USER__textAlign"] p:not(
  blockquote p,
  figcaption p,
  header p,
  hgroup p,
  :root[style*="readium-experimentalHeaderFiltering-on"] p[class*="title"],
  :root[style*="readium-experimentalHeaderFiltering-on"] div:has(+ *) > h1 + p,
  :root[style*="readium-experimentalHeaderFiltering-on"] div:has(+ *) > p:has(+ h1)
),
:root[style*="--USER__textAlign"] li,
:root[style*="--USER__textAlign"] dd{
  text-align:var(--USER__textAlign) !important;
  -moz-text-align-last:auto !important;
  -epub-text-align-last:auto !important;
  text-align-last:auto !important;
}

:root[style*="--USER__bodyHyphens"]{
  -webkit-hyphens:var(--USER__bodyHyphens) !important;
  -moz-hyphens:var(--USER__bodyHyphens) !important;
  -ms-hyphens:var(--USER__bodyHyphens) !important;
  -epub-hyphens:var(--USER__bodyHyphens) !important;
  hyphens:var(--USER__bodyHyphens) !important;
}

:root[style*="--USER__bodyHyphens"] body,
:root[style*="--USER__bodyHyphens"] p,
:root[style*="--USER__bodyHyphens"] li,
:root[style*="--USER__bodyHyphens"] div,
:root[style*="--USER__bodyHyphens"] dd{
  -webkit-hyphens:var(--USER__bodyHyphens) !important;
  -moz-hyphens:var(--USER__bodyHyphens) !important;
  -ms-hyphens:var(--USER__bodyHyphens) !important;
  -epub-hyphens:var(--USER__bodyHyphens) !important;
  hyphens:var(--USER__bodyHyphens) !important;
}

:root[style*="--USER__fontFamily"]{
  font-family:var(--USER__fontFamily) !important;
}

:root[style*="--USER__fontFamily"] *{
  font-family:revert !important;
}

:root[style*="readium-a11y-on"]{
  font-style:normal !important;
  font-weight:normal !important;
}

:root[style*="readium-a11y-on"] body *:not(code):not(var):not(kbd):not(samp){
  font-family:inherit !important;
  font-style:inherit !important;
  font-weight:inherit !important;
}

:root[style*="readium-a11y-on"] body *:not(a){
  text-decoration:none !important;
}

:root[style*="readium-a11y-on"] body *{
  font-variant-caps:normal !important;
  font-variant-numeric:normal !important;
  font-variant-position:normal !important;
}

:root[style*="readium-a11y-on"] sup,
:root[style*="readium-a11y-on"] sub{
  font-size:1rem !important;
  vertical-align:baseline !important;
}

:root:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] body{
  zoom:var(--USER__fontSize) !important;
}

:root:not([style*="readium-deprecatedFontSize-on"])[style*="readium-iOSPatch-on"][style*="--USER__fontSize"] body{
  -webkit-text-size-adjust:var(--USER__fontSize) !important;
}

@supports selector(figure:has(> img)){

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> img),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> video),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> svg),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> canvas),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> iframe),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figure:has(> audio),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> img:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> video:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> svg:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> canvas:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> iframe:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] div:has(> audio:only-child),
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] table{
    zoom:calc(100% / var(--USER__fontSize)) !important;
  }

  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] figcaption,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] caption,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] td,
  :root[style*="readium-experimentalZoom-on"]:not([style*="readium-deprecatedFontSize-on"]):not([style*="readium-iOSPatch-on"])[style*="--USER__fontSize"] th{
    zoom:var(--USER__fontSize) !important;
  }
}

@supports not (zoom: 1){

  :root[style*="--USER__fontSize"]{
    font-size:var(--USER__fontSize) !important;
  }
}

:root[style*="readium-deprecatedFontSize-on"][style*="--USER__fontSize"]{
  font-size:var(--USER__fontSize) !important;
}

:root[style*="--USER__lineHeight"]{
  line-height:var(--USER__lineHeight) !important;
}

:root[style*="--USER__lineHeight"] body,
:root[style*="--USER__lineHeight"] p,
:root[style*="--USER__lineHeight"] li,
:root[style*="--USER__lineHeight"] div{
  line-height:var(--USER__lineHeight) !important;
}

:root[style*="--USER__paraSpacing"] p{
  margin-top:var(--USER__paraSpacing) !important;
  margin-bottom:var(--USER__paraSpacing) !important;
}

:root[style*="--USER__paraIndent"] p:not(
  blockquote p,
  figcaption p,
  header p,
  hgroup p,
  :root[style*="readium-experimentalHeaderFiltering-on"] p[class*="title"],
  :root[style*="readium-experimentalHeaderFiltering-on"] div:has(+ *) > h1 + p,
  :root[style*="readium-experimentalHeaderFiltering-on"] div:has(+ *) > p:has(+ h1)
){
  text-indent:var(--USER__paraIndent) !important;
}

:root[style*="--USER__paraIndent"] p *{
  text-indent:0 !important;
}

:root[style*="--USER__wordSpacing"] h1,
:root[style*="--USER__wordSpacing"] h2,
:root[style*="--USER__wordSpacing"] h3,
:root[style*="--USER__wordSpacing"] h4,
:root[style*="--USER__wordSpacing"] h5,
:root[style*="--USER__wordSpacing"] h6,
:root[style*="--USER__wordSpacing"] p,
:root[style*="--USER__wordSpacing"] li,
:root[style*="--USER__wordSpacing"] div,
:root[style*="--USER__wordSpacing"] dt,
:root[style*="--USER__wordSpacing"] dd{
  word-spacing:var(--USER__wordSpacing) !important;
}

:root[style*="--USER__letterSpacing"] h1,
:root[style*="--USER__letterSpacing"] h2,
:root[style*="--USER__letterSpacing"] h3,
:root[style*="--USER__letterSpacing"] h4,
:root[style*="--USER__letterSpacing"] h5,
:root[style*="--USER__letterSpacing"] h6,
:root[style*="--USER__letterSpacing"] p,
:root[style*="--USER__letterSpacing"] li,
:root[style*="--USER__letterSpacing"] div,
:root[style*="--USER__letterSpacing"] dt,
:root[style*="--USER__letterSpacing"] dd{
  letter-spacing:var(--USER__letterSpacing) !important;
  font-variant:none !important;
}

:root[style*="--USER__ligatures"]{
  font-variant-ligatures:var(--USER__ligatures) !important;
}

:root[style*="--USER__ligatures"] *{
  font-variant-ligatures:inherit !important;
}

:root[style*="--USER__fontWeight"] body{
  font-weight:var(--USER__fontWeight) !important;
}

:root[style*="--USER__fontWeight"] b,
:root[style*="--USER__fontWeight"] strong{
  font-weight:bolder;
}

:root[style*="--USER__fontWidth"] body{
  font-stretch:var(--USER__fontWidth) !important;
}

:root[style*="--USER__fontOpticalSizing"] body{
  font-optical-sizing:var(--USER__fontOpticalSizing) !important;
}

:root[style*="readium-blend-on"] svg,
:root[style*="readium-blend-on"] img{
  background-color:transparent !important;
  mix-blend-mode:multiply !important;
}

:root[style*="--USER__darkenImages"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) !important;
  filter:brightness(var(--USER__darkenImages)) !important;
}

:root[style*="readium-darken-on"] img{
  -webkit-filter:brightness(80%) !important;
  filter:brightness(80%) !important;
}

:root[style*="--USER__invertImages"] img{
  -webkit-filter:invert(var(--USER__invertImages)) !important;
  filter:invert(var(--USER__invertImages)) !important;
}

:root[style*="readium-invert-on"] img{
  -webkit-filter:invert(100%) !important;
  filter:invert(100%) !important;
}

:root[style*="--USER__darkenImages"][style*="--USER__invertImages"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) invert(var(--USER__invertImages)) !important;
  filter:brightness(var(--USER__darkenImages)) invert(var(--USER__invertImages)) !important;
}

:root[style*="readium-darken-on"][style*="--USER__invertImages"] img{
  -webkit-filter:brightness(80%) invert(var(--USER__invertImages)) !important;
  filter:brightness(80%) invert(var(--USER__invertImages)) !important;
}

:root[style*="--USER__darkenImages"][style*="readium-invert-on"] img{
  -webkit-filter:brightness(var(--USER__darkenImages)) invert(100%) !important;
  filter:brightness(var(--USER__darkenImages)) invert(100%) !important;
}

:root[style*="readium-darken-on"][style*="readium-invert-on"] img{
  -webkit-filter:brightness(80%) invert(100%) !important;
  filter:brightness(80%) invert(100%) !important;
}

:root[style*="--USER__invertGaiji"] img[class*="gaiji"]{
  -webkit-filter:invert(var(--USER__invertGaiji)) !important;
  filter:invert(var(--USER__invertGaiji)) !important;
}

:root[style*="readium-invertGaiji-on"] img[class*="gaiji"]{
  -webkit-filter:invert(100%) !important;
  filter:invert(100%) !important;
}

:root[style*="readium-normalize-on"]{
  --USER__typeScale:1.2;
}

:root[style*="readium-normalize-on"] p,
:root[style*="readium-normalize-on"] li,
:root[style*="readium-normalize-on"] div,
:root[style*="readium-normalize-on"] pre,
:root[style*="readium-normalize-on"] dd{
  font-size:1rem !important;
}

:root[style*="readium-normalize-on"] h1{
  font-size:1.75rem !important;
  font-size:calc(((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h2{
  font-size:1.5rem !important;
  font-size:calc((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h3{
  font-size:1.25rem !important;
  font-size:calc(1rem * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"] h4,
:root[style*="readium-normalize-on"] h5,
:root[style*="readium-normalize-on"] h6{
  font-size:1rem !important;
}

:root[style*="readium-normalize-on"] small{
  font-size:smaller !important;
}

:root[style*="readium-normalize-on"] sub,
:root[style*="readium-normalize-on"] sup{
  font-size:67.5% !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h1{
  font-size:calc(((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h2{
  font-size:calc((1rem * var(--USER__typeScale)) * var(--USER__typeScale)) !important;
}

:root[style*="readium-normalize-on"][style*="--USER__typeScale"] h3{
  font-size:calc(1rem * var(--USER__typeScale)) !important;
}

:root[style*="readium-iPadOSPatch-on"] body{
  -webkit-text-size-adjust:none;
}

:root[style*="readium-iPadOSPatch-on"] p, 
:root[style*="readium-iPadOSPatch-on"] h1, 
:root[style*="readium-iPadOSPatch-on"] h2, 
:root[style*="readium-iPadOSPatch-on"] h3, 
:root[style*="readium-iPadOSPatch-on"] h4, 
:root[style*="readium-iPadOSPatch-on"] h5, 
:root[style*="readium-iPadOSPatch-on"] h6, 
:root[style*="readium-iPadOSPatch-on"] li, 
:root[style*="readium-iPadOSPatch-on"] th, 
:root[style*="readium-iPadOSPatch-on"] td, 
:root[style*="readium-iPadOSPatch-on"] dt, 
:root[style*="readium-iPadOSPatch-on"] dd, 
:root[style*="readium-iPadOSPatch-on"] pre, 
:root[style*="readium-iPadOSPatch-on"] address, 
:root[style*="readium-iPadOSPatch-on"] details, 
:root[style*="readium-iPadOSPatch-on"] summary,
:root[style*="readium-iPadOSPatch-on"] figcaption,
:root[style*="readium-iPadOSPatch-on"] div:not(:has(p, h1, h2, h3, h4, h5, h6, li, th, td, dt, dd, pre, address, aside, details, figcaption, summary)),
:root[style*="readium-iPadOSPatch-on"] aside:not(:has(p, h1, h2, h3, h4, h5, h6, li, th, td, dt, dd, pre, address, aside, details, figcaption, summary)){
  -webkit-text-zoom:reset;
}

:root[style*="readium-iPadOSPatch-on"] abbr, 
:root[style*="readium-iPadOSPatch-on"] b, 
:root[style*="readium-iPadOSPatch-on"] bdi, 
:root[style*="readium-iPadOSPatch-on"] bdo, 
:root[style*="readium-iPadOSPatch-on"] cite, 
:root[style*="readium-iPadOSPatch-on"] code, 
:root[style*="readium-iPadOSPatch-on"] dfn, 
:root[style*="readium-iPadOSPatch-on"] em, 
:root[style*="readium-iPadOSPatch-on"] i, 
:root[style*="readium-iPadOSPatch-on"] kbd, 
:root[style*="readium-iPadOSPatch-on"] mark, 
:root[style*="readium-iPadOSPatch-on"] q, 
:root[style*="readium-iPadOSPatch-on"] rp, 
:root[style*="readium-iPadOSPatch-on"] rt, 
:root[style*="readium-iPadOSPatch-on"] ruby, 
:root[style*="readium-iPadOSPatch-on"] s, 
:root[style*="readium-iPadOSPatch-on"] samp, 
:root[style*="readium-iPadOSPatch-on"] small, 
:root[style*="readium-iPadOSPatch-on"] span, 
:root[style*="readium-iPadOSPatch-on"] strong, 
:root[style*="readium-iPadOSPatch-on"] sub, 
:root[style*="readium-iPadOSPatch-on"] sup, 
:root[style*="readium-iPadOSPatch-on"] time, 
:root[style*="readium-iPadOSPatch-on"] u, 
:root[style*="readium-iPadOSPatch-on"] var{
  -webkit-text-zoom:normal;
}

:root[style*="readium-iPadOSPatch-on"] p:not(:has(b, cite, em, i, q, s, small, span, strong)):first-line{
  -webkit-text-zoom:normal;
}`});var Pa={};ct(Pa,{default:()=>hc});var hc,Fa=ht(()=>{hc=`/* Readium CSS
   EBPAJ Fonts Patch module

   A stylesheet improving EBPAJ @font-face declarations to cover all platforms

   Repo: https://github.com/readium/css */

/* EBPAJ template only references fonts from MS Windows\u2026
   so we must reference fonts from other platforms
   and override authors\u2019 stylesheets.
   What we do there is keeping their default value and providing fallbacks.

   /!\\ /!\\ /!\\ /!\\ /!\\
   FYI, you might want to load this polyfill only if you find
   one of the following metadata items in the OPF package:
   - version 1:
     <dc:description id="ebpaj-guide">ebpaj-guide-1.0</dc:description>
   - version 1.1:
     <meta property="ebpaj:guide-version">1.1</meta>
*/

/* 
   Hiragino PostScript Font name lists:
   https://www.screen.co.jp/ga_product/sento/support/QA/ss_psname.html
*/

/* \u6A2A\u7D44\u307F\u7528 (horizontal writing) */

@font-face {
  font-family: "serif-ja";
  src: local("\uFF2D\uFF33 \uFF30\u660E\u671D"), /* for IE */
      local("MS PMincho"), /* \uFF2D\uFF33 \uFF30\u660E\u671D */
      local("HiraMinProN-W3"), local("Hiragino Mincho ProN"), /* \u30D2\u30E9\u30AE\u30CE\u660E\u671D ProN W3 */
      local("HiraMinPro-W3"), local("Hiragino Mincho Pro"), /* \u30D2\u30E9\u30AE\u30CE\u660E\u671D Pro W3 */
      local("YuMin-Medium"), local("YuMincho"), /* \u6E38\u660E\u671D\u4F53(macOS) */
      local("Yu Mincho"), /* \u6E38\u660E\u671D(Windows) */
      local("BIZ UDPMincho"); /* BIZ UDP\u660E\u671D */
}

@font-face {
  font-family: "sans-serif-ja";
  src: local("\uFF2D\uFF33 \uFF30\u30B4\u30B7\u30C3\u30AF"), /* for IE */
       local("MS PGothic"), /* \uFF2D\uFF33 \uFF30\u30B4\u30B7\u30C3\u30AF */
       local("HiraginoSans-W3"), local("Hiragino Sans"), /* \u30D2\u30E9\u30AE\u30CE\u89D2\u30B4\u30B7\u30C3\u30AF */
       local("HiraKakuProN-W3"), local("Hiragino Kaku Gothic ProN"), /* \u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 ProN W3 */
       local("HiraKakuPro-W3"), local("Hiragino Kaku Gothic Pro"), /* \u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 Pro W3 */
       local("\u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3"), /* for old  Safari */
       local("HiraginoKaku-W3-90msp-RKSJ-H"), /* \u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3(TrueType) */
       local("YuGothic-Medium"), local("YuGothic"), /* \u6E38\u30B4\u30B7\u30C3\u30AF\u4F53(macOS) */
       local("Yu Gothic Medium"), local("Yu Gothic"), /* \u6E38\u30B4\u30B7\u30C3\u30AF(Windows) "Yu Gothic" is a fallback. */
       local("BIZ UDPGothic"); /* BIZ UDP\u30B4\u30B7\u30C3\u30AF */
}

/* \u7E26\u7D44\u307F\u7528 (vertical writing) */

@font-face {
  font-family: "serif-ja-v";
  src: local("\uFF2D\uFF33 \u660E\u671D"), /* for IE */
       local("MS Mincho"), /* \uFF2D\uFF33 \u660E\u671D */
       local("HiraMinProN-W3"), local("Hiragino Mincho ProN"), /* \u30D2\u30E9\u30AE\u30CE\u660E\u671D ProN W3 */
       local("HiraMinPro-W3"), local("Hiragino Mincho Pro"), /* \u30D2\u30E9\u30AE\u30CE\u660E\u671D Pro W3 */
       local("YuMin-Medium"), local("YuMincho"), /* \u6E38\u660E\u671D\u4F53(macOS) */
       local("Yu Mincho"), /* \u6E38\u660E\u671D(Windows) */
       local("BIZ UDMincho"); /*  BIZ UD\u660E\u671D */
}

@font-face {
  font-family: "sans-serif-ja-v";
  src: local("\uFF2D\uFF33 \u30B4\u30B7\u30C3\u30AF"), /* for IE */
       local("MS Gothic"), /* \uFF2D\uFF33 \u30B4\u30B7\u30C3\u30AF */
       local("HiraginoSans-W3"), local("Hiragino Sans"), /* \u30D2\u30E9\u30AE\u30CE\u89D2\u30B4\u30B7\u30C3\u30AF */
       local("HiraKakuProN-W3"), local("Hiragino Kaku Gothic ProN"), /* \u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 ProN W3 */
       local("HiraKakuPro-W3"), local("Hiragino Kaku Gothic Pro"), /* \u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 Pro W3 */
       local("\u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3"), /* for old Safari */
       local("HiraKakuDS-W3-83pv-RKSJ-H"), /* \u30D2\u30E9\u30AE\u30CE\u89D2\u30B4 W3(TrueType) */
       local("YuGothic-Medium"), local("YuGothic"), /* \u6E38\u30B4\u30B7\u30C3\u30AF\u4F53(macOS) */
       local("Yu Gothic Medium"), local("Yu Gothic"), /* \u6E38\u30B4\u30B7\u30C3\u30AF(Windows)  "Yu Gothic" is a fallback. */
       local("BIZ UDGothic"); /* BIZ UD\u30B4\u30B7\u30C3\u30AF */
}`});var ti=class{close(){}links(){return[]}get(t){throw Error("This is an empty fetcher")}};var xe=class{constructor(t,e){this.client=t||window.fetch.bind(window),this.baseUrl=e}links(){return[]}get(t){let e=t.toURL(this.baseUrl);if(e===void 0)throw Error(`Invalid HREF: ${t.href}`);return new ei(this.client,t,e)}close(){}},ei=class{constructor(t,e,i){this.client=t||window.fetch.bind(window),this._link=e,this.url=i}async headResponse(){if(this._headResponse)return this._headResponse;let t=await this.client(this.url,{method:"HEAD"});if(!t.ok)throw new Error(`http HEAD request for ${this.url} failed with HTTP status code ${t.status}`);return this._headResponse=t,t}close(){}async link(){return this._link}async read(t,e){if(t)throw new Error("http read range not implemented!");let i=await this.client(this.url,e?.signal?{signal:e.signal}:void 0);if(!i.ok)throw new Error(`http GET request for ${this.url} failed with HTTP status code ${i.status}`);return new Uint8Array(await i.arrayBuffer())}async length(){let t=(await this.headResponse()).headers.get("content-length");if(t===null||t==="")throw new Error("length for resource unavailable");return parseInt(t)}async readAsJSON(){let t=await this.client(this.url);if(!t.ok)throw new Error(`http GET request for ${this.url} failed with HTTP status code ${t.status}`);return await t.json()}async readAsString(){let t=await this.client(this.url);if(!t.ok)throw new Error(`http GET request for ${this.url} failed with HTTP status code ${t.status}`);return await t.text()}async readAsXML(){let t=await this.client(this.url);if(!t.ok)throw new Error(`http GET request for ${this.url} failed with HTTP status code ${t.status}`);return new DOMParser().parseFromString(await t.text(),this._link.mediaType.isHTML?this._link.mediaType.essence:"text/xml")}};function lo(n){return n&&Array.isArray(n)?n:void 0}function B(n){return n&&typeof n=="string"?[n]:lo(n)}function ho(n){return typeof n=="string"?new Date(n):void 0}function Wt(n){return isNaN(n)?void 0:n}function dt(n){return Wt(n)!==void 0&&Math.sign(n)>=0?n:void 0}function Bt(n){let t=new Array;return n.forEach(e=>t.push(e)),t}var ii=class n{constructor(t={}){this.conformsTo=t.conformsTo??[],this.certification=t.certification??null,this.summary=t.summary??null,this.accessMode=t.accessMode??[],this.accessModeSufficient=t.accessModeSufficient??[],this.feature=t.feature??[],this.hazard=t.hazard??[],this.exemption=t.exemption??[]}static deserialize(t){if(!t||typeof t!="object")return;let e=t,i=B(e.conformsTo),o=B(e.accessMode),r=lo(e.accessModeSufficient),s=B(e.feature),a=B(e.hazard),h=B(e.exemption);return new n({conformsTo:i?i.map(l=>Aa.deserialize(l)).filter(l=>l!==void 0):void 0,certification:e.certification?co.deserialize(e.certification):void 0,summary:e.summary,accessMode:o?o.map(l=>Da.deserialize(l)).filter(l=>l!==void 0):void 0,accessModeSufficient:r?r.map(l=>Ia.deserialize(l)).filter(l=>l!==void 0):void 0,feature:s?s.map(l=>Ua.deserialize(l)).filter(l=>l!==void 0):void 0,hazard:a?a.map(l=>Ha.deserialize(l)).filter(l=>l!==void 0):void 0,exemption:h?h.map(l=>Wa.deserialize(l)).filter(l=>l!==void 0):void 0})}serialize(){let t={};return this.conformsTo?.length>0&&(t.conformsTo=this.conformsTo.map(e=>e.serialize())),this.certification!==void 0&&this.certification!==null&&(t.certification=this.certification.serialize()),this.summary!==void 0&&this.summary!==null&&(t.summary=this.summary),this.accessMode?.length>0&&(t.accessMode=this.accessMode.map(e=>e.serialize())),this.accessModeSufficient?.length>0&&(t.accessModeSufficient=this.accessModeSufficient.map(e=>e.serialize())),this.feature?.length>0&&(t.feature=this.feature.map(e=>e.serialize())),this.hazard?.length>0&&(t.hazard=this.hazard.map(e=>e.serialize())),this.exemption?.length>0&&(t.exemption=this.exemption.map(e=>e.serialize())),t}},L=class nt{constructor(t){this.uri=t}static deserialize(t){if(!(!t||typeof t!="string"))return new nt(t)}serialize(){return this.uri}get isWCAGLevelA(){return this===nt.EPUB_A11Y_10_WCAG_20_A||this===nt.EPUB_A11Y_11_WCAG_20_A||this===nt.EPUB_A11Y_11_WCAG_21_A||this===nt.EPUB_A11Y_11_WCAG_22_A}get isWCAGLevelAA(){return this===nt.EPUB_A11Y_10_WCAG_20_AA||this===nt.EPUB_A11Y_11_WCAG_20_AA||this===nt.EPUB_A11Y_11_WCAG_21_AA||this===nt.EPUB_A11Y_11_WCAG_22_AA}get isWCAGLevelAAA(){return this===nt.EPUB_A11Y_10_WCAG_20_AAA||this===nt.EPUB_A11Y_11_WCAG_20_AAA||this===nt.EPUB_A11Y_11_WCAG_21_AAA||this===nt.EPUB_A11Y_11_WCAG_22_AAA}};L.EPUB_A11Y_10_WCAG_20_A=new L("http://www.idpf.org/epub/a11y/accessibility-20170105.html#wcag-a"),L.EPUB_A11Y_10_WCAG_20_AA=new L("http://www.idpf.org/epub/a11y/accessibility-20170105.html#wcag-aa"),L.EPUB_A11Y_10_WCAG_20_AAA=new L("http://www.idpf.org/epub/a11y/accessibility-20170105.html#wcag-aaa"),L.EPUB_A11Y_11_WCAG_20_A=new L("https://www.w3.org/TR/epub-a11y-11#wcag-2.0-a"),L.EPUB_A11Y_11_WCAG_20_AA=new L("https://www.w3.org/TR/epub-a11y-11#wcag-2.0-aa"),L.EPUB_A11Y_11_WCAG_20_AAA=new L("https://www.w3.org/TR/epub-a11y-11#wcag-2.0-aaa"),L.EPUB_A11Y_11_WCAG_21_A=new L("https://www.w3.org/TR/epub-a11y-11#wcag-2.1-a"),L.EPUB_A11Y_11_WCAG_21_AA=new L("https://www.w3.org/TR/epub-a11y-11#wcag-2.1-aa"),L.EPUB_A11Y_11_WCAG_21_AAA=new L("https://www.w3.org/TR/epub-a11y-11#wcag-2.1-aaa"),L.EPUB_A11Y_11_WCAG_22_A=new L("https://www.w3.org/TR/epub-a11y-11#wcag-2.2-a"),L.EPUB_A11Y_11_WCAG_22_AA=new L("https://www.w3.org/TR/epub-a11y-11#wcag-2.2-aa"),L.EPUB_A11Y_11_WCAG_22_AAA=new L("https://www.w3.org/TR/epub-a11y-11#wcag-2.2-aaa");var Aa=L,co=class n{constructor(t=null,e=null,i=null){this.certifiedBy=t,this.credential=e,this.report=i}static deserialize(t){if(!(!t||typeof t!="object"))return new n(t.certifiedBy,t.credential,t.report)}serialize(){let t={};return this.certifiedBy&&(t.certifiedBy=this.certifiedBy),this.credential&&(t.credential=this.credential),this.report&&(t.report=this.report),t}},N=class Fn{constructor(t){this.value=t}static deserialize(t){if(!(!t||typeof t!="string"))return new Fn(t)}serialize(){return this.value}};N.AUDITORY=new N("auditory"),N.CHART_ON_VISUAL=new N("chartOnVisual"),N.CHEM_ON_VISUAL=new N("chemOnVisual"),N.COLOR_DEPENDENT=new N("colorDependent"),N.DIAGRAM_ON_VISUAL=new N("diagramOnVisual"),N.MATH_ON_VISUAL=new N("mathOnVisual"),N.MUSIC_ON_VISUAL=new N("musicOnVisual"),N.TACTILE=new N("tactile"),N.TEXT_ON_VISUAL=new N("textOnVisual"),N.TEXTUAL=new N("textual"),N.VISUAL=new N("visual");var Da=N,St=class jt{constructor(t){if(typeof t=="string"){if(!jt.VALID_MODES.has(t.toLowerCase()))return;this.value=t.toLowerCase()}else{let e=t.filter(i=>jt.VALID_MODES.has(i.toLowerCase()));if(e.length===0)return;this.value=Array.from(new Set(e))}}static deserialize(t){if(!t)return;if(typeof t=="string")return jt.VALID_MODES.has(t.toLowerCase())?new jt(t):void 0;if(!Array.isArray(t))return;let e=t.filter(i=>i?jt.VALID_MODES.has(i.toLowerCase()):!1);if(e.length!==0)return new jt(e)}serialize(){return this.value}};St.VALID_MODES=new Set(["auditory","tactile","textual","visual"]),St.AUDITORY=new St("auditory"),St.TACTILE=new St("tactile"),St.TEXTUAL=new St("textual"),St.VISUAL=new St("visual");var Ia=St,_=class xn{constructor(t){this.value=t}static deserialize(t){if(!(!t||typeof t!="string"))return new xn(t)}serialize(){return this.value}};_.NONE=new _("none"),_.ANNOTATIONS=new _("annotations"),_.ARIA=new _("ARIA"),_.INDEX=new _("index"),_.PAGE_BREAK_MARKERS=new _("pageBreakMarkers"),_.PAGE_NAVIGATION=new _("pageNavigation"),_.PRINT_PAGE_NUMBERS=new _("printPageNumbers"),_.READING_ORDER=new _("readingOrder"),_.STRUCTURAL_NAVIGATION=new _("structuralNavigation"),_.TABLE_OF_CONTENTS=new _("tableOfContents"),_.TAGGED_PDF=new _("taggedPDF"),_.ALTERNATIVE_TEXT=new _("alternativeText"),_.AUDIO_DESCRIPTION=new _("audioDescription"),_.CAPTIONS=new _("captions"),_.CLOSED_CAPTIONS=new _("closedCaptions"),_.DESCRIBED_MATH=new _("describedMath"),_.LONG_DESCRIPTION=new _("longDescription"),_.OPEN_CAPTIONS=new _("openCaptions"),_.SIGN_LANGUAGE=new _("signLanguage"),_.TRANSCRIPT=new _("transcript"),_.DISPLAY_TRANSFORMABILITY=new _("displayTransformability"),_.SYNCHRONIZED_AUDIO_TEXT=new _("synchronizedAudioText"),_.TIMING_CONTROL=new _("timingControl"),_.UNLOCKED=new _("unlocked"),_.CHEM_ML=new _("ChemML"),_.LATEX=new _("latex"),_.LATEX_CHEMISTRY=new _("latex-chemistry"),_.MATH_ML=new _("MathML"),_.MATH_ML_CHEMISTRY=new _("MathML-chemistry"),_.TTS_MARKUP=new _("ttsMarkup"),_.HIGH_CONTRAST_AUDIO=new _("highContrastAudio"),_.HIGH_CONTRAST_DISPLAY=new _("highContrastDisplay"),_.LARGE_PRINT=new _("largePrint"),_.BRAILLE=new _("braille"),_.TACTILE_GRAPHIC=new _("tactileGraphic"),_.TACTILE_OBJECT=new _("tactileObject"),_.FULL_RUBY_ANNOTATIONS=new _("fullRubyAnnotations"),_.HORIZONTAL_WRITING=new _("horizontalWriting"),_.RUBY_ANNOTATIONS=new _("rubyAnnotations"),_.VERTICAL_WRITING=new _("verticalWriting"),_.WITH_ADDITIONAL_WORD_SEGMENTATION=new _("withAdditionalWordSegmentation"),_.WITHOUT_ADDITIONAL_WORD_SEGMENTATION=new _("withoutAdditionalWordSegmentation");var Ua=_,M=class kn{constructor(t){this.value=t}static deserialize(t){if(!(!t||typeof t!="string"))return new kn(t)}serialize(){return this.value}};M.FLASHING=new M("flashing"),M.NO_FLASHING_HAZARD=new M("noFlashingHazard"),M.UNKNOWN_FLASHING_HAZARD=new M("unknownFlashingHazard"),M.MOTION_SIMULATION=new M("motionSimulation"),M.NO_MOTION_SIMULATION_HAZARD=new M("noMotionSimulationHazard"),M.UNKNOWN_MOTION_SIMULATION_HAZARD=new M("unknownMotionSimulationHazard"),M.SOUND=new M("sound"),M.NO_SOUND_HAZARD=new M("noSoundHazard"),M.UNKNOWN_SOUND_HAZARD=new M("unknownSoundHazard"),M.UNKNOWN=new M("unknown"),M.NONE=new M("none");var Ha=M,D=class Tn{constructor(t){this.value=t}static deserialize(t){if(!(!t||typeof t!="string"))return new Tn(t)}serialize(){return this.value}};D.NONE=new D("none"),D.DOCUMENTED=new D("documented"),D.LEGAL=new D("legal"),D.TEMPORARY=new D("temporary"),D.TECHNICAL=new D("technical"),D.EAA_DISPROPORTIONATE_BURDEN=new D("eaa-disproportionate-burden"),D.EAA_FUNDAMENTAL_ALTERATION=new D("eaa-fundamental-alteration"),D.EAA_MICROENTERPRISE=new D("eaa-microenterprise"),D.EAA_TECHNICAL_IMPOSSIBILITY=new D("eaa-technical-impossibility"),D.EAA_TEMPORARY=new D("eaa-temporary");var Wa=D;var v=(n=>(n.reflowable="reflowable",n.fixed="fixed",n.scrolled="scrolled",n))(v||{});var ke=class n{constructor(t){this.cssSelector=t.cssSelector,this.textNodeIndex=t.textNodeIndex,this.charOffset=t.charOffset}static deserialize(t){if(!(t&&t.cssSelector))return;let e=dt(t.textNodeIndex);if(e===void 0)return;let i=dt(t.charOffset);return i===void 0&&(i=dt(t.offset)),new n({cssSelector:t.cssSelector,textNodeIndex:e,charOffset:i})}serialize(){let t={cssSelector:this.cssSelector,textNodeIndex:this.textNodeIndex};return this.charOffset!==void 0&&(t.charOffset=this.charOffset),t}};var oi=class n{constructor(t){this.start=t.start,this.end=t.end}static deserialize(t){if(!t)return;let e=ke.deserialize(t.start);if(e)return new n({start:e,end:ke.deserialize(t.end)})}serialize(){let t={start:this.start.serialize()};return this.end&&(t.end=this.end.serialize()),t}};function Gt(n){let t=n.split(",")[0].trim(),e=(t.toLowerCase().startsWith("npt:")?t.slice(4):t).split(":");if(e.length===1){let i=parseFloat(e[0]);return isNaN(i)?void 0:i}if(e.length===2){let i=parseInt(e[0],10),o=parseFloat(e[1]);return isNaN(i)||isNaN(o)?void 0:i*60+o}if(e.length===3){let i=parseInt(e[0],10),o=parseInt(e[1],10),r=parseFloat(e[2]);return isNaN(i)||isNaN(o)||isNaN(r)?void 0:i*3600+o*60+r}}function zn(n){let t=Gt(n);return t!==void 0&&t===0}function On(n){let t=Math.floor(n),e=Math.floor(t/3600),i=Math.floor(t%3600/60),o=t%60,r=String(i).padStart(2,"0"),s=String(o).padStart(2,"0");return e>0?`${e}:${r}:${s}`:`${i}:${s}`}var ni=null,mo=null,Te=0,de={r:255,g:255,b:255,a:1},ce=new Map,Ba=()=>{if(!ni)if(typeof OffscreenCanvas<"u")ni=new OffscreenCanvas(5,5),mo=ni.getContext("2d",{willReadFrequently:!0,desynchronized:!0});else{let n=document.createElement("canvas");n.width=5,n.height=5,ni=n,mo=n.getContext("2d",{willReadFrequently:!0,desynchronized:!0})}return mo},ja=n=>{if(!n)return!0;let t=n.trim().toLowerCase();return t.startsWith("var(")||["transparent","currentcolor","inherit","initial","revert","unset","revert-layer"].includes(t)?!0:["linear-gradient","radial-gradient","conic-gradient","repeating-linear-gradient","repeating-radial-gradient","repeating-conic-gradient"].some(e=>t.includes(e))},ri=(n,t)=>{console.warn(`[@readium/helpers] Could not parse color: "${n}". ${t} Falling back to ${JSON.stringify(de)} to compute contrast. Please use a CSS color value that can be computed to RGB(A).`)},Rt=(n,t=null)=>{let e=t?`${n}|${t}`:n,i=ce.get(e);if(i!==void 0)return i??de;if(ja(n))return ri(n,"Unsupported color format or special value."),ce.set(e,null),de;let o=Ba();if(!o)return ri(n,"Could not get canvas context."),ce.set(e,null),de;try{Te===0&&o.clearRect(0,0,5,5);let r=Te%5,s=Math.floor(Te/5);o.clearRect(r,s,1,1),t&&(o.fillStyle=t,o.fillRect(r,s,1,1)),o.fillStyle=n,o.fillRect(r,s,1,1);let a=o.getImageData(r,s,1,1);Te=(Te+1)%25;let[h,l,c,d]=a.data;if(d===0)return ri(n,"Fully transparent color."),ce.set(e,null),de;let m={r:h,g:l,b:c,a:d/255};return ce.set(e,m),m}catch(r){return ri(n,`Error: ${r instanceof Error?r.message:String(r)}`),ce.set(e,null),de}},uo=n=>{let t=n/255;return t<=.03928?t/12.92:Math.pow((t+.055)/1.055,2.4)},si=n=>{let t=uo(n.r),e=uo(n.g),i=uo(n.b);return .2126*t+.7152*e+.0722*i},ze=(n,t)=>{let e=typeof n=="string"?Rt(n):n,i=typeof t=="string"?Rt(t):t,o=si(e),r=si(i),s=Math.max(o,r),a=Math.min(o,r);return(s+.05)/(a+.05)},ai=(n,t=null)=>{let e=Rt(n,t),i=ze(e,{r:255,g:255,b:255,a:1}),o=ze(e,{r:0,g:0,b:0,a:1});return i>o};var li=(n,t=null)=>ai(n,t)?"white":"black",Ga=n=>{let t=n.a!==void 0?n.a:1;return`rgba(${Math.round(n.r)}, ${Math.round(n.g)}, ${Math.round(n.b)}, ${t})`},Va=(n,t)=>({r:Math.min(255,n.r+(255-n.r)*t),g:Math.min(255,n.g+(255-n.g)*t),b:Math.min(255,n.b+(255-n.b)*t),a:n.a??1}),$a=(n,t)=>({r:Math.max(0,n.r*(1-t)),g:Math.max(0,n.g*(1-t)),b:Math.max(0,n.b*(1-t)),a:n.a??1}),Ct=(n,t=null,e=3)=>{let i=Rt(n),o=t?Rt(t):{r:255,g:255,b:255,a:1},r=ze(i,o);if(r>=e)return n;let s=si(o)<.5,a={...i,a:i.a??1},h=20,l=.1;for(let c=0;c<h&&(s?a=Va(a,l):a=$a(a,l),r=ze(a,o),!(r>=e));c++);return Ga(a)};function Et(n){return n.replace(/(?:%[0-9A-Fa-f]{2})+/g,t=>{try{return decodeURIComponent(t)}catch{return t}})}var Ln=()=>typeof navigator>"u"?"":navigator.userAgent||"",Nn=()=>typeof navigator>"u"?void 0:navigator.userAgentData||void 0,hi=class{constructor(){let t=Nn(),e=Ln(),i=r=>(typeof r=="string"||typeof r=="number")&&r?String(r).replace(/_/g,".").split(".").map(s=>parseInt(s)||0):[],o=(r="")=>{if(!r)return[];let s=new RegExp("^.*"+r+"[ :\\/]?(\\d+([\\._]\\d+)*).*$");return s.test(e)?i(e.replace(s,"$1")):[]};this.OS=(r=>(/(macOS|Mac OS X)/.test(e)?(/\(iP(hone|od touch);/.test(e)&&(r.iOS=o("CPU (?:iPhone )?OS ")),/\(iPad;/.test(e)?r.iOS=r.iPadOS=o("CPU (?:iPhone )?OS "):/(macOS|Mac OS X) \d/.test(e)&&(document.ontouchend!==void 0?r.iOS=r.iPadOS=o():r.macOS=o("(?:macOS|Mac OS X) "))):/Windows( NT)? \d/.test(e)?r.Windows=(s=>s[0]!==6||!s[1]?s:s[1]===1?[7]:s[1]===2?[8]:[8,1])(o("Windows(?: NT)?")):/Android \d/.test(e)?r.Android=o("Android"):/CrOS/.test(e)?r.ChromeOS=o():/X11;/.test(e)&&(r.Linux=o()),r))({}),t&&t.getHighEntropyValues(["architecture","model","platform","platformVersion","uaFullVersion"]).then(r=>(s=>{let a=r.platform,h=r.platformVersion;if(!(!a||!h)){if(/^i(OS|P(hone|od touch))$/.test(a))s.iOS=i(h);else if(/^iPad(OS)?$/.test(a))s.iOS=s.iPadOS=i(h);else if(/^(macOS|(Mac )?OS X|Mac(Intel)?)$/.test(a))document.ontouchend!==void 0?s.iOS=s.iPadOS=i():s.macOS=i(h);else if(/^(Microsoft )?Windows$/.test(a))s.Windows=i(h);else if(/^(Google )?Android$/.test(a))s.Android=i(h);else if(/^((Google )?Chrome OS|CrOS)$/.test(a))s.ChromeOS=i(h);else if(/^(Linux|Ubuntu|X11)$/.test(a))s.Linux=i(h);else return;Object.keys(this.OS).forEach(l=>delete this.OS[l]),Object.assign(this.OS,s)}})({})),this.UA=(r=>{let s=!1;if(t&&Array.isArray(t.brands)){let a=t.brands.reduce((h,l)=>(h[l.brand]=[l.version*1],h),{});a["Google Chrome"]?(s=!0,r.Blink=r.Chromium=a.Chromium||[],r.Chrome=a["Google Chrome"]):a["Microsoft Edge"]?(s=!0,r.Blink=r.Chromium=a.Chromium||[],r.Edge=a["Microsoft Edge"]):a.Opera&&(s=!0,r.Blink=r.Chromium=a.Chromium||[],r.Opera=a.Opera)}return s||(/ Gecko\/\d/.test(e)?(r.Gecko=o("rv"),/ Waterfox\/\d/.test(e)?r.Waterfox=o("Waterfox"):/ Firefox\/\d/.test(e)&&(r.Firefox=o("Firefox"))):/ Edge\/\d/.test(e)?(r.EdgeHTML=o("Edge"),r.Edge=r.EdgeHTML):/ Chrom(ium|e)\/\d/.test(e)?(r.Blink=r.Chromium=(a=>a[0]?a:o("Chrome"))(o("Chromium")),/ EdgA?\/\d/.test(e)?r.Edge=(a=>a[0]?a:o("Edg"))(o("EdgA")):/ OPR\/\d/.test(e)?r.Opera=o("OPR"):/ Vivaldi\/\d/.test(e)?r.Vivaldi=o("Vivaldi"):/ Silk\/\d/.test(e)?r.Silk=o("Silk"):/ UCBrowser\/\d/.test(e)?r.UCBrowser=o("UCBrowser"):/ Phoebe\/\d/.test(e)?r.Phoebe=o("Phoebe"):r.Chrome=(a=>a[0]?a:r.Chromium)(o("Chrome"))):/ AppleWebKit\/\d/.test(e)?(r.WebKit=o("AppleWebKit"),/ CriOS \d/.test(e)?r.Chrome=o("CriOS"):/ FxiOS \d/.test(e)?r.Firefox=o("FxiOS"):/ EdgiOS\/\d/.test(e)?r.Edge=o("EdgiOS"):/ Version\/\d/.test(e)&&(r.Safari=o("Version"))):/ Trident\/\d/.test(e)&&(r.Trident=o("Trident"),r.InternetExplorer=(a=>a[0]?a:o("MSIE"))(o("rv")))),/[\[; ]FB(AN|_IAB)\//.test(e)&&(r.Facebook=o("FBAV")),/ Line\/\d/.test(e)&&(r.LINE=o("Line")),r})({}),this.Env={get:()=>[this.OS,this.UA].reduce((r,s)=>{for(let a in s)s[a]&&r.push(a);return r},[])}}},po=class extends hi{get iOSRequest(){let t=Nn(),e=Ln();if(this.OS.iOS&&!this.OS.iPadOS)return"mobile";if(this.OS.iPadOS)return/\(iPad;/.test(e)||t&&/^iPad(OS)?$/.test(t.platform)?"mobile":"desktop"}},j=new hi,mt=new po;var Mn=":~:text=";function go(n){if(!n)return;let t=n.indexOf(Mn);if(t===-1)return;let e=n.slice(t+Mn.length).split("&")[0];if(e)try{let i=e.split(","),o={textStart:""};return i.length>1&&i[0].endsWith("-")&&(o.prefix=decodeURIComponent(i[0].slice(0,-1)),i=i.slice(1)),i.length>1&&i[i.length-1].startsWith("-")&&(o.suffix=decodeURIComponent(i[i.length-1].slice(1)),i=i.slice(0,-1)),i.length===0||i[0]===""?void 0:(o.textStart=decodeURIComponent(i[0]),i.length>1&&(o.textEnd=decodeURIComponent(i[1])),o)}catch{return}}var Xa=["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","BR","DETAILS","DIALOG","DD","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","TABLE","UL","TR","TH","TD","COLGROUP","COL","CAPTION","THEAD","TBODY","TFOOT"],ci=/[\t-\r -#%-\*,-\/:;\?@\[-\]_\{\}\x85\xA0\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u0AF0\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166D\u166E\u1680\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2000-\u200A\u2010-\u2029\u202F-\u2043\u2045-\u2051\u2053-\u205F\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E44\u3000-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC9\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDF3C-\uDF3E]|\uD807[\uDC41-\uDC45\uDC70\uDC71]|\uD809[\uDC70-\uDC74]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/u;var fo=(n,t,e)=>{let i=[],o=t.createRange();for(o.selectNodeContents(e??t);!o.collapsed&&i.length<2;){let r;if(n.prefix){let s=Oe(n.prefix,o);if(s==null)break;di(o,s.startContainer,s.startOffset);let a=t.createRange();if(a.setStart(s.endContainer,s.endOffset),a.setEnd(o.endContainer,o.endOffset),In(a),a.collapsed||(r=Oe(n.textStart,a),r==null))break;if(r.compareBoundaryPoints(Range.START_TO_START,a)!==0)continue}else{if(r=Oe(n.textStart,o),r==null)break;di(o,r.startContainer,r.startOffset)}if(n.textEnd){let s=t.createRange();s.setStart(r.endContainer,r.endOffset),s.setEnd(o.endContainer,o.endOffset);let a=!1;for(;!s.collapsed&&i.length<2;){let h=Oe(n.textEnd,s);if(h==null)break;if(di(s,h.startContainer,h.startOffset),r.setEnd(h.endContainer,h.endOffset),n.suffix){let l=An(n.suffix,r,o,t);if(l===Pt.NO_SUFFIX_MATCH)break;if(l===Pt.SUFFIX_MATCH){a=!0,i.push(r.cloneRange());continue}else if(l===Pt.MISPLACED_SUFFIX)continue}else a=!0,i.push(r.cloneRange())}if(!a)break}else if(n.suffix){let s=An(n.suffix,r,o,t);if(s===Pt.NO_SUFFIX_MATCH)break;if(s===Pt.SUFFIX_MATCH){i.push(r.cloneRange()),di(o,o.startContainer,o.startOffset);continue}else if(s===Pt.MISPLACED_SUFFIX)continue}else i.push(r.cloneRange())}return i},Pt={NO_SUFFIX_MATCH:0,SUFFIX_MATCH:1,MISPLACED_SUFFIX:2},An=(n,t,e,i)=>{let o=i.createRange();o.setStart(t.endContainer,t.endOffset),o.setEnd(e.endContainer,e.endOffset),In(o);let r=Oe(n,o);return r==null?Pt.NO_SUFFIX_MATCH:r.compareBoundaryPoints(Range.START_TO_START,o)!==0?Pt.MISPLACED_SUFFIX:Pt.SUFFIX_MATCH},di=(n,t,e)=>{try{n.setStart(t,e+1)}catch{n.setStartAfter(t)}},In=n=>{let t=Ya(n),e=t.nextNode();for(;!n.collapsed&&e!=null;){if(e!==n.startContainer&&n.setStart(e,0),e.textContent.length>n.startOffset&&!e.textContent[n.startOffset].match(/\s/))return;try{n.setStart(e,n.startOffset+1)}catch{e=t.nextNode(),e==null?n.collapse():n.setStart(e,0)}}},Ya=n=>(n.commonAncestorContainer.ownerDocument??n.commonAncestorContainer).createTreeWalker(n.commonAncestorContainer,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:t=>Ja(t,n)}),Ka=n=>{if(n.hidden==="until-found")return!0;let t=n.attributes;return!!(t&&t.hidden&&t.hidden.value==="until-found")},Un=n=>{let t=n;for(;t!=null&&t.nodeType!==Node.ELEMENT_NODE;)t=t.parentNode;let e=t,i=e?.ownerDocument?.defaultView;if(e!=null&&i!=null){if(Ka(e))return!0;let o=i.getComputedStyle(e);if(o.visibility==="hidden"||o.display==="none"||parseInt(o.height,10)===0&&o.overflowY!="visible"||parseInt(o.width,10)===0&&o.overflowX!="visible"||parseInt(o.opacity,10)===0)return!1}return!0},qa=(n,t)=>t!=null&&!t.intersectsNode(n)?NodeFilter.FILTER_REJECT:Un(n)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT,Ja=(n,t)=>t!=null&&!t.intersectsNode(n)||!Un(n)?NodeFilter.FILTER_REJECT:n.nodeType===Node.TEXT_NODE?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP,Za=(n,t)=>{let e=[],i=[],o=Array.from(tl(n,r=>qa(r,t)));for(let r of o)r.nodeType===Node.TEXT_NODE?i.push(r):r.nodeType===Node.ELEMENT_NODE&&Xa.includes(r.tagName.toUpperCase())&&i.length>0&&(e.push(i),i=[]);return i.length>0&&e.push(i),e},Qa=(n,t,e)=>{let i="";return n.length===1?i=n[0].textContent.substring(t,e):i=n[0].textContent.substring(t)+n.slice(1,-1).reduce((o,r)=>o+r.textContent,"")+n.slice(-1)[0].textContent.substring(0,e),i.replace(/[\t\n\r ]+/g," ")};function*tl(n,t){let e=(n.ownerDocument??n).createTreeWalker(n,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:t}),i=new Set;for(;nl(e,i)!==null;)yield e.currentNode}var Oe=(n,t)=>{let e=Za(t.commonAncestorContainer,t),i=ol(t.commonAncestorContainer.ownerDocument??void 0);for(let o of e){let r=el(n,t,o,i);if(r!==void 0)return r}},el=(n,t,e,i)=>{if(!n||!t||!(e||[]).length)return;let o=e[0]===t.startContainer?t.startOffset:0,r=Vt(Qa(e,o,void 0)),s=Vt(n),a=0,h,l;for(;a<r.length;){let c=r.indexOf(s,a);if(c===-1)return;if(il(r,c,s.length,i)){let d=Vt(e[0].data.slice(0,o)).length;h=Dn(d+c,e,!1),l=Dn(d+c+s.length,e,!0)}if(h!=null&&l!=null){let d=new Range;if(d.setStart(h.node,h.offset),d.setEnd(l.node,l.offset),t.compareBoundaryPoints(Range.START_TO_START,d)<=0&&t.compareBoundaryPoints(Range.END_TO_END,d)>=0)return d}a=c+1}},Dn=(n,t,e)=>{let i=0,o;for(let r=0;r<t.length;r++){let s=t[r];o||(o=Vt(s.data));let a=i+o.length;if(e&&(a+=1),a>n){let h=n-i,l=Math.min(n-i,s.data.length),c=e?o.substring(0,h):o.substring(h),d=Vt(e?s.data.substring(0,l):s.data.substring(l)),m=(e?-1:1)*(c.length>d.length?-1:1);for(;l>=0&&l<=s.data.length;){if(d.length===c.length)return{node:s,offset:l};l+=m,d=Vt(e?s.data.substring(0,l):s.data.substring(l))}}if(i+=o.length,r+1<t.length){let h=Vt(t[r+1].data);o.slice(-1)===" "&&h.slice(0,1)===" "&&(i-=1),o=h}}},il=(n,t,e,i)=>{if(t<0||t>=n.length||e<=0||t+e>n.length)return!1;if(i){let o=i.segment(n),r=o.containing(t);if(!r||r.isWordLike&&r.index!=t)return!1;let s=t+e,a=o.containing(s);if(a&&a.isWordLike&&a.index!=s)return!1}else if(n[t].match(ci)&&(++t,--e,!e)||n[t+e-1].match(ci)&&(--e,!e)||t!==0&&!n[t-1].match(ci)||t+e!==n.length&&!n[t+e].match(ci))return!1;return!0},Vt=n=>(n||"").normalize("NFKD").replace(/\s+/g," ").replace(/[\u0300-\u036f]/g,"").toLowerCase(),ol=n=>{if(Intl.Segmenter){let t=n?.documentElement?.lang||n?.defaultView?.navigator?.language||void 0;return new Intl.Segmenter(t,{granularity:"word"})}},nl=(n,t)=>{if(!t.has(n.currentNode)){let o=n.firstChild();if(o!==null)return o}let e=n.nextSibling();if(e!==null)return e;let i=n.parentNode();return i!==null&&t.add(i),i};function yt(n){return n.otherLocations?.get("cssSelector")}function So(n){return oi.deserialize(n.otherLocations?.get("domRange"))}function yo(n){return n.fragments?.map(t=>go(t)).find(t=>t)}function _o(n){return new Map(n.fragments?.map(t=>t.startsWith("#")?t.slice(1):t).join("&").split("&").filter(t=>!t.startsWith("#")).map(t=>t.split("=")).filter(t=>t.length===2).map(t=>[t[0].trim().toLowerCase(),t[1].trim()]))}function Le(n){if(!n.fragments?.length)return;let t=n.fragments.find(i=>i.length&&!i.includes("="));if(!t){let i=_o(n);i.has("id")?t=i.get("id"):i.has("name")&&(t=i.get("name"))}let e=t?.startsWith("#")?t.slice(1):t;return e!==void 0?Et(e):void 0}function bo(n){let t=_o(n).get("t");if(t)return Gt(t)}var $=class n{constructor(t){let e,i,o=t.mediaType.replace(/\s/g,"").split(";"),r=o[0].split("/");if(r.length===2){if(e=r[0].toLowerCase().trim(),i=r[1].toLowerCase().trim(),e.length===0||i.length===0)throw new Error("Invalid media type")}else throw new Error("Invalid media type");let s={};for(let m=1;m<o.length;m++){let p=o[m].split("=");if(p.length===2){let u=p[0].toLocaleLowerCase(),f=u==="charset"?p[1].toUpperCase():p[1];s[u]=f}}let a={},h=Object.keys(s);h.sort((m,p)=>m.localeCompare(p)),h.forEach(m=>a[m]=s[m]);let l="";for(let m in a){let p=a[m];l+=`;${m}=${p}`}let c=`${e}/${i}${l}`,d=a.encoding;this.string=c,this.type=e,this.subtype=i,this.parameters=a,this.encoding=d,this.name=t.name,this.fileExtension=t.fileExtension}static parse(t){return new n(t)}get structuredSyntaxSuffix(){let t=this.subtype.split("+");return t.length>1?`+${t[t.length-1]}`:void 0}get essence(){return`${this.type}/${this.subtype}`}get charset(){return this.parameters.charset}contains(t){let e=typeof t=="string"?n.parse({mediaType:t}):t;if(!((this.type==="*"||this.type===e.type)&&(this.subtype==="*"||this.subtype===e.subtype)))return!1;let i=new Set(Object.entries(this.parameters).map(([r,s])=>`${r}=${s}`)),o=new Set(Object.entries(e.parameters).map(([r,s])=>`${r}=${s}`));for(let r of Array.from(i.values()))if(!o.has(r))return!1;return!0}matches(t){let e=typeof t=="string"?n.parse({mediaType:t}):t;return this.contains(e)||e.contains(this)}matchesAny(...t){for(let e of t)if(this.matches(e))return!0;return!1}equals(t){return this.string===t.string}get isZIP(){return this.matchesAny(n.ZIP,n.LCP_PROTECTED_AUDIOBOOK,n.LCP_PROTECTED_PDF)||this.structuredSyntaxSuffix==="+zip"}get isJSON(){return this.matchesAny(n.JSON)||this.structuredSyntaxSuffix==="+json"}get isOPDS(){return this.matchesAny(n.OPDS1,n.OPDS1_ENTRY,n.OPDS2,n.OPDS2_PUBLICATION,n.OPDS_AUTHENTICATION)||this.structuredSyntaxSuffix==="+json"}get isHTML(){return this.matchesAny(n.HTML,n.XHTML)}get isBitmap(){return this.matchesAny(n.AVIF,n.BMP,n.GIF,n.JPEG,n.PNG,n.TIFF,n.WEBP)}get isAudio(){return this.type==="audio"}get isVideo(){return this.type==="video"}get isRWPM(){return this.matchesAny(n.READIUM_AUDIOBOOK_MANIFEST,n.DIVINA_MANIFEST,n.READIUM_WEBPUB_MANIFEST)}get isPublication(){return this.matchesAny(n.READIUM_AUDIOBOOK,n.READIUM_AUDIOBOOK_MANIFEST,n.CBZ,n.DIVINA,n.DIVINA_MANIFEST,n.EPUB,n.LCP_PROTECTED_AUDIOBOOK,n.LCP_PROTECTED_PDF,n.LPF,n.PDF,n.W3C_WPUB_MANIFEST,n.READIUM_WEBPUB,n.READIUM_WEBPUB_MANIFEST,n.ZAB)}static get AAC(){return n.parse({mediaType:"audio/aac",fileExtension:"aac"})}static get ACSM(){return n.parse({mediaType:"application/vnd.adobe.adept+xml",name:"Adobe Content Server Message",fileExtension:"acsm"})}static get AIFF(){return n.parse({mediaType:"audio/aiff",fileExtension:"aiff"})}static get AVI(){return n.parse({mediaType:"video/x-msvideo",fileExtension:"avi"})}static get AVIF(){return n.parse({mediaType:"image/avif",fileExtension:"avif"})}static get BINARY(){return n.parse({mediaType:"application/octet-stream"})}static get BMP(){return n.parse({mediaType:"image/bmp",fileExtension:"bmp"})}static get CBZ(){return n.parse({mediaType:"application/vnd.comicbook+zip",name:"Comic Book Archive",fileExtension:"cbz"})}static get CSS(){return n.parse({mediaType:"text/css",fileExtension:"css"})}static get DIVINA(){return n.parse({mediaType:"application/divina+zip",name:"Digital Visual Narratives",fileExtension:"divina"})}static get DIVINA_MANIFEST(){return n.parse({mediaType:"application/divina+json",name:"Digital Visual Narratives",fileExtension:"json"})}static get EPUB(){return n.parse({mediaType:"application/epub+zip",name:"EPUB",fileExtension:"epub"})}static get GIF(){return n.parse({mediaType:"image/gif",fileExtension:"gif"})}static get GZ(){return n.parse({mediaType:"application/gzip",fileExtension:"gz"})}static get HTML(){return n.parse({mediaType:"text/html",fileExtension:"html"})}static get JAVASCRIPT(){return n.parse({mediaType:"text/javascript",fileExtension:"js"})}static get JPEG(){return n.parse({mediaType:"image/jpeg",fileExtension:"jpeg"})}static get JSON(){return n.parse({mediaType:"application/json"})}static get LCP_LICENSE_DOCUMENT(){return n.parse({mediaType:"application/vnd.readium.lcp.license.v1.0+json",name:"LCP License",fileExtension:"lcpl"})}static get LCP_PROTECTED_AUDIOBOOK(){return n.parse({mediaType:"application/audiobook+lcp",name:"LCP Protected Audiobook",fileExtension:"lcpa"})}static get LCP_PROTECTED_PDF(){return n.parse({mediaType:"application/pdf+lcp",name:"LCP Protected PDF",fileExtension:"lcpdf"})}static get LCP_STATUS_DOCUMENT(){return n.parse({mediaType:"application/vnd.readium.license.status.v1.0+json"})}static get LPF(){return n.parse({mediaType:"application/lpf+zip",fileExtension:"lpf"})}static get MP3(){return n.parse({mediaType:"audio/mpeg",fileExtension:"mp3"})}static get MPEG(){return n.parse({mediaType:"video/mpeg",fileExtension:"mpeg"})}static get NCX(){return n.parse({mediaType:"application/x-dtbncx+xml",fileExtension:"ncx"})}static get OGG(){return n.parse({mediaType:"audio/ogg",fileExtension:"oga"})}static get OGV(){return n.parse({mediaType:"video/ogg",fileExtension:"ogv"})}static get OPDS1(){return n.parse({mediaType:"application/atom+xml;profile=opds-catalog"})}static get OPDS1_ENTRY(){return n.parse({mediaType:"application/atom+xml;type=entry;profile=opds-catalog"})}static get OPDS2(){return n.parse({mediaType:"application/opds+json"})}static get OPDS2_PUBLICATION(){return n.parse({mediaType:"application/opds-publication+json"})}static get OPDS_AUTHENTICATION(){return n.parse({mediaType:"application/opds-authentication+json"})}static get OPUS(){return n.parse({mediaType:"audio/opus",fileExtension:"opus"})}static get OTF(){return n.parse({mediaType:"font/otf",fileExtension:"otf"})}static get PDF(){return n.parse({mediaType:"application/pdf",name:"PDF",fileExtension:"pdf"})}static get PNG(){return n.parse({mediaType:"image/png",fileExtension:"png"})}static get READIUM_AUDIOBOOK(){return n.parse({mediaType:"application/audiobook+zip",name:"Readium Audiobook",fileExtension:"audiobook"})}static get READIUM_AUDIOBOOK_MANIFEST(){return n.parse({mediaType:"application/audiobook+json",name:"Readium Audiobook",fileExtension:"json"})}static get READIUM_CONTENT_DOCUMENT(){return n.parse({mediaType:"application/vnd.readium.content+json",name:"Readium Content Document",fileExtension:"json"})}static get READIUM_GUIDED_NAVIGATION_DOCUMENT(){return n.parse({mediaType:"application/guided-navigation+json",name:"Readium Guided Navigation Document",fileExtension:"json"})}static get READIUM_POSITION_LIST(){return n.parse({mediaType:"application/vnd.readium.position-list+json",name:"Readium Position List",fileExtension:"json"})}static get READIUM_WEBPUB(){return n.parse({mediaType:"application/webpub+zip",name:"Readium Web Publication",fileExtension:"webpub"})}static get READIUM_WEBPUB_MANIFEST(){return n.parse({mediaType:"application/webpub+json",name:"Readium Web Publication",fileExtension:"json"})}static get SMIL(){return n.parse({mediaType:"application/smil+xml",fileExtension:"smil"})}static get SVG(){return n.parse({mediaType:"image/svg+xml",fileExtension:"svg"})}static get TEXT(){return n.parse({mediaType:"text/plain",fileExtension:"txt"})}static get TIFF(){return n.parse({mediaType:"image/tiff",fileExtension:"tiff"})}static get TTF(){return n.parse({mediaType:"font/ttf",fileExtension:"ttf"})}static get W3C_WPUB_MANIFEST(){return n.parse({mediaType:"application/x.readium.w3c.wpub+json",name:"Web Publication",fileExtension:"json"})}static get WAV(){return n.parse({mediaType:"audio/wav",fileExtension:"wav"})}static get WEBM_AUDIO(){return n.parse({mediaType:"audio/webm",fileExtension:"webm"})}static get WEBM_VIDEO(){return n.parse({mediaType:"video/webm",fileExtension:"webm"})}static get WEBP(){return n.parse({mediaType:"image/webp",fileExtension:"webp"})}static get WOFF(){return n.parse({mediaType:"font/woff",fileExtension:"woff"})}static get WOFF2(){return n.parse({mediaType:"font/woff2",fileExtension:"woff2"})}static get XHTML(){return n.parse({mediaType:"application/xhtml+xml",fileExtension:"xhtml"})}static get XML(){return n.parse({mediaType:"application/xml",fileExtension:"xml"})}static get ZAB(){return n.parse({mediaType:"application/x.readium.zab+zip",name:"Zipped Audio Book",fileExtension:"zab"})}static get ZIP(){return n.parse({mediaType:"application/zip",fileExtension:"zip"})}};var X=(n=>(n.left="left",n.right="right",n.center="center",n))(X||{}),me=class n{constructor(t){this.otherProperties=t}get page(){return this.otherProperties.page}static deserialize(t){if(t)return new n(t)}serialize(){return this.otherProperties}add(t){let e=Object.assign({},this.otherProperties);for(let i in t)e[i]=t[i];return new n(e)}};var $t=class{constructor(t){this.uri=t,this.parameters=this.getParameters(t)}getParameters(t){let e=/\{\??([^}]+)\}/g,i=t.match(e);return i?new Set(i.join(",").replace(e,"$1").split(",").map(o=>o.trim())):new Set}expand(t){let e=o=>o.split(",").map(r=>{let s=t[r];return s?encodeURIComponent(s):""}).join(","),i=o=>"?"+o.split(",").map(r=>{let s=r.split("=")[0],a=t[s];return a?`${s}=${encodeURIComponent(a)}`:""}).join("&");return this.uri.replace(/\{(\??)([^}]+)\}/g,(...o)=>o[1]?i(o[2]):e(o[2]))}};var J=class n{constructor(t){this.fragments=t.fragments?t.fragments:new Array,this.progression=t.progression,this.totalProgression=t.totalProgression,this.position=t.position,this.otherLocations=t.otherLocations}static deserialize(t){if(!t)return;let e=Wt(t.progression),i=Wt(t.totalProgression),o=Wt(t.position),r=new Map,s=new Set(["fragment","fragments","progression","totalProgression","position","otherLocations"]);return Object.entries(t).forEach(([a,h])=>{s.has(a)||r.set(a,h)}),t.otherLocations?.forEach?.((a,h)=>r.set(h,a)),new n({fragments:B(t.fragments||t.fragment),progression:e!==void 0&&e>=0&&e<=1?e:void 0,totalProgression:i!==void 0&&i>=0&&i<=1?i:void 0,position:o!==void 0&&o>0?o:void 0,otherLocations:r.size===0?void 0:r})}serialize(){let t={};return this.fragments&&(t.fragments=this.fragments),this.progression!==void 0&&(t.progression=this.progression),this.totalProgression!==void 0&&(t.totalProgression=this.totalProgression),this.position!==void 0&&(t.position=this.position),this.otherLocations&&this.otherLocations.forEach((e,i)=>t[i]=e),t}},ut=class n{constructor(t){this.after=t.after,this.before=t.before,this.highlight=t.highlight}static deserialize(t){if(t)return new n({after:t.after,before:t.before,highlight:t.highlight})}serialize(){let t={};return this.after!==void 0&&(t.after=this.after),this.before!==void 0&&(t.before=this.before),this.highlight!==void 0&&(t.highlight=this.highlight),t}},I=class n{constructor(t){let e=t.href.indexOf("#"),i=e>=0?t.href.slice(e+1):void 0;this.href=e>=0?t.href.slice(0,e):t.href,this.type=t.type,this.title=t.title;let o=t.locations?.fragments,r=i&&(!o||o.length===0);this.locations=t.locations?r?new J({...t.locations,fragments:[i]}):t.locations:i?new J({fragments:[i]}):new J({}),this.text=t.text}static deserialize(t){if(t&&t.href&&t.type)return new n({href:t.href,type:t.type,title:t.title,locations:J.deserialize(t.locations),text:ut.deserialize(t.text)})}serialize(){let t={href:this.href,type:this.type};return this.title!==void 0&&(t.title=this.title),this.locations&&(t.locations=this.locations.serialize()),this.text&&(t.text=this.text.serialize()),t}copyWithLocations(t){return new n({href:this.href,type:this.type,title:this.title,text:this.text,locations:new J({...this.locations,...t})})}};var it=class n{constructor(t){this.href=t.href,this.templated=t.templated,this.type=t.type,this.title=t.title,this.rels=t.rels,this.properties=t.properties,this.height=t.height,this.width=t.width,this.size=t.size,this.duration=t.duration,this.bitrate=t.bitrate,this.languages=t.languages,this.alternates=t.alternates,this.children=t.children}static deserialize(t){if(!(!t||typeof t.href!="string"))return new n({href:t.href,templated:t.templated,type:t.type,title:t.title,rels:t.rel?Array.isArray(t.rel)?new Set(t.rel):new Set([t.rel]):void 0,properties:me.deserialize(t.properties),height:dt(t.height),width:dt(t.width),size:dt(t.size),duration:dt(t.duration),bitrate:dt(t.bitrate),languages:B(t.language),alternates:G.deserialize(t.alternate),children:G.deserialize(t.children)})}serialize(){let t={href:this.href};return this.templated!==void 0&&(t.templated=this.templated),this.type!==void 0&&(t.type=this.type),this.title!==void 0&&(t.title=this.title),this.rels&&(t.rel=Bt(this.rels)),this.properties&&(t.properties=this.properties.serialize()),this.height!==void 0&&(t.height=this.height),this.width!==void 0&&(t.width=this.width),this.size!==void 0&&(t.size=this.size),this.duration!==void 0&&(t.duration=this.duration),this.bitrate!==void 0&&(t.bitrate=this.bitrate),this.languages&&(t.language=this.languages),this.alternates&&(t.alternate=this.alternates.serialize()),this.children&&(t.children=this.children.serialize()),t}get mediaType(){return this.type!==void 0?$.parse({mediaType:this.type}):$.BINARY}toURL(t){let e=this.href.replace(/^(\/)/,"");if(e.length===0)return;let i=t||"/";return i.startsWith("/")&&(i="file://"+i),new URL(e,i).href.replace(/^(file:\/\/)/,"")}get templateParameters(){return this.templated?new $t(this.href).parameters:new Set}expandTemplate(t){return new n({href:new $t(this.href).expand(t),templated:!1})}addProperties(t){let e=n.deserialize(this.serialize());return e.properties=e.properties?e.properties?.add(t):new me(t),e}get locator(){return new I({href:this.href,type:this.type??"",title:this.title})}},G=class n{constructor(t){this.items=t}static deserialize(t){if(t&&Array.isArray(t))return new n(t.map(e=>it.deserialize(e)).filter(e=>e!==void 0))}serialize(){return this.items.map(t=>t.serialize())}findWithRel(t){let e=i=>i.rels&&i.rels.has(t);return this.items.find(e)}filterByRel(t){let e=i=>i.rels&&i.rels.has(t);return this.items.filter(e)}findWithHref(t){let e=i=>i.href===t;return this.items.find(e)}findIndexWithHref(t){let e=i=>i.href===t;return this.items.findIndex(e)}findWithMediaType(t){let e=i=>i.mediaType.matches(t);return this.items.find(e)}filterByMediaType(t){let e=i=>i.mediaType.matches(t);return this.items.filter(e)}filterByMediaTypes(t){let e=i=>{for(let o of t)if(i.mediaType.matches(o))return!0;return!1};return this.items.filter(e)}everyIsAudio(){let t=e=>e.mediaType.isAudio;return this.items.length>0&&this.items.every(t)}everyIsBitmap(){let t=e=>e.mediaType.isBitmap;return this.items.length>0&&this.items.every(t)}everyIsHTML(){let t=e=>e.mediaType.isHTML;return this.items.length>0&&this.items.every(t)}everyIsVideo(){let t=e=>e.mediaType.isVideo;return this.items.length>0&&this.items.every(t)}everyMatchesMediaType(t){return Array.isArray(t)?this.items.length>0&&this.items.every(e=>{for(let i of t)return e.mediaType.matches(i);return!1}):this.items.length>0&&this.items.every(e=>e.mediaType.matches(t))}filterLinksHasType(){return this.items.filter(t=>t.type)}};var rt=(n=>(n.EPUB="https://readium.org/webpub-manifest/profiles/epub",n.AUDIOBOOK="https://readium.org/webpub-manifest/profiles/audiobook",n.DIVINA="https://readium.org/webpub-manifest/profiles/divina",n.PDF="https://readium.org/webpub-manifest/profiles/pdf",n))(rt||{});var ue=class n{constructor(t,e,i=[],o=[],r=void 0){this._trimmedLinkMap=new Map,this._allItems=t,this.linkMap=e,this._conformsTo=i,this.tocLinks=o,this._tocDepth=r}static build(t,e={}){let i=t.toc?.items??[],o=t.readingOrder.items,{depth:r}=e,s=t.metadata?.conformsTo??[],a=new Map,h=[];for(let l=0;l<o.length;l++){let c=o[l],d=n.bareHref(c.href),m=c.title??n.findTitleInToc(i,d,r),p=n.collectChildrenFromToc(i,d,r,1,a),u={title:m,references:[c.href],children:p.length>0?p:void 0};a.set(u,c),h.push(u)}return new n(h,a,s,i,r)}augment(t){for(let e of this.flatAll){let i=this.linkFor(e);if(!i)continue;let o=t(e,i);o.position!==void 0&&(e.position=o.position),o.scroll!==void 0&&(e.scroll=o.scroll),o.role!==void 0&&(e.role=o.role)}}get depth(){return this._depth}set depth(t){this._depth!==t&&(this._depth=t,this._tocDepth=t,this._items=void 0,this._flat=void 0,this._toc=void 0)}get items(){return this._items||(this._depth!==void 0?(this._trimmedLinkMap=new Map,this._items=n.trimToDepth(this._allItems,this._depth,this.linkMap,this._trimmedLinkMap)):this._items=this._allItems),this._items}locate(t){let e=t.href.split("#")[0],i=bo(t.locations),o=Le(t.locations),r=t.locations.progression;if(i!==void 0){let s=-1/0,a;for(let h of this.flat){if(!this.itemMatchesHref(h,e))continue;let l=this.itemStartTime(h,e);l!==void 0&&l<=i&&l>s&&(s=l,a=h)}if(a)return a}if(o){let s=this.flat.find(a=>this.itemMatchesHref(a,e)?a.references.some(h=>{let l=h.split("#")[1];return l!==void 0&&Et(l)===o}):!1);if(s)return s}if(r!==void 0){let s=-1/0,a;for(let l of this.flat){if(!this.itemMatchesHref(l,e))continue;let c=this.itemScrollPosition(l);c!==void 0&&c<=r&&c>s&&(s=c,a=l)}if(a)return a;let h=this.items.find(l=>this.itemMatchesHref(l,e));if(h?.children?.length&&!h.children.some(l=>l.scroll!==void 0)){let l=Math.min(Math.floor(r*h.children.length),h.children.length-1);return h.children[l]}}return this.flat.find(s=>this.itemMatchesHref(s,e))}navigableFrom(t){let e=this.flat.indexOf(t);return{previous:e>0?this.flat[e-1]:void 0,next:e>=0&&e<this.flat.length-1?this.flat[e+1]:void 0}}segmentsForHref(t){let e=t.split("#")[0],i=this.items.find(o=>this.itemMatchesHref(o,e));return i?i.children?.length?i.children:[i]:[]}ancestors(t){return this.ancestorPath(this.items,t)??[]}linkFor(t){return this.linkMap.get(t)??this._trimmedLinkMap.get(t)}get contextualizedToc(){return this._toc||(this._toc=this.tocLinks.length>0?this.buildTocEntries(this.tocLinks,this._tocDepth,1):this._allItems.map(t=>this.entryFor(this.linkFor(t),t))),this._toc}tocEntryFor(t){let e=this.linkFor(t);if(!e)return;let i=this.findTocEntryByLink(this.contextualizedToc,e);return i||this.nearestTocEntryForResource(e.href,t)||this.previousResolvedTocEntry(e)}get flat(){return this._flat||(this._flat=this.flattenItems(this.items)),this._flat}get flatAll(){return this.flattenItems(this._allItems)}static findTitleInToc(t,e,i){let{atStart:o,fragments:r}=n.collectTocCandidates(t,e,i,1);if(o.length>0)return o[0].title;if(r.length===1)return r[0].title}static collectChildrenFromToc(t,e,i,o,r){if(i!==void 0&&o>i)return[];let s=[];for(let a of t){let h=n.bareHref(a.href),l=a.href.startsWith("#");if((h===e||l&&h==="")&&a.title&&!n.isStartOfResource(a.href)){let c=h===""?e+a.href:a.href,d={title:a.title,references:[c]};r.set(d,a),s.push(d)}a.children?.items?.length&&s.push(...n.collectChildrenFromToc(a.children.items,e,i,o+1,r))}return s}static collectTocCandidates(t,e,i,o){if(i!==void 0&&o>i)return{atStart:[],fragments:[]};let r=[],s=[];for(let a of t){let h=n.bareHref(a.href),l=a.href.startsWith("#");if((h===e||l&&h==="")&&a.title&&(n.isStartOfResource(a.href)?r.push(a):s.push(a)),a.children?.items?.length){let c=n.collectTocCandidates(a.children.items,e,i,o+1);r.push(...c.atStart),s.push(...c.fragments)}}return{atStart:r,fragments:s}}static isStartOfResource(t){let e=t.split("#")[1];if(!e)return!0;let i=e.match(/(?:^|&)t=([^&]+)/);return i!==null&&zn(i[1])}get linkToItem(){if(!this._linkToItem){this._linkToItem=new Map;for(let[t,e]of this.linkMap)this._linkToItem.set(e,t)}return this._linkToItem}buildTocEntries(t,e,i){return e!==void 0&&i>e?[]:t.map(o=>{let r=this.linkToItem.get(o)??this.resourceStartItem(o.href),s=o.children?.items?.length?this.buildTocEntries(o.children.items,e,i+1):[];return{...this.entryFor(o,r),children:s.length>0?s:void 0}})}tocLinksFlat(t,e,i){if(e!==void 0&&i>e)return[];let o=[];for(let r of t)o.push(r),r.children?.items?.length&&o.push(...this.tocLinksFlat(r.children.items,e,i+1));return o}entryFor(t,e){let i=this._conformsTo.includes(rt.AUDIOBOOK);return{link:t,position:!i&&e?.position!==void 0?String(e.position):void 0,timestamp:i&&e?.position!==void 0?On(e.position):void 0}}resourceStartItem(t){let e=n.bareHref(t);return this._allItems.find(i=>this.itemMatchesHref(i,e))}findTocEntryByLink(t,e){for(let i of t){if(i.link===e)return i;if(i.children){let o=this.findTocEntryByLink(i.children,e);if(o)return o}}}nearestTocEntryForResource(t,e){let i=n.bareHref(t),o=this.tocLinksFlat(this.tocLinks,this._tocDepth,1).filter(c=>n.bareHref(c.href)===i).map(c=>({link:c,item:this.linkToItem.get(c)??this.resourceStartItem(c.href)}));if(o.length===0)return;let r=this._conformsTo.includes(rt.AUDIOBOOK),s=r?e.position??0:e.scroll??0,a,h=-1/0;for(let c of o){let d=r?c.item?.position??0:c.item?.scroll??0;d<=s&&d>h&&(h=d,a=c)}let l=a??o[0];return this.findTocEntryByLink(this.contextualizedToc,l.link)}previousResolvedTocEntry(t){let e=this._allItems.findIndex(i=>this.linkFor(i)===t);if(e!==-1)for(let i=e-1;i>=0;i--){let o=this.linkFor(this._allItems[i]);if(!o)continue;let r=n.bareHref(o.href),{atStart:s,fragments:a}=n.collectTocCandidates(this.tocLinks,r,this._tocDepth,1),h=s.filter(m=>n.bareHref(m.href)===r),l=a.filter(m=>n.bareHref(m.href)===r),c=h[0]??(l.length>0?l[l.length-1]:void 0);if(!c)continue;let d=this.findTocEntryByLink(this.contextualizedToc,c);if(d)return d}}static trimToDepth(t,e,i,o){return t.map(r=>{let s={...r,children:e>1&&r.children?.length?n.trimToDepth(r.children,e-1,i,o):void 0},a=i.get(r);return a&&o.set(s,a),s})}flattenItems(t){let e=[];for(let i of t)e.push(i),i.children&&e.push(...this.flattenItems(i.children));return e}itemStartTime(t,e){for(let i of t.references){let o=i.indexOf("#"),r=o>=0?i.slice(0,o):i,s=o>=0?i.slice(o+1):void 0;if((r||e)!==e)continue;if(!s)return 0;let a=s.match(/(?:^|&)t=([^&]+)/);return a?Gt(a[1]):void 0}}itemMatchesHref(t,e){return t.references.some(i=>{let o=i.split("#")[0];return o===e||o===""})}ancestorPath(t,e){for(let i of t){if(i===e)return[];if(i.children){let o=this.ancestorPath(i.children,e);if(o!==null)return[i,...o]}}return null}itemScrollPosition(t){return t.scroll}static bareHref(t){return t.split("#")[0]}};function Hn(n,t){return ue.build(n,t)}function Wn(n,t){let e=ue.build(n,t),i=n.readingOrder.items;if(!(i.length<=1||i.every(s=>s.duration!==void 0)))return e;let o=0,r=new Map(i.map(s=>{let a=o;return o+=s.duration??0,[s.href,a]}));return e.augment((s,a)=>{let h=a.href,l=h.indexOf("#"),c=l>=0?h.slice(0,l):h,d=l>=0?h.slice(l+1):void 0,m=r.get(c)??0,p=d?.match(/(?:^|&)t=([^&]+)/),u=p?Gt(p[1]):void 0;return{position:m+(u??0)}}),e}function Bn(n,t){return n.metadata?.conformsTo?.includes(rt.AUDIOBOOK)??!1?Wn(n,t):Hn(n,t)}var Xt=class n{constructor(t){this.value=t.value,this.scheme=t.scheme}static deserialize(t){if(t){if(typeof t=="string")return new n({value:t});if(typeof t=="object"&&t.value)return new n({value:t.value,scheme:t.scheme})}}serialize(){return this.scheme?{value:this.value,scheme:this.scheme}:this.value}};var vo=class pe{constructor(t){this.translations=typeof t=="string"?{[pe.UNDEFINED_LANGUAGE]:t}:t}static deserialize(t){if(t&&(typeof t=="string"||t.constructor===Object))return new pe(t)}serialize(){return this.translations}getTranslation(t){return this.translations[t||pe.UNDEFINED_LANGUAGE]||this.translations[pe.UNDEFINED_LANGUAGE]||this.translations[pe.LANGUAGE_EN]||(Object.values(this.translations).length===0?"":Object.values(this.translations)[0])}};vo.UNDEFINED_LANGUAGE="und",vo.LANGUAGE_EN="en";var pt=vo;var wo=class n{constructor(t){this.name=t.name,this.sortAs=t.sortAs,this.identifier=t.identifier,this.altIdentifiers=t.altIdentifiers,this.roles=t.roles,this.links=t.links,this.position=t.position}static deserialize(t){if(t)return typeof t=="string"?new n({name:pt.deserialize(t)}):t.name?new n({name:pt.deserialize(t.name),sortAs:pt.deserialize(t.sortAs),identifier:t.identifier,altIdentifiers:t.altIdentifier?Array.isArray(t.altIdentifier)?new Set(t.altIdentifier.map(e=>Xt.deserialize(e)).filter(e=>e!==void 0)):new Set([Xt.deserialize(t.altIdentifier)].filter(e=>e!==void 0)):void 0,roles:t.role?new Set(B(t.role)):void 0,links:G.deserialize(t.links),position:Wt(t.position)}):void 0}serialize(){let t={name:this.name.serialize()};return this.sortAs!==void 0&&(t.sortAs=this.sortAs.serialize()),this.identifier!==void 0&&(t.identifier=this.identifier),this.altIdentifiers&&(t.altIdentifier=Bt(this.altIdentifiers).map(e=>e.serialize())),this.roles&&(t.role=Bt(this.roles)),this.links&&(t.links=this.links.serialize()),this.position!==void 0&&(t.position=this.position),t}},V=class n{constructor(t){this.items=t}static deserialize(t){if(!t)return;let e=Array.isArray(t)?t:[t];return new n(e.map(i=>wo.deserialize(i)).filter(i=>i!==void 0))}serialize(){return this.items.map(t=>t.serialize())}};var ge=class n{constructor(t){this.items=t&&t.items?t.items:new Map}static deserialize(t){if(!(t&&typeof t=="object"))return;let e=new Map;return Object.entries(t).forEach(([i,o])=>{let r=V.deserialize(o);r&&r.items.length>0&&e.set(i,r)}),new n({items:e})}serialize(){let t={};return this.items.forEach((e,i)=>t[i]=e.serialize()),t}};var x=(n=>(n.ltr="ltr",n.rtl="rtl",n))(x||{});var Ro=class n{constructor(t){this.name=t.name,this.sortAs=t.sortAs,this.code=t.code,this.scheme=t.scheme,this.links=t.links}static deserialize(t){if(t)return typeof t=="string"?new n({name:pt.deserialize(t)}):t.name?new n({name:pt.deserialize(t.name),sortAs:t.sortAs?pt.deserialize(t.sortAs):void 0,code:t.code,scheme:t.scheme,links:G.deserialize(t.links)}):void 0}serialize(){let t={name:this.name.serialize()};return this.sortAs!==void 0&&(t.sortAs=this.sortAs.serialize()),this.code!==void 0&&(t.code=this.code),this.scheme!==void 0&&(t.scheme=this.scheme),this.links&&(t.links=this.links.serialize()),t}},mi=class n{constructor(t){this.items=t}static deserialize(t){if(!t)return;let e=Array.isArray(t)?t:[t];return new n(e.map(i=>Ro.deserialize(i)).filter(i=>i!==void 0))}serialize(){return this.items.map(t=>t.serialize())}};var rl=(n=>(n.all="all",n.none="none",n))(rl||{}),ui=class n{constructor(t){this.reservation=t.reservation,this.policy=t.policy}static deserialize(t){if(t)return new n({reservation:t.reservation,policy:t.policy})}serialize(){let t={};return this.reservation!==void 0&&(t.reservation=this.reservation),this.policy!==void 0&&(t.policy=this.policy),t}};var jn=class Co{constructor(t){this.title=t.title,this.typeUri=t.typeUri,this.conformsTo=t.conformsTo,this.identifier=t.identifier,this.altIdentifier=t.altIdentifier,this.subtitle=t.subtitle,this.sortAs=t.sortAs,this.artists=t.artists,this.authors=t.authors,this.colorists=t.colorists,this.contributors=t.contributors,this.editors=t.editors,this.illustrators=t.illustrators,this.inkers=t.inkers,this.letterers=t.letterers,this.narrators=t.narrators,this.pencilers=t.pencilers,this.translators=t.translators,this.languages=t.languages,this.description=t.description,this.publishers=t.publishers,this.imprints=t.imprints,this.published=t.published,this.modified=t.modified,this.subjects=t.subjects,this.belongsTo=t.belongsTo,this.belongsToCollections=t.belongsToCollections,this.belongsToSeries=t.belongsToSeries,this.belongsToCollections&&this.belongsToCollections.items.length>0&&(this.belongsTo||(this.belongsTo=new ge),this.belongsTo.items.set("collection",this.belongsToCollections)),this.belongsToSeries&&this.belongsToSeries.items.length>0&&(this.belongsTo||(this.belongsTo=new ge),this.belongsTo.items.set("series",this.belongsToSeries)),this.layout=t.layout,this.readingProgression=t.readingProgression,this.duration=t.duration,this.numberOfPages=t.numberOfPages,this.accessibility=t.accessibility,this.tdm=t.tdm,this.otherMetadata=t.otherMetadata}static deserialize(t){if(!(t&&t.title))return;let e=pt.deserialize(t.title),i=t["@type"],o=B(t.conformsTo),r=t.identifier,s=Xt.deserialize(t.altIdentifier),a=pt.deserialize(t.subtitle),h=pt.deserialize(t.sortAs),l=V.deserialize(t.artist),c=V.deserialize(t.author),d=V.deserialize(t.colorist),m=V.deserialize(t.contributor),p=V.deserialize(t.editor),u=V.deserialize(t.illustrator),f=V.deserialize(t.inker),S=V.deserialize(t.letterer),g=V.deserialize(t.narrator),y=V.deserialize(t.penciler),b=V.deserialize(t.translator),w=B(t.language),R=t.description,E=V.deserialize(t.publisher),P=V.deserialize(t.imprint),F=ho(t.published),W=ho(t.modified),O=mi.deserialize(t.subject),ot=ge.deserialize(t.belongsTo),Fe=ii.deserialize(t.accessibility),he=t.layout,Ze=t.readingProgression,za=dt(t.duration),Oa=dt(t.numberOfPages),La=ui.deserialize(t.tdm),Qe=Object.assign({},t);return Co.mappedProperties.forEach(Na=>delete Qe[Na]),Object.keys(Qe).length===0&&(Qe=void 0),new Co({title:e,typeUri:i,conformsTo:o,identifier:r,altIdentifier:s,subtitle:a,sortAs:h,artists:l,authors:c,colorists:d,contributors:m,editors:p,illustrators:u,inkers:f,letterers:S,narrators:g,pencilers:y,translators:b,languages:w,description:R,publishers:E,imprints:P,published:F,modified:W,subjects:O,belongsTo:ot,layout:he,readingProgression:Ze,duration:za,numberOfPages:Oa,accessibility:Fe,tdm:La,otherMetadata:Qe})}serialize(){let t={title:this.title.serialize()};if(this.typeUri!==void 0&&(t["@type"]=this.typeUri),this.conformsTo&&(t.conformsTo=this.conformsTo),this.identifier!==void 0&&(t.identifier=this.identifier),this.altIdentifier&&(t.altIdentifier=this.altIdentifier.serialize()),this.subtitle&&(t.subtitle=this.subtitle.serialize()),this.sortAs&&(t.sortAs=this.sortAs.serialize()),this.editors&&(t.editor=this.editors.serialize()),this.artists&&(t.artist=this.artists.serialize()),this.authors&&(t.author=this.authors.serialize()),this.colorists&&(t.colorist=this.colorists.serialize()),this.contributors&&(t.contributor=this.contributors.serialize()),this.illustrators&&(t.illustrator=this.illustrators.serialize()),this.letterers&&(t.letterer=this.letterers.serialize()),this.narrators&&(t.narrator=this.narrators.serialize()),this.pencilers&&(t.penciler=this.pencilers.serialize()),this.translators&&(t.translator=this.translators.serialize()),this.inkers&&(t.inker=this.inkers.serialize()),this.languages&&(t.language=this.languages),this.description!==void 0&&(t.description=this.description),this.publishers&&(t.publisher=this.publishers.serialize()),this.imprints&&(t.imprint=this.imprints.serialize()),this.published!==void 0&&(t.published=this.published.toISOString()),this.modified!==void 0&&(t.modified=this.modified.toISOString()),this.subjects&&(t.subject=this.subjects.serialize()),this.belongsTo&&(t.belongsTo=this.belongsTo.serialize()),this.layout&&(t.layout=this.layout),this.readingProgression&&(t.readingProgression=this.readingProgression),this.duration!==void 0&&(t.duration=this.duration),this.numberOfPages!==void 0&&(t.numberOfPages=this.numberOfPages),this.accessibility&&(t.accessibility=this.accessibility.serialize()),this.tdm&&(t.tdm=this.tdm.serialize()),this.otherMetadata){let e=this.otherMetadata;Object.keys(e).forEach(i=>t[i]=e[i])}return t}get effectiveLayout(){if(!this.conformsTo)return null;for(let t of this.conformsTo)switch(t){case rt.EPUB:return this.layout||v.reflowable;case rt.DIVINA:return this.layout===v.reflowable?v.fixed:this.layout||v.fixed;case rt.AUDIOBOOK:case rt.PDF:return null}return null}get effectiveReadingProgression(){if(this.readingProgression)return this.readingProgression;if(this.languages?.length!==1)return x.ltr;let t=this.languages[0].toLowerCase();if(t==="zh-hant"||t==="zh-tw")return x.rtl;switch(t.split("-")[0]){case"ar":return x.rtl;case"fa":return x.rtl;case"he":return x.rtl;default:return x.ltr}}};jn.mappedProperties=["title","@type","conformsTo","identifier","altIdentifier","subtitle","sortAs","artist","author","colorist","contributor","editor","illustrator","inker","letterer","narrator","penciler","translator","language","description","publisher","imprint","published","modified","subject","belongsTo","layout","readingProgression","duration","numberOfPages","accessibility","tdm"];var Gn=jn;var Ne=class n{constructor(t){this.metadata=t.metadata,this.links=t.links,this.subcollections=t.subcollections}static deserialize(t){if(!t)return;let e,i,o;if(Array.isArray(t))e=G.deserialize(t);else if(typeof t=="object")e=G.deserialize(t.links),i=new Map,t.metadata&&Object.entries(t.metadata).forEach(([r,s])=>{i?.set(r,s)}),o=n.deserializeCollections(t);else return;if(!(!e||e.items.length===0))return new n({metadata:i?.size?i:void 0,links:e,subcollections:o?.size?o:void 0})}static deserializeCollections(t){if(!t)return;let e=new Map;return Object.entries(t).forEach(([i,o])=>{if(i!=="links"&&i!=="metadata"){let r=n.deserialize(o);if(r){let s=new Array;s.push(r),e.set(i,s)}else if(Array.isArray(o)){let s=o.map(a=>n.deserialize(a)).filter(a=>a!==void 0);e.set(i,s)}}}),e.size?e:void 0}serialize(){let t={};return this.metadata&&(t.metadata={},this.metadata.forEach((e,i)=>t.metadata[i]=e)),this.links.items.length&&(t.links=this.links.serialize()),n.serializeCollection(t,this.subcollections),t}static serializeCollection(t,e){e&&e.size>0&&e.forEach((i,o)=>{i.length===1?t[o]=i[0].serialize():t[o]=i.map(r=>r.serialize())})}};var Me=class n{constructor(t){this.context=t.context,this.metadata=t.metadata,this.links=t.links||new G([]),this.readingOrder=t.readingOrder,this.resources=t.resources,this.toc=t.toc,this.subcollections=t.subcollections}static deserialize(t){if(!t)return;let e=Gn.deserialize(t.metadata);if(!e)return;let i=G.deserialize(t.readingOrder?t.readingOrder:t.spine);if(!i)return;let o=new Set(["@context","metadata","links","readingOrder","spine","resources","toc"]),r={};return Object.keys(t).forEach(s=>{o.has(s)||(r[s]=t[s])}),new n({context:B(t["@context"]),metadata:e,links:G.deserialize(t.links),readingOrder:i,resources:G.deserialize(t.resources),toc:G.deserialize(t.toc),subcollections:Ne.deserializeCollections(r)})}serialize(){let t={};return this.context!==void 0&&(t["@context"]=this.context),t.metadata=this.metadata.serialize(),this.links&&this.links.items.length>0&&(t.links=this.links.serialize()),t.readingOrder=this.readingOrder.serialize(),this.resources&&(t.resources=this.resources.serialize()),this.toc&&(t.toc=this.toc.serialize()),Ne.serializeCollection(t,this.subcollections),t}linkWithRel(t){let e=new Array;e.push(this.readingOrder),this.resources&&e.push(this.resources),this.links&&e.push(this.links);let i;for(let o of e)if(i=o.findWithRel(t),i!==void 0)return i;return i}linksWithRel(t){let e=[];return e.push(this.readingOrder.filterByRel(t)),this.resources&&e.push(this.resources.filterByRel(t)),this.links&&e.push(this.links.filterByRel(t)),e.reduce((i,o)=>i.concat(o),[])}locatorFromLink(t){let e=t.href.split("#")[0],i=this.linkWithHref(e);if(!i)return;let o=i.type;if(!o)return;let r=t.href.includes("#");return new I({href:t.href,type:o,title:i.title??t.title,locations:new J({progression:r?void 0:0})})}linkWithHref(t){let e=a=>{let h;for(let c of a)if(h=c.findWithHref(t),h!==void 0)return h;let l=new Array;return a.forEach(c=>{let d=[];for(let m of c.items)m.alternates&&d.push(m.alternates),m.children&&d.push(m.children);l.push(...d)}),l.length>0&&(h=e(l)),h},i=[];i.push(this.readingOrder),this.resources&&i.push(this.resources),this.links&&i.push(this.links);let o=e(i);if(o!==void 0)return o;let r=t.split(/[#]/);if(r.length<2)return;let s=r[0];return this.linkWithHref(s)}get baseURL(){let t=this.links?.items.find(i=>i.rels&&i.rels.has("self"));if(!t)return;let e=t.href;if(e)try{let i=new URL(e);return i.search="",i.hash="",i.pathname=i.pathname.substring(0,i.pathname.lastIndexOf("/")+1),i.href}catch{return e.split(/[?#]/)[0].replace(/[^/]*$/,"")}}setSelfLink(t){this.links||(this.links=new G([])),this.links.items=this.links.items.filter(e=>e.rels===void 0||!e.rels?.has("self")),this.links.items.push(new it({href:t,type:$.READIUM_WEBPUB_MANIFEST.string,rels:new Set(["self"])}))}};var pi=class n{constructor(t){this.guided=t.guided}static deserialize(t){if(!t)return;let e=sl.deserializeArray(t.guided);if(!(!e||e.length===0))return new n({guided:e})}serialize(){return{guided:this.guided.map(t=>t.serialize())}}},Eo=class n{constructor(t){this.plain=t.plain,this.ssml=t.ssml,this.language=t.language}static deserialize(t){if(t!=null){if(typeof t=="string")return t.length>0?new n({plain:t}):void 0;if(t.plain||t.ssml)return new n({plain:t.plain,ssml:t.ssml,language:t.language})}}serialize(){let t={};return this.plain!==void 0&&(t.plain=this.plain),this.ssml!==void 0&&(t.ssml=this.ssml),this.language!==void 0&&(t.language=this.language),Object.keys(t).length>0?t:void 0}},Vn=class Ae{constructor(t){this.id=t.id,this.audioref=t.audioref,this.children=t.children,this.imgref=t.imgref,this.role=t.role,this.text=t.text,this.textref=t.textref,this.videoref=t.videoref,this.name=t.name,this.description=t.description,this.otherProperties=t.otherProperties}get plainText(){return this.text?.plain}get ssmlText(){return this.text?.ssml}get textLanguage(){return this.text?.language}static deserialize(t){if(!t)return;let e=Ae.deserializeArray(t.children),i=Object.assign({},t);Ae.mappedProperties.forEach(s=>delete i[s]);let o=Object.keys(i).length>0?i:void 0,r=new Ae({id:typeof t.id=="string"?t.id:void 0,audioref:t.audioref,children:e&&e.length>0?e:void 0,imgref:t.imgref,role:t.role?new Set(B(t.role)):void 0,text:Eo.deserialize(t.text),textref:t.textref,videoref:t.videoref,name:typeof t.name=="string"&&t.name!==""?t.name:void 0,description:typeof t.description=="string"&&t.description!==""?t.description:void 0,otherProperties:o});if(!(r.audioref===void 0&&r.imgref===void 0&&r.textref===void 0&&r.videoref===void 0&&r.text===void 0&&r.name===void 0&&r.description===void 0&&r.children===void 0))return r}static deserializeArray(t){if(Array.isArray(t))return t.map(e=>Ae.deserialize(e)).filter(e=>e!==void 0)}serialize(){let t={};if(this.id!==void 0&&(t.id=this.id),this.audioref!==void 0&&(t.audioref=this.audioref),this.children!==void 0&&(t.children=this.children.map(e=>e.serialize())),this.imgref!==void 0&&(t.imgref=this.imgref),this.role!==void 0&&(t.role=Bt(this.role)),this.text!==void 0){let e=this.text.serialize();e!==void 0&&(t.text=e)}if(this.textref!==void 0&&(t.textref=this.textref),this.videoref!==void 0&&(t.videoref=this.videoref),this.name!==void 0&&(t.name=this.name),this.description!==void 0&&(t.description=this.description),this.otherProperties){let e=this.otherProperties;Object.keys(e).forEach(i=>t[i]=e[i])}return t}get audioFile(){return this.audioref?.split("#")[0]}get audioTime(){if(this.audioref?.includes("#"))return this.audioref.split("#",2)[1]}get textFile(){return this.textref?.split("#")[0]}get fragmentId(){if(this.textref?.includes("#"))return this.textref.split("#",2)[1]}get clip(){let t=this.audioFile;if(!t)return;let e=this.audioTime,i={audioResource:t,fragmentId:this.fragmentId};if(!e)return i;let o=this.parseTimer(e);return i.start=o[0],i.end=o[1],i}parseTimer(t){if(!t||!t.startsWith("t="))return[void 0,void 0];let e=t.substring(2).split(",").map(i=>parseFloat(i));return e.length===1?[isNaN(e[0])?void 0:e[0],void 0]:e.length>2?[void 0,void 0]:[isNaN(e[0])?void 0:e[0],isNaN(e[1])?void 0:e[1]]}};Vn.mappedProperties=["id","audioref","children","imgref","role","text","textref","videoref","name","description"];var sl=Vn;var De=class{constructor(t){this.fetcher=new ti,this.guides=new Map,t.fetcher&&(this.fetcher=t.fetcher),this.manifest=t.manifest,this.context=t.manifest.context,this.metadata=t.manifest.metadata,this.links=t.manifest.links,this.readingOrder=t.manifest.readingOrder,this.resources=t.manifest.resources,this.toc=t.manifest.toc,this.subcollections=t.manifest.subcollections}get timeline(){return this._timeline||(this._timeline=Bn(this)),this._timeline}get baseURL(){return this.manifest.baseURL}linkWithHref(t){return this.manifest.linkWithHref(t)}linksWithRole(t){let e=this.subcollections?.get(t);return e&&e.length>0?e[0].links:void 0}linksWithRel(t){return this.manifest.linksWithRel(t)}linkWithRel(t){return this.manifest.linkWithRel(t)}getCover(){let t=[this.links,this.resources,this.readingOrder].filter(Boolean);for(let e of t){let i=e.items.find(o=>o.rels?.has("cover"));if(i)return i}for(let e of t){let i=e.items.find(o=>o.mediaType.isBitmap||o.mediaType.matches($.SVG));if(i)return i}}async positionsFromManifest(){let t=this.manifest.links?.findWithMediaType("application/vnd.readium.position-list+json");if(t===void 0)return[];let e=await this.get(t).readAsJSON();return e.total?e.positions.map(i=>I.deserialize(i)).filter(i=>i!==void 0):[]}async guideForLink(t,e){let i=a=>a.alternates?.findWithMediaType("application/guided-navigation+json"),o=i(t);if(!o){let a=this.linkWithHref(t.href);a!==void 0&&(o=i(a))}if(o){let a=await this.fetchGuide(o,t);if(!e?.skipAudio||!a||!Po(a.guided))return a}let r=this.manifest.links?.findWithMediaType("application/guided-navigation+json");if(!r)return;let s=await this.fetchGuide(r,t);if(!(e?.skipAudio&&s&&Po(s.guided)))return s}fetchGuide(t,e){let i=t.href;if(t.templated){let r=new $t(i),s={};return r.parameters.has("ref")&&(s.ref=e.href.split("#")[0]),this.loadGuide(r.expand(s))}let o=this.guides.get(i);return o||(o=this.loadGuide(i),this.guides.set(i,o),o.catch(()=>this.guides.delete(i))),o}async loadGuide(t){let e=await this.get(new it({href:t})).readAsJSON();return pi.deserialize(e)}get(t){return this.fetcher.get(t)}};function Po(n){return!!n?.some(t=>t.audioref!==void 0||Po(t.children))}function gi(n){return typeof n=="object"&&n!==null&&n.nodeType===Node.ELEMENT_NODE}var Tt={NONE:"",DESCENDANT:" ",CHILD:" > "},z={id:"id",class:"class",tag:"tag",attribute:"attribute",nthchild:"nthchild",nthoftype:"nthoftype"};function $n(n,t){return Object.values(n).includes(t)}var al="CssSelectorGenerator";function fe(n="unknown problem",...t){console.warn(`${al}: ${n}`,...t)}var ll={selectors:[z.id,z.class,z.tag,z.attribute],includeTag:!1,whitelist:[],blacklist:[],combineWithinSelector:!0,combineBetweenSelectors:!0,root:null,maxCombinations:Number.POSITIVE_INFINITY,maxCandidates:Number.POSITIVE_INFINITY,useScope:!1,ignoreGeneratedClassNames:!1};function Ie(n){return!!n}function hl(n){return Array.isArray(n)?n.filter(t=>$n(z,t)):[]}function xo(n){return n instanceof RegExp}function cl(n){return["string","function"].includes(typeof n)||xo(n)}function Xn(n){return Array.isArray(n)?n.filter(cl):[]}function dl(n){return n!=null&&typeof n=="object"&&"nodeType"in n&&typeof n.nodeType=="number"}function Yn(n){let t=[Node.DOCUMENT_NODE,Node.DOCUMENT_FRAGMENT_NODE,Node.ELEMENT_NODE];return dl(n)&&t.includes(n.nodeType)}function ko(n,t){if(Yn(n))return n.contains(t)||fe("element root mismatch","Provided root does not contain the element. This will most likely result in producing a fallback selector using element's real root node. If you plan to use the selector using provided root (e.g. `root.querySelector`), it will not work as intended."),n;let e=t.getRootNode({composed:!1});return Yn(e)?(e.nodeType!==Node.DOCUMENT_NODE&&fe("shadow root inferred","You did not provide a root and the element is a child of Shadow DOM. This will produce a selector using ShadowRoot as a root. If you plan to use the selector using document as a root (e.g. `document.querySelector`), it will not work as intended."),e):Ue(t)}function Fo(n){return typeof n=="number"?n:Number.POSITIVE_INFINITY}function Kn(n,t={}){let e=Object.assign(Object.assign({},ll),t);return{selectors:hl(e.selectors),whitelist:Xn(e.whitelist),blacklist:Xn(e.blacklist),root:ko(e.root,n),combineWithinSelector:Ie(e.combineWithinSelector),combineBetweenSelectors:Ie(e.combineBetweenSelectors),includeTag:Ie(e.includeTag),maxCombinations:Fo(e.maxCombinations),maxCandidates:Fo(e.maxCandidates),useScope:Ie(e.useScope),maxResults:Fo(e.maxResults),ignoreGeneratedClassNames:Ie(e.ignoreGeneratedClassNames)}}function _t(n=[]){let[t=[],...e]=n;return e.length===0?t:e.reduce((i,o)=>{let r=new Set(o);return i.filter(s=>r.has(s))},t)}function qn(n){return[].concat(...n)}function ml(n){return n.replace(/[|\\{}()[\]^$+?.]/g,"\\$&").replace(/\*/g,".+")}function Yt(n){let t=n.map(e=>{if(xo(e))return i=>e.test(i);if(typeof e=="function")return i=>{let o=e(i);return typeof o!="boolean"?(fe("pattern matcher function invalid","Provided pattern matching function does not return boolean. It's result will be ignored.",e),!1):o};if(typeof e=="string"){let i=new RegExp("^"+ml(e)+"$");return o=>i.test(o)}return fe("pattern matcher invalid","Pattern matching only accepts strings, regular expressions and/or functions. This item is invalid and will be ignored.",e),()=>!1});return e=>t.some(i=>i(e))}function He(n,t,e){let i=ko(e,n[0]).querySelectorAll(t);if(i.length!==n.length)return!1;let o=new Set(i);return n.every(r=>o.has(r))}function To(n,t){t=t??Ue(n);let e=[],i=n;for(;i&&i!==t;)gi(i)&&e.push(i),i=i.parentNode;return e}function Jn(n,t){return _t(n.map(e=>To(e,t)))}function Zn(n){return typeof n=="object"&&n!==null&&"nodeType"in n&&n.nodeType===Node.DOCUMENT_FRAGMENT_NODE&&"host"in n}function Ue(n){return n.ownerDocument.querySelector(":root")}var fi=", ",Qn=new RegExp(["^$","\\s"].join("|")),tr=new RegExp(["^$"].join("|")),Si=[z.nthoftype,z.tag,z.id,z.class,z.attribute,z.nthchild];var ul=Yt(["class","id","ng-*"]);function pl({name:n}){return`[${n}]`}function gl({name:n,value:t}){return`[${n}='${t}']`}function fl({nodeName:n,nodeValue:t},e){let i=e.tagName.toLowerCase();return["input","option"].includes(i)&&n==="value"||n==="src"&&t?.startsWith("data:")?!1:!ul(n)}function Sl({nodeName:n,nodeValue:t}){return{name:bt(n),value:bt(t??void 0)}}function zo(n,t){let e=Array.from(n.attributes).filter(i=>fl(i,n)).map(Sl);return[...e.map(pl),...e.map(gl)]}function er(n,t){let e=n.map(i=>zo(i));return _t(e)}var yl=/^[a-z_-]{3,}$/i,_l=/[bcdfghjklmnpqrstvwxyz]{4,}/i;function bl(n){if(!yl.test(n)||n.includes("_")&&!n.includes("__")||/^(css|sc|jsx|emotion|makeStyles|MuiButton|MuiBox)-/i.test(n))return!1;let t=n.split(new RegExp("--|__|[-]|(?<=[a-z])(?=[A-Z])")).filter(e=>e.length>0);if(t.length===0||t.length===1&&t[0].length<4)return!1;for(let e of t)if(e.length<=2||_l.test(e))return!1;return!0}function Oo(n,t){var e;let i=((e=n.getAttribute("class"))!==null&&e!==void 0?e:"").trim().split(/\s+/).filter(r=>!tr.test(r)),o=i;if(t?.ignoreGeneratedClassNames){let r=Yt(t.whitelist);o=i.filter(s=>{let a=`.${bt(s)}`;return r(a)?!0:bl(s)})}return o.map(r=>`.${bt(r)}`)}function ir(n,t){let e=n.map(i=>Oo(i,t));return _t(e)}function Lo(n,t){var e;let i=(e=n.getAttribute("id"))!==null&&e!==void 0?e:"",o=`#${bt(i)}`,r=n.getRootNode({composed:!1});return!Qn.test(i)&&He([n],o,r)?[o]:[]}function or(n,t){return n.length===0||n.length>1?[]:Lo(n[0])}function No(n,t){let e=n.parentNode,i=e&&"children"in e?e.children:null;if(i){for(let o=0;o<i.length;o++)if(i[o]===n)return[`:nth-child(${String(o+1)})`]}return[]}function nr(n,t){return _t(n.map(e=>No(e)))}function Mo(n,t){return[bt(n.tagName.toLowerCase())]}function yi(n,t){let e=[...new Set(qn(n.map(i=>Mo(i))))];return e.length===0||e.length>1?[]:[e[0]]}function Ao(n,t){let e=yi([n])[0],i=n.parentNode,o=i&&"children"in i?i:null;if(o){let r=Array.from(o.children).filter(s=>s.tagName.toLowerCase()===e).indexOf(n);if(r>-1)return[`${e}:nth-of-type(${String(r+1)})`]}return[]}function rr(n,t){return _t(n.map(e=>Ao(e)))}function*Do(n=[],{maxResults:t=Number.POSITIVE_INFINITY}={}){let e=0,i=ar(1);for(;i.length<=n.length&&e<t;){e+=1;let o=new Array(i.length);for(let r=0;r<i.length;r++)o[r]=n[i[r]];yield o,i=vl(i,n.length-1)}}function sr(n=[],{maxResults:t=Number.POSITIVE_INFINITY}={}){return Array.from(Do(n,{maxResults:t}))}function vl(n=[],t=0){let e=n.length;if(e===0)return n;let i=e-1;for(;i>=0&&n[i]===t-(e-1-i);)i-=1;if(i<0)return ar(e+1);n[i]+=1;for(let o=i+1;o<e;o++)n[o]=n[o-1]+1;return n}function ar(n=1){let t=new Array(n);for(let e=0;e<n;e++)t[e]=e;return t}function*lr(n={}){let t=Object.entries(n);if(t.length===0)return;let e=[{index:t.length-1,partial:{}}];for(;e.length>0;){let i=e.pop();if(!i)break;let{index:o,partial:r}=i;if(o<0){yield r;continue}let[s,a]=t[o];for(let h=a.length-1;h>=0;h--)e.push({index:o-1,partial:Object.assign(Object.assign({},r),{[s]:a[h]})})}}var wl="3a".toUpperCase(),Rl=/[ !"#$%&'()[\]{|}<>*+,./;=?@^`~\\]/;function bt(n=""){return CSS?CSS.escape(n):Cl(n)}function Cl(n=""){return n.split("").map(t=>t===":"?`\\${wl} `:Rl.test(t)?`\\${t}`:escape(t).replace(/%/g,"\\")).join("")}var El={tag:yi,id:or,class:ir,attribute:er,nthchild:nr,nthoftype:rr},Pl={tag:Mo,id:Lo,class:Oo,attribute:zo,nthchild:No,nthoftype:Ao};function cr(n,t,e){return Pl[t](n,e)}function Fl(n,t,e){let i=El[t];return i(n,e)}function xl(n=[],t,e){return n.filter(i=>e(i)||!t(i))}function kl(n=[],t){return n.sort((e,i)=>{let o=t(e),r=t(i);return o&&!r?-1:!o&&r?1:0})}function _i(){let n=new Map,t;return(e,i)=>{if(e.length!==1)return t??(t=hr(e,i));let[o]=e,r=n.get(o);return r||(r=hr(e,i),n.set(o,r)),r}}function*Tl(n,t,e=_i()){let i=new Set,o=e(n,t);for(let r of Nl(o,t))i.has(r)||(i.add(r),yield r)}function hr(n,t){let{blacklist:e,whitelist:i,combineWithinSelector:o,maxCombinations:r}=t,s=Yt(e),a=Yt(i),h=(l,c)=>{let d=Fl(n,c,t),m=xl(d,s,a),p=kl(m,a);return l[c]=o?Array.from(Do(p,{maxResults:r})):p.map(u=>[u]),l};return zl(t).reduce(h,{})}function zl(n){let{selectors:t,includeTag:e}=n,i=[...t];return e&&!i.includes("tag")&&i.push("tag"),i}function Ol(n){return n.includes(z.tag)||n.includes(z.nthoftype)?[...n]:[...n,z.tag]}function Ll(n){let{selectors:t,combineBetweenSelectors:e,includeTag:i,maxCandidates:o}=n,r=e?sr(t,{maxResults:o}):t.map(s=>[s]);return i?r.map(Ol):r}function*Nl(n,t){for(let e of Ll(t))yield*Ml(e,n)}function*Ml(n,t){let e={};for(let i of n){let o=t[i];o&&o.length>0&&(e[i]=o)}for(let i of lr(e))yield Dl(i)}function Al(n,t){return t[n]?t[n].join(""):""}function Dl(n={}){let t=[...Si];return n[z.tag]&&n[z.nthoftype]&&t.splice(t.indexOf(z.tag),1),t.map(e=>Al(e,n)).join("")}function Il(n,t){return[...n.map(e=>t+Tt.DESCENDANT+e),...n.map(e=>t+Tt.CHILD+e)]}function*Ul(n,t){if(t==="")yield*n;else for(let e of n)yield*Il([e],t)}function*Hl(n,t,e="",i,o=_i()){let r=Tl(n,i,o);for(let s of Ul(r,e))He(n,s,t)&&(yield s)}function*Wl(n,t,e="",i,o=_i()){if(n.length===0)return null;let r=[n.length>1?n:[],...Jn(n,t).map(s=>[s])];for(let s of r)for(let a of Hl(s,t,e,i,o))yield{foundElements:s,selector:a}}function*dr({elements:n,root:t,rootSelector:e="",options:i}){let o=t,r=e,s=!0,a=_i();for(;s;){let h=!1;for(let l of Wl(n,o,r,i,a)){let{foundElements:c,selector:d}=l;if(h=!0,He(n,d,t))yield d;else{o=c[0],r=d;break}}h||(s=!1)}}function mr(n){(n instanceof NodeList||n instanceof HTMLCollection)&&(n=Array.from(n));let t=(Array.isArray(n)?n:[n]).filter(gi);return[...new Set(t)]}function Bl(n){return{value:n,include:!1}}function ur(n,t,e=Tt.NONE){let i={};return t.forEach(o=>{Reflect.set(i,o,cr(n,o).map(Bl))}),{element:n,operator:e,selectors:i}}function pr({selectors:n,operator:t}){let e=[...Si];n[z.tag]&&n[z.nthoftype]&&(e=e.filter(o=>o!==z.tag));let i="";return e.forEach(o=>{var r;((r=n[o])!==null&&r!==void 0?r:[]).forEach(({value:s,include:a})=>{a&&(i+=s)})}),t+i}function jl(n,t){let e=To(n,t).reverse(),i=Zn(t),o=e.map((r,s)=>{var a;let h=ur(r,[z.nthchild],i&&s===0?Tt.NONE:Tt.CHILD);return((a=h.selectors.nthchild)!==null&&a!==void 0?a:[]).forEach(l=>{l.include=!0}),h});return[i?"":t?":scope":":root",...o.map(pr)].join("")}function gr(n,t){return n.map(e=>jl(e,t)).join(fi)}var Gl=function(n,t){var e={};for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&t.indexOf(i)<0&&(e[i]=n[i]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var o=0,i=Object.getOwnPropertySymbols(n);o<i.length;o++)t.indexOf(i[o])<0&&Object.prototype.propertyIsEnumerable.call(n,i[o])&&(e[i[o]]=n[i[o]]);return e};function Io(n,t={}){let e=Object.assign(Object.assign({},t),{maxResults:1});return Vl(n,e).next().value}function*Vl(n,t={}){var e;let i=mr(n),o=Kn(i[0],t),r=(e=o.root)!==null&&e!==void 0?e:Ue(i[0]),s=0;for(let h of dr({elements:i,options:o,root:r,rootSelector:""}))if(yield h,s++,s>=o.maxResults)return;if(i.length>1){let{maxResults:h}=t,l=Gl(t,["maxResults"]);if(yield i.map(c=>Io(c,l)).join(fi),s++,s>=o.maxResults)return}let a=t.root!==void 0;yield gr(i,o.useScope||a?r:void 0)}var $l=Math.pow(2,32),fr=()=>Math.round(Math.random()*$l).toString(36),Se=()=>`${Math.round(performance.now())}-${fr()}-${fr()}`;var zt=1,We=class{constructor(t){this.destination=null,this.registrar=new Map,this.origin="",this.channelId="",this.receiver=this.receive.bind(this),this.preLog=[],this.wnd=t,t.addEventListener("message",this.receiver)}receive(t){if(t.source===null)throw Error("Event source is null");if(typeof t.data!="object")return;let e=t.data;if(!(!("_readium"in e)||!e._readium||e._readium<=0)){if(e.key==="_ping"){if(!this.destination){if(this.destination=t.source,this.origin=t.origin,this.channelId=e._channel,e._readium!==zt){e._readium>zt?this.send("error",`received comms version ${e._readium} higher than ${zt}`):this.send("error",`received comms version ${e._readium} lower than ${zt}`),this.destination=null,this.origin="",this.channelId="";return}this.send("_pong",void 0),this.preLog.forEach(i=>this.send("log",i)),this.preLog=[]}return}else if(this.channelId){if(e._channel!==this.channelId||t.origin!==this.origin)return}else return;this.handle(e)}}handle(t){let e=this.registrar.get(t.key);if(!e||e.length===0){t.strict&&this.send("_unhandled",t);return}e.forEach(i=>i.cb(t.data,o=>{this.send("_ack",o,t.id)}))}register(t,e,i){Array.isArray(t)||(t=[t]),t.forEach(o=>{let r=this.registrar.get(o);if(r&&r.length>=0){if(r.find(s=>s.module===e))throw new Error(`Trying to register another callback for combination of event ${o} and module ${e}`);r.push({cb:i,module:e}),this.registrar.set(o,r)}else this.registrar.set(o,[{cb:i,module:e}])})}unregister(t,e){Array.isArray(t)||(t=[t]),t.forEach(i=>{let o=this.registrar.get(i);!o||o.length===0||o.splice(o.findIndex(r=>r.module===e),1)})}unregisterAll(t){this.registrar.forEach((e,i)=>this.registrar.set(i,e.filter(o=>o.module!==t)))}log(...t){this.destination?this.send("log",t):this.preLog.push(t)}get ready(){return!!this.destination}destroy(){this.destination=null,this.channelId="",this.preLog=[],this.registrar.clear(),this.wnd.removeEventListener("message",this.receiver)}send(t,e,i=void 0,o=[]){if(!this.destination)throw Error("Attempted to send comms message before destination has been initialized");let r={_readium:zt,_channel:this.channelId,id:i??Se(),key:t,data:e};try{this.destination.postMessage(r,{targetOrigin:this.origin,transfer:o})}catch(s){if(o.length>0)throw s;this.destination.postMessage(r,this.origin,o)}}};function Sr(n){return n.split("").reverse().join("")}function Xl(n,t,e){let i=Sr(t);return e.map(o=>{let r=Math.max(0,o.end-t.length-o.errors),s=Sr(n.slice(r,o.end));return{start:_r(s,i,o.errors).reduce((a,h)=>o.end-h.end<a?o.end-h.end:a,o.end),end:o.end,errors:o.errors}})}function Uo(n){return(n|-n)>>31&1}function yr(n,t,e,i){let o=n.P[e],r=n.M[e],s=i>>>31,a=t[e]|s,h=a|r,l=(a&o)+o^o|a,c=r|~(l|o),d=o&l,m=Uo(c&n.lastRowMask[e])-Uo(d&n.lastRowMask[e]);return c<<=1,d<<=1,d|=s,c|=Uo(i)-s,o=d|~(h|c),r=c&h,n.P[e]=o,n.M[e]=r,m}function _r(n,t,e){if(t.length===0)return[];e=Math.min(e,t.length);let i=[],o=32,r=Math.ceil(t.length/o)-1,s={P:new Uint32Array(r+1),M:new Uint32Array(r+1),lastRowMask:new Uint32Array(r+1)};s.lastRowMask.fill(1<<31),s.lastRowMask[r]=1<<(t.length-1)%o;let a=new Uint32Array(r+1),h=new Map,l=[];for(let m=0;m<256;m++)l.push(a);for(let m=0;m<t.length;m+=1){let p=t.charCodeAt(m);if(h.has(p))continue;let u=new Uint32Array(r+1);h.set(p,u),p<l.length&&(l[p]=u);for(let f=0;f<=r;f+=1){u[f]=0;for(let S=0;S<o;S+=1){let g=f*o+S;g>=t.length||t.charCodeAt(g)===p&&(u[f]|=1<<S)}}}let c=Math.max(0,Math.ceil(e/o)-1),d=new Uint32Array(r+1);for(let m=0;m<=c;m+=1)d[m]=(m+1)*o;d[r]=t.length;for(let m=0;m<=c;m+=1)s.P[m]=-1,s.M[m]=0;for(let m=0;m<n.length;m+=1){let p=n.charCodeAt(m),u;p<l.length?u=l[p]:(u=h.get(p),typeof u>"u"&&(u=a));let f=0;for(let S=0;S<=c;S+=1)f=yr(s,u,S,f),d[S]+=f;if(d[c]-f<=e&&c<r&&(u[c+1]&1||f<0)){c+=1,s.P[c]=-1,s.M[c]=0;let S;if(c===r){let g=t.length%o;S=g===0?o:g}else S=o;d[c]=d[c-1]+S-f+yr(s,u,c,f)}else for(;c>0&&d[c]>=e+o;)c-=1;c===r&&d[c]<=e&&(d[c]<e&&i.splice(0,i.length),i.push({start:-1,end:m+1,errors:d[c]}),e=d[c])}return i}function br(n,t,e){let i=_r(n,t,e);return Xl(n,t,i)}function wr(n,t,e){let i=0,o=[];for(;i!==-1;)i=n.indexOf(t,i),i!==-1&&(o.push({start:i,end:i+t.length,errors:0}),i+=1);return o.length>0?o:br(n,t,e)}function vr(n,t){return t.length===0||n.length===0?0:1-wr(n,t,t.length)[0].errors/t.length}function Rr(n,t,e={}){if(t.length===0)return null;let i=Math.min(256,t.length/2),o=wr(n,t,i);if(o.length===0)return null;let r=a=>{let h=1-a.errors/t.length,l=e.prefix?vr(n.slice(Math.max(0,a.start-e.prefix.length),a.start),e.prefix):1,c=e.suffix?vr(n.slice(a.end,a.end+e.suffix.length),e.suffix):1,d=1;return typeof e.hint=="number"&&(d=1-Math.abs(a.start-e.hint)/n.length),(50*h+20*l+20*c+2*d)/92},s=o.map(a=>({start:a.start,end:a.end,score:r(a)}));return s.sort((a,h)=>h.score-a.score),s[0]}function Ho(n,t,e){let i=e===1?t:t-1;if(n.charAt(i).trim()!=="")return t;let o,r;if(e===2?(o=n.substring(0,t),r=o.trimEnd()):(o=n.substring(t),r=o.trimStart()),!r.length)return-1;let s=o.length-r.length;return e===2?t-s:t+s}function Cr(n,t){let e=n.commonAncestorContainer.ownerDocument.createNodeIterator(n.commonAncestorContainer,NodeFilter.SHOW_TEXT),i=t===1?n.startContainer:n.endContainer,o=t===1?n.endContainer:n.startContainer,r=e.nextNode();for(;r&&r!==i;)r=e.nextNode();t===2&&(r=e.previousNode());let s=-1,a=()=>{if(r=t===1?e.nextNode():e.previousNode(),r){let h=r.textContent,l=t===1?0:h.length;s=Ho(h,l,t)}};for(;r&&s===-1&&r!==o;)a();if(r&&s>=0)return{node:r,offset:s};throw new RangeError("No text nodes with non-whitespace text found in range")}function Er(n){if(!n.toString().trim().length)throw new RangeError("Range contains no non-whitespace text");if(n.startContainer.nodeType!==Node.TEXT_NODE)throw new RangeError("Range startContainer is not a text node");if(n.endContainer.nodeType!==Node.TEXT_NODE)throw new RangeError("Range endContainer is not a text node");let t=n.cloneRange(),e=!1,i=!1,o={start:Ho(n.startContainer.textContent,n.startOffset,1),end:Ho(n.endContainer.textContent,n.endOffset,2)};if(o.start>=0&&(t.setStart(n.startContainer,o.start),e=!0),o.end>0&&(t.setEnd(n.endContainer,o.end),i=!0),e&&i)return t;if(!e){let{node:r,offset:s}=Cr(t,1);r&&s>=0&&t.setStart(r,s)}if(!i){let{node:r,offset:s}=Cr(t,2);r&&s>0&&t.setEnd(r,s)}return t}function Fr(n){switch(n.nodeType){case Node.ELEMENT_NODE:case Node.TEXT_NODE:return n.textContent?.length??0;default:return 0}}function Pr(n){let t=n.previousSibling,e=0;for(;t;)e+=Fr(t),t=t.previousSibling;return e}function xr(n,...t){let e=t.shift(),i=n.ownerDocument.createNodeIterator(n,NodeFilter.SHOW_TEXT),o=[],r=i.nextNode(),s,a=0;for(;e!==void 0&&r;)s=r,a+s.data.length>e?(o.push({node:s,offset:e-a}),e=t.shift()):(r=i.nextNode(),a+=s.data.length);for(;e!==void 0&&s&&a===e;)o.push({node:s,offset:s.data.length}),e=t.shift();if(e!==void 0)throw new RangeError("Offset exceeds text length");return o}var ye=class n{constructor(t,e){if(e<0)throw new Error("Offset is invalid");this.element=t,this.offset=e}relativeTo(t){if(!t.contains(this.element))throw new Error("Parent is not an ancestor of current element");let e=this.element,i=this.offset;for(;e!==t;)i+=Pr(e),e=e.parentElement;return new n(e,i)}resolve(t={}){try{return xr(this.element,this.offset)[0]}catch(e){if(this.offset===0&&t.direction!==void 0){let i=document.createTreeWalker(this.element.getRootNode(),NodeFilter.SHOW_TEXT);i.currentNode=this.element;let o=t.direction===1,r=o?i.nextNode():i.previousNode();if(!r)throw e;return{node:r,offset:o?0:r.data.length}}else throw e}}static fromCharOffset(t,e){switch(t.nodeType){case Node.TEXT_NODE:return n.fromPoint(t,e);case Node.ELEMENT_NODE:return new n(t,e);default:throw new Error("Node is not an element or text node")}}static fromPoint(t,e){switch(t.nodeType){case Node.TEXT_NODE:{if(e<0||e>t.data.length)throw new Error("Text node offset is out of range");if(!t.parentElement)throw new Error("Text node has no parent");let i=Pr(t)+e;return new n(t.parentElement,i)}case Node.ELEMENT_NODE:{if(e<0||e>t.childNodes.length)throw new Error("Child node offset is out of range");let i=0;for(let o=0;o<e;o++)i+=Fr(t.childNodes[o]);return new n(t,i)}default:throw new Error("Point is not in an element or text node")}}},_e=class n{constructor(t,e){this.start=t,this.end=e}relativeTo(t){return new n(this.start.relativeTo(t),this.end.relativeTo(t))}toRange(){let t,e;this.start.element===this.end.element&&this.start.offset<=this.end.offset?[t,e]=xr(this.start.element,this.start.offset,this.end.offset):(t=this.start.resolve({direction:1}),e=this.end.resolve({direction:2}));let i=new Range;return i.setStart(t.node,t.offset),i.setEnd(e.node,e.offset),i}static fromRange(t){let e=ye.fromPoint(t.startContainer,t.startOffset),i=ye.fromPoint(t.endContainer,t.endOffset);return new n(e,i)}static fromOffsets(t,e,i){return new n(new ye(t,e),new ye(t,i))}static trimmedRange(t){return Er(n.fromRange(t).toRange())}};var Wo=class n{constructor(t,e,i){this.root=t,this.start=e,this.end=i}static fromRange(t,e){let i=_e.fromRange(e).relativeTo(t);return new n(t,i.start.offset,i.end.offset)}static fromSelector(t,e){return new n(t,e.start,e.end)}toSelector(){return{type:"TextPositionSelector",start:this.start,end:this.end}}toRange(){return _e.fromOffsets(this.root,this.start,this.end).toRange()}},bi=class n{constructor(t,e,i={}){this.root=t,this.exact=e,this.context=i}static fromRange(t,e){let i=t.textContent,o=_e.fromRange(e).relativeTo(t),r=o.start.offset,s=o.end.offset,a=32;return new n(t,i.slice(r,s),{prefix:i.slice(Math.max(0,r-a),r),suffix:i.slice(s,Math.min(i.length,s+a))})}static fromSelector(t,e){let{prefix:i,suffix:o}=e;return new n(t,e.exact,{prefix:i,suffix:o})}toSelector(){return{type:"TextQuoteSelector",exact:this.exact,prefix:this.context.prefix,suffix:this.context.suffix}}toRange(t={}){return this.toPositionAnchor(t).toRange()}toPositionAnchor(t={}){let e=this.root.textContent,i=Rr(e,this.exact,{...this.context,hint:t.hint});if(!i)throw new Error("Quote not found");return new Wo(this.root,i.start,i.end)}};function Yl(n){let t=n.tagName.toUpperCase();return t==="IMG"||t==="VIDEO"||t==="AUDIO"||t==="IFRAME"||t==="OBJECT"||t==="EMBED"||t==="CANVAS"}function kr(n,t){let e=t&&yt(t),i=null;if(e)try{i=n.querySelector(e)}catch(o){console.warn(`Invalid cssSelector: ${e}`,o)}return i??n.body??n.documentElement}function Tr(n,t){let e;try{e=n.querySelector(t.cssSelector)}catch(o){return console.error(`Invalid domRange cssSelector: ${t.cssSelector}`,o),null}if(!e)return console.error(`Can't resolve domRange cssSelector: ${t.cssSelector}`),null;let i=0;for(let o of e.childNodes)if(o.nodeType===Node.TEXT_NODE){if(i===t.textNodeIndex)return{node:o,offset:t.charOffset};i++}return console.error(`Can't resolve domRange textNodeIndex ${t.textNodeIndex} for selector: ${t.cssSelector}`),null}function be(n,t){try{let e=t.locations,i=t.text;if(e){let o=So(e);if(o){let r=Tr(n,o.start),s=o.end?Tr(n,o.end):r;if(r&&s)try{let a=n.createRange();return r.offset!==void 0?a.setStart(r.node,r.offset):a.setStartBefore(r.node),s.offset!==void 0?a.setEnd(s.node,s.offset):a.setEndBefore(s.node),a}catch(a){console.warn("Invalid domRange, falling back:",a)}}}if(e){let o=yo(e);if(o){let r=kr(n,e),s=fo(o,n,r);if(s.length>0)return s[0]}}if(i&&i.highlight){let o=kr(n,e),r=new bi(o,i.highlight,{prefix:i.before,suffix:i.after});try{return r.toRange()}catch{return console.warn("Quote not found:",r),null}}if(e){let o=null;if(!o&&yt(e)&&(o=n.querySelector(yt(e))),!o&&e.fragments){for(let r of e.fragments)if(o=n.getElementById(Et(r)),o)break}if(o){let r=n.createRange();return o.childNodes.length===0||Yl(o)?(r.selectNode(o),r):(r.setStartBefore(o),r.setEndAfter(o),r)}}}catch(e){console.error(e)}return null}var st=class{};var zr="readium-snapper-style",Bo="readium-navigation-lock-style",jo=class Be extends st{constructor(){super(...arguments),this.protected=!1,this.locked=!1,this.watchedRanges=[],this.watchedWithoutText=[],this.timelineEntries=new Map,this.cachedFragmentIds=[],this.sortedFragmentIds=[],this.cachedFragmentStarts=new Map}static inDomOrder(t,e,i){let o=t.get(e),r=t.get(i);return!o||!r?0:o.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}updateTimelineEntries(t,e){this.cachedFragmentIds=t,this.timelineEntries.clear(),this.cachedFragmentStarts.clear();for(let i of t){let o=e.document.getElementById(i);o&&this.timelineEntries.set(i,o)}this.sortedFragmentIds=Array.from(this.timelineEntries.keys()).sort((i,o)=>Be.inDomOrder(this.timelineEntries,i,o)),this.refreshFragmentStarts()}refreshFragmentStarts(){for(let[t,e]of this.timelineEntries)this.cachedFragmentStarts.set(t,this.fragmentStart(e))}fragmentStart(t){return this.rectStart(t.getBoundingClientRect())}currentScrollExtent(){return{pos:0,size:0}}rectStart(t){return 0}lineStart(t){return this.rectStart(t)}registerTextLayout(t,e,i){this.textLayoutComms=e,e.register("watch_text_layout",i,(o,r)=>{let s=Array.isArray(o)?o:[];this.watchedRanges=s.map(a=>Be.rangeOf(t,a)),this.watchedWithoutText=s.map(a=>!ut.deserialize(Array.isArray(a)?a[0]:a)?.highlight),t.requestAnimationFrame(()=>this.sendTextLayout(!0)),r(!0)})}registerNavigationLock(t,e,i){e.register("lock_navigation",i,(o,r)=>{if(this.locked=o===!0,t.document.getElementById(Bo)?.remove(),this.locked){let s=t.document.createElement("style");s.dataset.readium="true",s.id=Bo,s.textContent=`
                :root {
                    overflow: hidden !important;
                    touch-action: none !important;
                }`,t.document.head.appendChild(s)}r(!0)})}unlockNavigation(t){this.locked=!1,t.document.getElementById(Bo)?.remove()}unwatchTextLayout(){this.watchedRanges=[],this.watchedWithoutText=[],this.textLayoutComms=void 0}sendTextLayout(t=!1){if(!this.textLayoutComms?.ready||this.watchedRanges.length===0)return;let e={viewport:this.currentScrollExtent()};t&&(e.pieces=this.watchedRanges.map((i,o)=>{if(!i)return null;let r=this.lineStarts(i);return this.watchedWithoutText[o]?{...r,text:i.toString()}:r})),this.textLayoutComms.send("text_layout",e)}static rangeOf(t,e){let[i,o]=Array.isArray(e)?e:[e];return be(t.document,new I({href:t.location.href,type:"text/html",text:ut.deserialize(i),locations:o?new J({otherLocations:new Map([["cssSelector",o]])}):void 0}))??null}lineStarts(t){let e=t.startContainer.ownerDocument,i={offsets:[],starts:[]},o=e.createTreeWalker(t.commonAncestorContainer,NodeFilter.SHOW_TEXT),r=o.currentNode.nodeType===Node.TEXT_NODE?o.currentNode:o.nextNode(),s=0,a=!1;for(;r;r=o.nextNode()){if(!t.intersectsNode(r)){if(s>0)break;continue}let h=r.textContent??"",l=r===t.startContainer?t.startOffset:0,c=r===t.endContainer?t.endOffset:h.length;if(l>=c)continue;let d=[];for(let b=l;b<c;b++){d.push(s);let w=/\s/.test(h[b]);(!w||!a)&&s++,a=w}let m=b=>{let w=e.createRange();w.setStart(r,b),w.setEnd(r,b+1);let R=w.getClientRects()[0];return R&&(R.width||R.height)?Math.round(this.lineStart(R)):void 0},p=(b,w)=>{i.starts.length>0&&i.starts[i.starts.length-1]===w||(i.offsets.push(d[b-l]),i.starts.push(w))},u=(b,w,R,E)=>{if(w===E)return;if(R-b===1)return p(R,E);let P=b+R>>1,F=m(P);for(;F===void 0&&++P<R;)F=m(P);if(F===void 0)return p(R,E);u(b,w,P,F),u(P,F,R,E)},f=l,S=m(f);for(;S===void 0&&++f<c;)S=m(f);if(S===void 0)continue;let g=c-1,y=m(g);for(;y===void 0&&--g>f;)y=m(g);p(f,S),y!==void 0&&u(f,S,g,y)}return i}nearestPrecedingTimelineEntry(t){let e;for(let i of this.sortedFragmentIds){let o=this.timelineEntries.get(i),r=o.compareDocumentPosition(t);if(o===t||o.contains(t)||(r&Node.DOCUMENT_POSITION_FOLLOWING)!==0)e=i;else break}return e}fragmentFromGeometry(){for(let e of this.sortedFragmentIds){let i=this.timelineEntries.get(e);if(this.inCenterBand(i))return e}let t;for(let e of this.sortedFragmentIds){let i=this.timelineEntries.get(e);if(this.hasScrolledPast(i))t=e;else break}return t}firstFragmentIfReached(){let t=this.sortedFragmentIds[0];if(t===void 0)return;let e=this.timelineEntries.get(t);return this.hasScrolledPast(e)?t:void 0}currentTimelineFragment(){let{pos:t,size:e}=this.currentScrollExtent(),i=t+e/2,o;for(let r of this.sortedFragmentIds){let s=this.cachedFragmentStarts.get(r);if(s!==void 0)if(s<=i)o=r;else break}return o}sortedVisibleFragmentIds(){let{pos:t,size:e}=this.currentScrollExtent(),i=t+e,o=-1,r=-1;for(let s=0;s<this.sortedFragmentIds.length;s++){let a=this.cachedFragmentStarts.get(this.sortedFragmentIds[s]);a!==void 0&&(a<=t&&(o=s),a<i&&(r=s))}return o<0&&(o=0),r<o?[]:this.sortedFragmentIds.slice(o,r+1)}inCenterBand(t){return!1}buildStyles(){return`
        html, body {
            touch-action: manipulation;
            user-select: ${this.protected?"none":"auto"};
        }`}mount(t,e){let i=t.document.createElement("style");return i.dataset.readium="true",i.id=zr,i.textContent=this.buildStyles(),t.document.head.appendChild(i),e.register("protect",Be.moduleName,(o,r)=>{this.protected=!0,i.textContent=this.buildStyles(),r(!0)}),e.register("unprotect",Be.moduleName,(o,r)=>{this.protected=!1,i.textContent=this.buildStyles(),r(!0)}),e.log("Snapper Mounted"),!0}unmount(t,e){return t.document.getElementById(zr)?.remove(),this.timelineEntries.clear(),this.cachedFragmentIds=[],this.sortedFragmentIds=[],this.cachedFragmentStarts.clear(),e.log("Snapper Unmounted"),!0}};jo.moduleName="snapper",jo.CENTER_TOLERANCE=.01;var U=jo;function Or(n){return(n.document.documentElement.dir||n.document.body.dir).toLowerCase()==="rtl"}function Go(n,t){return n.getComputedStyle(t).direction==="rtl"}function Vo(n){return(n.getComputedStyle(n.document.documentElement).writingMode||n.getComputedStyle(n.document.body).writingMode)==="vertical-lr"}function $o(n){let t=n.getComputedStyle(n.document.documentElement).writingMode||n.getComputedStyle(n.document.body).writingMode;return t==="vertical-rl"||t==="vertical-lr"}var vi=2147483646;function Ft(n,t){let e=$o(n),i=e&&Vo(n),o=n.innerWidth,r=n.innerHeight,s=n.document.scrollingElement,a=s.scrollLeft,h=s.scrollTop,l=parseInt(n.getComputedStyle(n.document.documentElement).getPropertyValue("column-count")),c=t?.getBoundingClientRect(),d=c?-c.left:e&&!i?s.scrollWidth-o+a:a,m=c?-c.top:h;return{isVertical:e,isVertLR:i,viewportInlineSize:e?r:o,viewportBlockSize:e?o:r,pageInlineSize:e?r:o/(l||1),xDocOffset:d,yDocOffset:m,inlineScrollOffset:e?m:d,blockScrollOffset:e?d:m,inlineStart:p=>e?p.top:p.left,blockStart:p=>e?p.left:p.top,inlineSize:p=>e?p.height:p.width,blockSize:p=>e?p.width:p.height,applyPosition(p,u,f,S,g,y){p.style.position="absolute",p.style.zIndex=String(vi),e?(p.style.top=`${u*y}px`,p.style.left=`${f*y}px`,p.style.height=`${S*y}px`,p.style.width=`${g*y}px`):(p.style.left=`${u*y}px`,p.style.top=`${f*y}px`,p.style.width=`${S*y}px`,p.style.height=`${g*y}px`)},toRect(p,u,f,S){return e?new DOMRect(u,p,S,f):new DOMRect(p,u,f,S)}}}function Xo(n){return parseInt(n.getComputedStyle(n.document.documentElement).getPropertyValue("column-count"))}function Kl(n){let t=getComputedStyle(n),e=parseFloat(t.paddingTop||"0"),i=parseFloat(t.paddingBottom||"0");return n.clientHeight-e-i}function Yo(n){let t=Xo(n);if(!t)return!1;let e=n.document.querySelectorAll("div[id^='readium-virtual-page']");for(let h of e)h.remove();let i=e.length,o=n.document.scrollingElement.scrollWidth,r=n.visualViewport.width,s=Math.round(o/r*t)%t,a=t===1||s===0?0:t-s;if(a>0)for(let h=0;h<a;h++){let l=n.document.createElement("div");l.setAttribute("id",`readium-virtual-page-${h}`),l.dataset.readium="true",CSS.supports("break-before","column")?l.style.breakBefore="column":(CSS.supports("break-inside","avoid-column")&&(l.style.breakInside="avoid-column"),l.style.height=Kl(n.document.documentElement)+"px"),l.innerHTML="&#8203;",n.document.body.appendChild(l)}return i!==a}function ve(n){let t=n.document.createElement("style");t.appendChild(n.document.createTextNode("*{}")),n.document.body.appendChild(t),n.document.body.removeChild(t)}var wi=()=>typeof window.CSSTransformValue<"u",ql=new Set(["backgroundColor","textColor","linkColor","visitedColor","primaryColor","secondaryColor","selectionBackgroundColor","selectionTextColor","blendFilter","darkenFilter","invertFilter","invertGaiji"]),Lr=/--(?:USER|RS)__([\w-]+)/g;function Nr(n,t){let e=n??"",i=t??"",o=new Set;for(let r of e.matchAll(Lr))o.add(r[1]);for(let r of i.matchAll(Lr))o.add(r[1]);for(let r of o)if(!ql.has(r))return!0;return!1}function je(n){let t={},e=n.document.documentElement.style;for(let i in n.document.documentElement.style)Object.hasOwn(e,i)&&!Number.isNaN(Number.parseInt(i))&&(t[e[i]]=e.getPropertyValue(e[i]));return t}function Ri(n,t){let e=je(n);Object.keys(e).forEach(i=>{t.hasOwnProperty(i)||Kt(n,i)}),Object.entries(t).forEach(([i,o])=>{e[i]!==o&&Ot(n,i,o)})}function Ko(n,t){return n.document.documentElement.style.getPropertyValue(t)}function Ot(n,t,e){n.document.documentElement.style.setProperty(t,e)}function Kt(n,t){n.document.documentElement.style.removeProperty(t)}function Mr(n){return n<.5?2*n*n:-1+(4-2*n)*n}function T(n){let t=n.getSelection();t&&t.removeAllRanges()}var Jl=["a","area","audio","button","canvas","details","input","label","option","select","submit","textarea","video"],Zl=["dialog","radiogroup","radio","menu","menuitem"];function Ge(n){return Ql(n)?null:qo(n)?n:n.parentElement?Ge(n.parentElement):null}function Ql(n){return n?n.closest("[inert]")!==null||n.hasAttribute("disabled"):!0}function qo(n){return n?n.role&&Zl.includes(n.role)?!0:n.tagName.toLowerCase()==="iframe"?!1:n.tabIndex>=0?!0:Jl.includes(n.nodeName.toLowerCase())||n.hasAttribute("contenteditable")&&n.getAttribute("contenteditable")?.toLowerCase()!=="false":!1}function Lt(n,t){let e=Ar(n,n.document.body,t),i=n._readium_cssSelectorGenerator.getCssSelector(e,{selectors:["tag","id","class","nthchild","nthoftype","attribute"]});return new I({href:"#",type:"application/xhtml+xml",locations:new J({otherLocations:new Map([["cssSelector",i]])}),text:new ut({highlight:e.textContent||void 0})})}function Ar(n,t,e){for(var i=0;i<t.children.length;i++){let o=t.children[i];if(!ih(o)&&th(n,o,e))return eh(n,o)?o:Ar(n,o,e)}return t}function th(n,t,e){if(t===document.body||t===document.documentElement)return!0;if(!document||!document.documentElement||!document.body)return!1;let i=t.getBoundingClientRect();return e?i.bottom>0&&i.top<n.innerHeight:i.right>0&&i.left<n.innerWidth}function eh(n,t){let e=t.getBoundingClientRect();return e.top>=0&&e.left>=0&&e.bottom<=n.innerHeight&&e.right<=n.innerWidth}function ih(n){let t=getComputedStyle(n);if(t){let e=t.getPropertyValue("display");if(e!="block"&&e!="list-item"||t.getPropertyValue("opacity")==="0")return!0}return!1}var Dr={maxVelocity:200,minVariance:.01,historySize:20,minDirectionChanges:.2,maxConsistentScrolls:15},we={maxVelocity:200,minVariance:1e-5,historySize:100,minDirectionChanges:.1,maxConsistentScrolls:20},Ci={maxSelectionsPerSecond:500,minVariance:50,historySize:20},Ir={enabled:!0,maxSelectionPercent:.1,minThreshold:100,absoluteMaxChars:5e3,historySize:20};var vt=class{constructor(t={}){this.history=[],this.consistentScrollCount=0,this.options={...Dr,...t}}analyze(t,e,i){if(i<=0)return!1;let o=Math.abs(e)/i,r=Date.now();if(this.history.push({timestamp:r,direction:t,velocity:o,distance:Math.abs(e)}),this.history=this.history.filter(u=>r-u.timestamp<2e3).slice(-(this.options.historySize||20)),this.history.length<3)return!1;if(o>this.options.maxVelocity)return this.resetAfterDetection(),!0;let s=this.history.map(u=>u.velocity),a=this.history.map(u=>u.distance),h=s.reduce((u,f)=>u+f,0)/s.length,l=a.reduce((u,f)=>u+f,0)/a.length,c=s.reduce((u,f)=>u+Math.pow(f-h,2),0)/s.length,d=a.reduce((u,f)=>u+Math.pow(f-l,2),0)/a.length;if(c<this.options.minVariance&&d<l*.1){if(this.consistentScrollCount++,this.consistentScrollCount>=(this.options.maxConsistentScrolls||10))return this.resetAfterDetection(),!0}else this.consistentScrollCount=Math.max(0,this.consistentScrollCount-1);let m=0,p=this.history[0].direction;for(let u=1;u<this.history.length;u++)this.history[u].direction!==p&&(m++,p=this.history[u].direction);return m/this.history.length>(this.options.minDirectionChanges||.3)?(this.resetAfterDetection(),!0):!1}resetAfterDetection(){this.history=this.history.slice(-3),this.consistentScrollCount=0}clear(){this.history=[],this.consistentScrollCount=0}};var Ur="readium-column-snapper-style",oh=200,Hr=class Y extends U{constructor(){super(...arguments),this.isSnapProtectionEnabled=!1,this.patternAnalyzer=null,this.lastTurnTime=0,this.rtl=!1,this.shakeTimeout=0,this.snappingCancelled=!1,this.alreadyScrollLeft=0,this.overscroll=0,this.cachedScrollWidth=0,this.touchState=0,this.startingX=void 0,this.endingX=void 0,this.onTouchStarter=this.onTouchStart.bind(this),this.onTouchEnder=this.onTouchEnd.bind(this),this.onWidthChanger=this.onWidthChange.bind(this),this.onTouchMover=this.onTouchMove.bind(this)}doc(){return this.wnd.document.scrollingElement}scrollOffset(){let t=this.doc().scrollLeft;return t!==0?t:this.alreadyScrollLeft}snapOffset(t){let e=t+(this.rtl?-1:1);return e-e%this.wnd.innerWidth}snapNormOffset(t){let e=t+1;return e-e%this.wnd.innerWidth}normScroll(){let t=this.doc().scrollLeft||(this.doc().style.transform?this.alreadyScrollLeft:0);return this.rtl?Math.abs(t):Math.max(0,this.wnd.scrollX>0?this.wnd.scrollX:t)}currentScrollExtent(){return{pos:this.normScroll(),size:this.wnd.innerWidth}}rectStart(t){return this.normScroll()+(this.rtl?this.wnd.innerWidth-t.right:t.left)}lineStart(t){let e=this.rectStart(t);return e-e%this.wnd.innerWidth}hasScrolledPast(t){let e=t.getBoundingClientRect();return this.rtl?e.left>=this.wnd.innerWidth:e.right<=0}currentTimelineFragment(){if(this.timelineEntries.size===0)return;let t=this.wnd.innerWidth,e;for(let i of this.sortedFragmentIds){let o=this.timelineEntries.get(i).getBoundingClientRect();if(this.rtl?o.right>0:o.left<t)e=i;else break}return e}sortedVisibleFragmentIds(){let t=this.wnd.innerWidth;return this.sortedFragmentIds.filter(e=>{let i=this.timelineEntries.get(e).getBoundingClientRect();return this.rtl?i.left<t&&i.right>0:i.right>0&&i.left<t})}reportProgress(t){let e=this.cachedScrollWidth,i=this.wnd.innerWidth,o=this.normScroll(),r=Math.max(1,e-i),s=Math.max(0,Math.min(1,o/r)),a=Math.max(0,Math.min(1,(o+i)/e));this.comms.send("progress",{start:s,end:a,fragmentId:t!==void 0?t:this.currentTimelineFragment(),visibleFragmentIds:this.sortedVisibleFragmentIds()}),this.sendTextLayout()}shake(){if(this.overscroll!==0||this.shakeTimeout!==0)return;let t=this.doc(),e=this.normScroll()<5,i=this.rtl?e?"readium-bounce-r":"readium-bounce-l":"readium-bounce-r";t.classList.add(i);let o=this.scrollOffset();this.shakeTimeout=this.wnd.setTimeout(()=>{t.classList.remove(i),this.shakeTimeout=0,this.doc().scrollLeft=o},150)}takeOverSnap(){this.snappingCancelled=!0,this.clearTouches();let t=this.doc();this.overscroll=t.style.transform?.length>12?parseFloat(t.style.transform.slice(12).split("px")[0]):0}snapCurrentOffset(t=!1,e=!1){let i=this.doc(),o=Xo(this.wnd),r=this.cachedScrollWidth-this.wnd.innerWidth,s=Math.min(Math.max(0,this.normScroll()),r),a=this.dragOffset(),h=this.rtl?-a:a,l=this.wnd.innerWidth/3*(h>0?2:1),c=Math.min(r,Math.max(0,this.snapNormOffset(s+l))),d=this.rtl?-c:c,m=this.rtl?-s:s,p=d>m?"right":"left";if(this.checkSuspiciousSnap(p,Math.abs(d-m)),t&&d!==m){this.snappingCancelled=!1;let u=(y,b,w,R)=>w>R?b:y+(b-y)*Mr(w/R),f=oh*o,S,g=y=>{if(this.snappingCancelled)return;S||(S=y);let b=y-S,w=u(this.overscroll,0,b,f),R=u(m,d,b,f);i.scrollLeft=R,this.overscroll!==0&&(wi()?i.attributeStyleMap.set("transform",new CSSTransformValue([new CSSTranslate(CSS.px(-w),CSS.px(0),CSS.px(0))])):i.style.transform=`translate3d(${-w}px, 0px, 0px)`),b<f?this.wnd.requestAnimationFrame(g):(this.clearTouches(),i.style.removeProperty("transform"),i.scrollLeft=d,e||this.reportProgress())};this.wnd.requestAnimationFrame(g)}else i.style.removeProperty("transform"),this.wnd.requestAnimationFrame(()=>{i.scrollLeft=d,this.clearTouches(),e||this.reportProgress()})}dragOffset(){return(this.startingX??0)-(this.endingX??0)}clearTouches(){this.startingX=void 0,this.endingX=void 0,this.overscroll=0}onTouchStart(t){if(t.stopPropagation(),!this.locked){switch(this.takeOverSnap(),t.touches.length){case 1:break;case 2:this.onTouchEnd(t);return;default:{this.onTouchEnd(t),this.comms.send("tap_more",t.touches.length);return}}this.startingX=t.touches[0].clientX,this.alreadyScrollLeft=this.doc().scrollLeft,this.touchState=1}}onTouchEnd(t){if(this.touchState===2){let e=this.dragOffset(),i=this.normScroll(),o=this.cachedScrollWidth-this.wnd.innerWidth,r=this.rtl?-e:e;this.cachedScrollWidth<=this.wnd.innerWidth?(this.reportProgress(),r>5&&this.comms.send("no_more",void 0),r<-5&&this.comms.send("no_less",void 0)):i<5&&r<5?(this.alreadyScrollLeft=0,this.comms.send("no_less",void 0)):o-i<5&&r>5&&(this.alreadyScrollLeft=this.rtl?-o:o,this.comms.send("no_more",void 0)),this.snapCurrentOffset(!0),this.comms.send("swipe",e)}this.touchState=0}onWidthChange(){this.cachedScrollWidth=this.doc().scrollWidth,this.comms.ready&&(this.snapCurrentOffset(),this.sendTextLayout(!0))}onTouchMove(t){if(this.touchState===0)return;this.touchState===1&&(this.touchState=2,T(this.wnd)),this.endingX=t.touches[0].clientX;let e=this.dragOffset(),i=this.alreadyScrollLeft+e,o=this.rtl?-(this.cachedScrollWidth-this.wnd.innerWidth):0,r=this.rtl?0:this.cachedScrollWidth-this.wnd.innerWidth;i<o?(this.overscroll=i,wi()?this.doc().attributeStyleMap.set("transform",new CSSTransformValue([new CSSTranslate(CSS.px(-i),CSS.px(0),CSS.px(0))])):this.doc().style.transform=`translate3d(${-i}px, 0px, 0px)`):i>r?(this.overscroll=i,wi()?this.doc().attributeStyleMap.set("transform",new CSSTransformValue([new CSSTranslate(CSS.px(-i),CSS.px(0),CSS.px(0))])):this.doc().style.transform=`translate3d(${-i}px, 0px, 0px)`):(this.overscroll=0,this.doc().style.removeProperty("transform"),this.doc().scrollLeft=i)}enableSnapProtection(){this.patternAnalyzer||(this.patternAnalyzer=new vt({maxVelocity:this.wnd.innerWidth,minVariance:.1,historySize:5,maxConsistentScrolls:3,minDirectionChanges:.3}),this.isSnapProtectionEnabled=!0,this.comms?.log("Snap protection enabled"))}checkSuspiciousSnap(t,e){if(!this.isSnapProtectionEnabled||!this.patternAnalyzer)return;let i=Date.now(),o=i-(this.lastTurnTime||i);this.lastTurnTime=i,this.patternAnalyzer.analyze(t,e,o)&&this.comms?.send("content_protection",{type:"suspicious_snapping",timestamp:Date.now(),event:null})}mount(t,e){if(this.wnd=t,this.comms=e,this.rtl=Or(t),!super.mount(t,e))return!1;t.navigator.epubReadingSystem&&(t.navigator.epubReadingSystem.layoutStyle="paginated");let i=t.document.createElement("style");i.dataset.readium="true",i.id=Ur,i.textContent=`
        @keyframes readium-bounce-l-animation {
            0%, 100% {transform: translate3d(0, 0, 0);}
            50% {transform: translate3d(-50px, 0, 0);}
        }

        @keyframes readium-bounce-r-animation {
            0%, 100% {transform: translate3d(0, 0, 0);}
            50% {transform: translate3d(50px, 0, 0);}
        }

        .readium-bounce-l {
            animation: readium-bounce-l-animation 150ms ease-out 1;
        }

        .readium-bounce-r {
            animation: readium-bounce-r-animation 150ms ease-out 1;
        }

        html {
            overflow: hidden;
        }

        body {
            -ms-overflow-style: none; /* for Internet Explorer, Edge */
        }

        * {
            scrollbar-width: none; /* for Firefox */
        }

        body::-webkit-scrollbar {
            display: none; /* for Chrome, Safari, and Opera */
        }
        `,t.document.head.appendChild(i),this.resizeObserver=new ResizeObserver(()=>{t.requestAnimationFrame(()=>{t&&Yo(t)}),this.onWidthChange()}),this.resizeObserver.observe(t.document.body),this.mutationObserver=new MutationObserver(s=>{for(let a of s)if(a.target===this.wnd.document.documentElement){let h=a.oldValue,l=a.target.getAttribute("style"),c=/transform\s*:\s*([^;]+)/,d=h?.match(c),m=l?.match(c);(!d&&!m&&Nr(h,l)||d&&!m||d&&m&&d[1]!==m[1])&&(t.requestAnimationFrame(()=>{t&&Yo(t)}),this.onWidthChange())}else t.requestAnimationFrame(()=>this.cachedScrollWidth=this.doc().scrollWidth)}),t.frameElement&&this.mutationObserver.observe(t.frameElement,{attributes:!0,attributeFilter:["style"]}),this.mutationObserver.observe(t.document,{attributes:!0,attributeFilter:["style"]}),this.mutationObserver.observe(t.document.documentElement,{attributes:!0,attributeFilter:["style"]}),e.register("scroll_protection",Y.moduleName,(s,a)=>{this.enableSnapProtection(),a(!0)});let o=s=>{let a=this.doc().scrollLeft;return this.doc().scrollLeft=this.snapOffset(s),a!==this.doc().scrollLeft},r=s=>{let a=this.doc().scrollLeft,h=this.snapNormOffset(Math.max(0,Math.min(this.cachedScrollWidth-t.innerWidth,s)));return this.doc().scrollLeft=-h,a!==this.doc().scrollLeft};return t.addEventListener("orientationchange",this.onWidthChanger),t.addEventListener("resize",this.onWidthChanger),t.requestAnimationFrame(()=>this.cachedScrollWidth=this.doc().scrollWidth),this.registerTextLayout(t,e,Y.moduleName),this.registerNavigationLock(t,e,Y.moduleName),e.register("go_progression",Y.moduleName,(s,a)=>{let h=s;if(h<0||h>1){e.send("error",{message:"go_progression must be given a position from 0.0 to 1.0"}),a(!1);return}this.wnd.requestAnimationFrame(()=>{this.cachedScrollWidth=this.doc().scrollWidth;let l=(this.cachedScrollWidth-t.innerWidth)*h;this.rtl?this.doc().scrollLeft=-this.snapNormOffset(l):this.doc().scrollLeft=this.snapOffset(l),this.reportProgress(),T(this.wnd),a(!0)})}),e.register("go_id",Y.moduleName,(s,a)=>{let h=t.document.getElementById(s);if(!h){a(!1);return}this.wnd.requestAnimationFrame(()=>{this.rtl?this.doc().scrollLeft=-this.snapNormOffset(this.rectStart(h.getBoundingClientRect())):this.doc().scrollLeft=this.snapOffset(h.getBoundingClientRect().left+t.scrollX);let l=s;this.reportProgress(this.timelineEntries.has(l)?l:this.nearestPrecedingTimelineEntry(h)),T(this.wnd),a(!0)})}),e.register("go_text",Y.moduleName,(s,a)=>{let h=U.rangeOf(t,s);if(!h){a(!1);return}this.wnd.requestAnimationFrame(()=>{this.rtl?this.doc().scrollLeft=-this.snapNormOffset(this.rectStart(h.getBoundingClientRect())):this.doc().scrollLeft=this.snapOffset(h.getBoundingClientRect().left+t.scrollX),this.reportProgress(this.nearestPrecedingTimelineEntry(h.startContainer)),T(this.wnd),a(!0)})}),e.register("go_end",Y.moduleName,(s,a)=>{this.wnd.requestAnimationFrame(()=>{this.cachedScrollWidth=this.doc().scrollWidth;let h;if(this.rtl?h=-this.snapNormOffset(this.cachedScrollWidth-t.innerWidth):h=this.snapOffset(this.cachedScrollWidth),this.doc().scrollLeft===h)return a(!1);this.doc().scrollLeft=h,this.reportProgress(this.sortedFragmentIds[this.sortedFragmentIds.length-1]),T(this.wnd),a(!0)})}),e.register("go_start",Y.moduleName,(s,a)=>{this.wnd.requestAnimationFrame(()=>{if(this.doc().scrollLeft===0)return a(!1);this.doc().scrollLeft=0,this.reportProgress(this.firstFragmentIfReached()),T(this.wnd),a(!0)})}),e.register("go_prev",Y.moduleName,(s,a)=>{this.wnd.requestAnimationFrame(()=>{this.cachedScrollWidth=this.doc().scrollWidth;let h;this.rtl?h=r(this.normScroll()-t.innerWidth):h=o(t.scrollX-t.innerWidth),this.reportProgress(),h&&(T(this.wnd),this.checkSuspiciousSnap("left",this.wnd.innerWidth)),a(h)})}),e.register("go_next",Y.moduleName,(s,a)=>{this.wnd.requestAnimationFrame(()=>{this.cachedScrollWidth=this.doc().scrollWidth;let h;this.rtl?h=r(this.normScroll()+t.innerWidth):h=o(t.scrollX+t.innerWidth),this.reportProgress(),h&&(T(this.wnd),this.checkSuspiciousSnap("right",this.wnd.innerWidth)),a(h)})}),e.register("unfocus",Y.moduleName,(s,a)=>{this.snappingCancelled=!0,T(this.wnd),a(!0)}),e.register("shake",Y.moduleName,(s,a)=>{this.shake(),a(!0)}),e.register("focus",Y.moduleName,(s,a)=>{this.wnd.requestAnimationFrame(()=>{this.cachedScrollWidth=this.doc().scrollWidth,this.snapCurrentOffset(!1,!0),this.reportProgress(),a(!0)})}),e.register("first_visible_locator",Y.moduleName,(s,a)=>{let h=Lt(t,!1);this.comms.send("first_visible_locator",h.serialize()),a(!0)}),e.register("timeline_entries",Y.moduleName,(s,a)=>{this.updateTimelineEntries(Array.isArray(s)?s:[],t),t.requestAnimationFrame(()=>this.reportProgress()),a(!0)}),t.addEventListener("touchstart",this.onTouchStarter,{passive:!0}),t.addEventListener("touchend",this.onTouchEnder,{passive:!0}),t.addEventListener("touchmove",this.onTouchMover,{passive:!0}),t.document.addEventListener("touchstart",()=>{}),e.log("ColumnSnapper Mounted"),!0}unmount(t,e){return this.snappingCancelled=!0,e.unregisterAll(Y.moduleName),this.unwatchTextLayout(),this.unlockNavigation(t),this.resizeObserver.disconnect(),this.mutationObserver.disconnect(),this.patternAnalyzer&&(this.patternAnalyzer.clear(),this.patternAnalyzer=null,this.isSnapProtectionEnabled=!1),t.removeEventListener("touchstart",this.onTouchStarter),t.removeEventListener("touchend",this.onTouchEnder),t.removeEventListener("touchmove",this.onTouchMover),t.removeEventListener("orientationchange",this.onWidthChanger),t.removeEventListener("resize",this.onWidthChanger),t.document.getElementById(Ur)?.remove(),this.timelineEntries.clear(),e.log("ColumnSnapper Unmounted"),super.unmount(t,e)}};Hr.moduleName="column_snapper";var Wr=Hr;var Br="readium-scroll-snapper-style",jr=class Z extends U{constructor(){super(...arguments),this.patternAnalyzer=null,this.lastScrollTime=0,this.isScrollProtectionEnabled=!1,this.initialScrollHandled=!1,this.isScrolling=!1,this.lastScrollTop=0,this.isResizing=!1,this.resizeDebounce=null,this.handleScroll=t=>{if(this.comms.ready&&!this.isResizing){if(!this.initialScrollHandled){this.lastScrollTop=this.doc().scrollTop,this.initialScrollHandled=!0,this.reportProgress();return}this.isScrolling||(this.isScrolling=!0,this.wnd.requestAnimationFrame(()=>{this.reportProgress();let e=this.doc().scrollTop,i=e-this.lastScrollTop;if(this.lastScrollTop=e,this.isScrollProtectionEnabled&&Math.abs(i)>5){let o=Date.now(),r=o-(this.lastScrollTime||o);if(this.patternAnalyzer&&this.patternAnalyzer.analyze(i>0?"down":"up",Math.abs(i),r)){let s=t.target&&"tagName"in t.target?{tagName:t.target.tagName}:null;this.comms?.send("content_protection",{type:"suspicious_scrolling",timestamp:Date.now(),scrollDelta:i,scrollDirection:i>0?"down":"up",targetElement:s})}this.lastScrollTime=o}this.comms.send("scroll",i),this.isScrolling=!1}))}}}doc(){return this.wnd.document.scrollingElement}hasScrolledPast(t){let e=this.wnd.innerHeight/2;return t.getBoundingClientRect().top<=e+this.wnd.innerHeight*U.CENTER_TOLERANCE}inCenterBand(t){let e=t.getBoundingClientRect(),i=this.wnd.innerHeight/2,o=this.wnd.innerHeight*U.CENTER_TOLERANCE,r=i-o,s=i+o;return e.height===0?e.top<=s&&e.top>=r:Math.max(0,Math.min(e.bottom,s)-Math.max(e.top,r))/e.height>=U.CENTER_TOLERANCE}currentScrollExtent(){return{pos:this.doc().scrollTop,size:this.wnd.innerHeight}}rectStart(t){return t.top+this.doc().scrollTop}reportProgress(t){if(!this.comms.ready)return;let e=Math.ceil(this.doc().scrollTop),i=this.doc().scrollHeight,o=this.wnd.innerHeight,r=Math.max(0,Math.min(1,e/i)),s=Math.max(0,Math.min(1,(e+o)/i));this.comms.send("progress",{start:r,end:s,fragmentId:t!==void 0?t:this.currentTimelineFragment(),visibleFragmentIds:this.sortedVisibleFragmentIds()}),this.sendTextLayout()}enableScrollProtection(){this.patternAnalyzer||(this.patternAnalyzer=new vt(we),this.isScrollProtectionEnabled=!0,this.comms?.log("Scroll protection enabled"))}mount(t,e){this.wnd=t,this.comms=e,this.initialScrollHandled=!1,this.lastScrollTop=0,this.isResizing=!1,this.resizeDebounce&&(this.wnd.clearTimeout(this.resizeDebounce),this.resizeDebounce=null),t.navigator.epubReadingSystem&&(t.navigator.epubReadingSystem.layoutStyle="scrolling");let i=t.document.createElement("style");return i.dataset.readium="true",i.id=Br,i.textContent=`
        * {
            scrollbar-width: none; /* for Firefox */
        }

        body::-webkit-scrollbar {
            display: none; /* for Chrome, Safari, and Opera */
        }
        `,t.document.head.appendChild(i),this.resizeObserver=new ResizeObserver(()=>{this.resizeDebounce&&this.wnd.clearTimeout(this.resizeDebounce),this.isResizing=!0,this.resizeDebounce=this.wnd.setTimeout(()=>{this.isResizing=!1,this.resizeDebounce=null,this.refreshFragmentStarts(),this.reportProgress(),this.sendTextLayout(!0)},50)}),this.resizeObserver.observe(t.document.body),t.addEventListener("scroll",this.handleScroll,{passive:!0}),e.register("force_webkit_recalc",Z.moduleName,()=>{ve(this.wnd);let o=this.doc().scrollTop;o>1?this.doc().scrollTop=o-1:this.doc().scrollTop=o+1,this.doc().scrollTop=o}),this.registerTextLayout(t,e,Z.moduleName),this.registerNavigationLock(t,e,Z.moduleName),e.register("go_progression",Z.moduleName,(o,r)=>{let s=o;if(s<0||s>1){e.send("error",{message:"go_progression must be given a position from 0.0 to 1.0"}),r(!1);return}this.wnd.requestAnimationFrame(()=>{this.doc().scrollTop=this.doc().offsetHeight*s,this.reportProgress(this.fragmentFromGeometry()),T(this.wnd),r(!0)})}),e.register("go_id",Z.moduleName,(o,r)=>{let s=t.document.getElementById(o);if(!s){r(!1);return}this.wnd.requestAnimationFrame(()=>{this.doc().scrollTop=s.getBoundingClientRect().top+t.scrollY-t.innerHeight/2;let a=o;this.reportProgress(this.timelineEntries.has(a)?a:this.nearestPrecedingTimelineEntry(s)),T(this.wnd),r(!0)})}),e.register("go_text",Z.moduleName,(o,r)=>{let s=U.rangeOf(t,o);if(!s){r(!1);return}this.wnd.requestAnimationFrame(()=>{this.doc().scrollTop=s.getBoundingClientRect().top+t.scrollY-t.innerHeight/2,this.reportProgress(this.nearestPrecedingTimelineEntry(s.startContainer)),T(this.wnd),r(!0)})}),e.register("go_start",Z.moduleName,(o,r)=>{if(this.doc().scrollTop===0)return r(!1);this.doc().scrollTop=0,this.reportProgress(this.firstFragmentIfReached()),r(!0)}),e.register("go_end",Z.moduleName,(o,r)=>{if(this.doc().scrollTop===this.doc().scrollHeight-this.doc().offsetHeight)return r(!1);this.doc().scrollTop=this.doc().scrollHeight-this.doc().offsetHeight,this.reportProgress(this.sortedFragmentIds[this.sortedFragmentIds.length-1]),r(!0)}),e.register("unfocus",Z.moduleName,(o,r)=>{T(this.wnd),r(!0)}),e.register("scroll_protection",Z.moduleName,(o,r)=>{this.enableScrollProtection(),r(!0)}),e.register(["go_next","go_prev"],Z.moduleName,(o,r)=>r(!1)),e.register("focus",Z.moduleName,(o,r)=>{this.reportProgress(),r(!0)}),e.register("first_visible_locator",Z.moduleName,(o,r)=>{let s=Lt(t,!0);this.comms.send("first_visible_locator",s.serialize()),r(!0)}),e.register("timeline_entries",Z.moduleName,(o,r)=>{this.updateTimelineEntries(Array.isArray(o)?o:[],t),r(!0)}),e.log("ScrollSnapper Mounted"),!0}unmount(t,e){return e.unregisterAll(Z.moduleName),this.unwatchTextLayout(),this.unlockNavigation(t),this.resizeObserver.disconnect(),this.handleScroll&&t.removeEventListener("scroll",this.handleScroll),t.document.getElementById(Br)?.remove(),this.timelineEntries.clear(),this.cachedFragmentIds=[],this.sortedFragmentIds=[],this.cachedFragmentStarts.clear(),this.patternAnalyzer&&(this.patternAnalyzer.clear(),this.patternAnalyzer=null,this.isScrollProtectionEnabled=!1),e.log("ScrollSnapper Unmounted"),!0}};jr.moduleName="scroll_snapper";var Gr=jr;var Vr=class Q extends U{constructor(){super(...arguments),this.patternAnalyzer=null,this.lastScrollTime=0,this.isScrollProtectionEnabled=!1,this.initialScrollHandled=!1,this.isScrolling=!1,this.lastScrollTop=0,this.isResizing=!1,this.resizeDebounce=null,this.handleScroll=t=>{if(this.comms.ready&&!this.isResizing){if(!this.initialScrollHandled){this.lastScrollTop=this.doc().scrollTop,this.initialScrollHandled=!0,this.reportProgress();return}this.isScrolling||(this.isScrolling=!0,this.wnd.requestAnimationFrame(()=>{this.reportProgress();let e=this.doc().scrollTop,i=e-this.lastScrollTop;if(this.lastScrollTop=e,this.isScrollProtectionEnabled&&Math.abs(i)>5){let o=Date.now(),r=o-(this.lastScrollTime||o);if(this.patternAnalyzer&&this.patternAnalyzer.analyze(i>0?"down":"up",Math.abs(i),r)){let s=t.target&&"tagName"in t.target?{tagName:t.target.tagName}:null;this.comms?.send("content_protection",{type:"suspicious_scrolling",timestamp:Date.now(),scrollDelta:i,scrollDirection:i>0?"down":"up",targetElement:s})}this.lastScrollTime=o}this.comms.send("scroll",i),this.isScrolling=!1}))}}}doc(){return this.wnd.document.scrollingElement}hasScrolledPast(t){let e=this.wnd.innerHeight/2;return t.getBoundingClientRect().top<=e+this.wnd.innerHeight*U.CENTER_TOLERANCE}inCenterBand(t){let e=t.getBoundingClientRect(),i=this.wnd.innerHeight/2,o=this.wnd.innerHeight*U.CENTER_TOLERANCE,r=i-o,s=i+o;return e.height===0?e.top<=s&&e.top>=r:Math.max(0,Math.min(e.bottom,s)-Math.max(e.top,r))/e.height>=U.CENTER_TOLERANCE}currentScrollExtent(){return{pos:this.doc().scrollTop,size:this.wnd.innerHeight}}rectStart(t){return t.top+this.doc().scrollTop}reportProgress(t){if(!this.comms.ready)return;let e=Math.ceil(this.doc().scrollTop),i=this.doc().scrollHeight,o=this.wnd.innerHeight,r=Math.max(0,Math.min(1,e/i)),s=Math.max(0,Math.min(1,(e+o)/i));this.comms.send("progress",{start:r,end:s,fragmentId:t!==void 0?t:this.currentTimelineFragment(),visibleFragmentIds:this.sortedVisibleFragmentIds()}),this.sendTextLayout()}enableScrollProtection(){this.patternAnalyzer||(this.patternAnalyzer=new vt(we),this.isScrollProtectionEnabled=!0,this.comms?.log("Scroll protection enabled"))}mount(t,e){return this.wnd=t,this.comms=e,this.initialScrollHandled=!1,this.lastScrollTop=0,this.isResizing=!1,this.resizeDebounce&&(this.wnd.clearTimeout(this.resizeDebounce),this.resizeDebounce=null),this.resizeObserver=new ResizeObserver(()=>{this.resizeDebounce&&this.wnd.clearTimeout(this.resizeDebounce),this.isResizing=!0,this.resizeDebounce=this.wnd.setTimeout(()=>{this.isResizing=!1,this.resizeDebounce=null,this.refreshFragmentStarts(),this.reportProgress(),this.sendTextLayout(!0)},50)}),this.resizeObserver.observe(t.document.body),t.addEventListener("scroll",this.handleScroll,{passive:!0}),e.register("force_webkit_recalc",Q.moduleName,()=>{ve(this.wnd);let i=this.doc().scrollTop;i>1?this.doc().scrollTop=i-1:this.doc().scrollTop=i+1,this.doc().scrollTop=i}),this.registerTextLayout(t,e,Q.moduleName),this.registerNavigationLock(t,e,Q.moduleName),e.register("go_progression",Q.moduleName,(i,o)=>{let r=i;if(r<0||r>1){e.send("error",{message:"go_progression must be given a position from 0.0 to 1.0"}),o(!1);return}this.wnd.requestAnimationFrame(()=>{this.doc().scrollTop=this.doc().offsetHeight*r,this.reportProgress(this.fragmentFromGeometry()),T(this.wnd),o(!0)})}),e.register("go_id",Q.moduleName,(i,o)=>{let r=t.document.getElementById(i);if(!r){o(!1);return}this.wnd.requestAnimationFrame(()=>{this.doc().scrollTop=r.getBoundingClientRect().top+t.scrollY-t.innerHeight/2;let s=i;this.reportProgress(this.timelineEntries.has(s)?s:this.nearestPrecedingTimelineEntry(r)),T(this.wnd),o(!0)})}),e.register("go_text",Q.moduleName,(i,o)=>{let r=U.rangeOf(t,i);if(!r){o(!1);return}this.wnd.requestAnimationFrame(()=>{this.doc().scrollTop=r.getBoundingClientRect().top+t.scrollY-t.innerHeight/2,this.reportProgress(this.nearestPrecedingTimelineEntry(r.startContainer)),T(this.wnd),o(!0)})}),e.register("go_start",Q.moduleName,(i,o)=>{if(this.doc().scrollTop===0)return o(!1);this.doc().scrollTop=0,this.reportProgress(this.firstFragmentIfReached()),o(!0)}),e.register("go_end",Q.moduleName,(i,o)=>{if(this.doc().scrollTop===this.doc().scrollHeight-this.doc().offsetHeight)return o(!1);this.doc().scrollTop=this.doc().scrollHeight-this.doc().offsetHeight,this.reportProgress(this.sortedFragmentIds[this.sortedFragmentIds.length-1]),o(!0)}),e.register("unfocus",Q.moduleName,(i,o)=>{T(this.wnd),o(!0)}),e.register("scroll_protection",Q.moduleName,(i,o)=>{this.enableScrollProtection(),o(!0)}),e.register(["go_next","go_prev"],Q.moduleName,(i,o)=>o(!1)),e.register("focus",Q.moduleName,(i,o)=>{this.reportProgress(),o(!0)}),e.register("first_visible_locator",Q.moduleName,(i,o)=>{let r=Lt(t,!0);e.send("first_visible_locator",r.serialize()),o(!0)}),e.register("timeline_entries",Q.moduleName,(i,o)=>{this.updateTimelineEntries(Array.isArray(i)?i:[],t),o(!0)}),e.log("WebPubSnapper Mounted"),!0}unmount(t,e){return e.unregisterAll(Q.moduleName),this.unwatchTextLayout(),this.unlockNavigation(t),this.resizeObserver.disconnect(),this.handleScroll&&t.removeEventListener("scroll",this.handleScroll),this.patternAnalyzer&&(this.patternAnalyzer.clear(),this.patternAnalyzer=null,this.isScrollProtectionEnabled=!1),this.timelineEntries.clear(),this.cachedFragmentIds=[],this.sortedFragmentIds=[],this.cachedFragmentStarts.clear(),e.log("WebPubSnapper Unmounted"),!0}};Vr.moduleName="webpub_snapper";var $r=Vr;var Yr=["heading1","heading2","heading3","heading4","heading5","heading6"],Ei={"doc-abstract":"abstract","doc-acknowledgments":"acknowledgments","doc-afterword":"afterword","doc-appendix":"appendix",article:"article","doc-backlink":"backlink","doc-biblioentry":"listItem","doc-bibliography":"bibliography","doc-biblioref":"biblioref",blockquote:"blockquote",caption:"caption",cell:"cell","doc-chapter":"chapter","doc-colophon":"colophon",columnheader:"columnheader",complementary:"complementary","doc-conclusion":"conclusion","doc-cover":"cover","doc-credit":"credit","doc-credits":"credits","doc-dedication":"dedication",definition:"definition","doc-endnote":"footnote","doc-endnotes":"endnotes","doc-epigraph":"epigraph","doc-epilogue":"epilogue","doc-errata":"errata","doc-example":"example",figure:"figure","doc-footnote":"footnote","doc-foreword":"foreword","doc-glossary":"glossary","doc-glossref":"glossref",img:"image",image:"image","doc-index":"index","doc-introduction":"introduction",list:"list",listitem:"listItem",main:"main",math:"math",navigation:"navigation","doc-noteref":"noteref","doc-notice":"notice","doc-pagebreak":"pagebreak","doc-pagelist":"pagelist",paragraph:"paragraph","doc-part":"part","doc-preface":"preface","doc-prologue":"prologue","doc-pullquote":"pullquote",grid:"table",gridcell:"cell",presentation:"presentation",none:"presentation","doc-qna":"qna",qna:"qna",region:"region",row:"row",rowheader:"rowheader",separator:"separator","doc-subtitle":"subtitle",table:"table",term:"term","doc-tip":"tip","doc-toc":"toc"},nh={abstract:"abstract",acknowledgments:"acknowledgments",afterword:"afterword",appendix:"appendix",aside:"aside",backlink:"backlink",balloon:"bubble",biblioentry:"listItem",bibliography:"bibliography",biblioref:"biblioref","table-cell":"cell",chapter:"chapter",colophon:"colophon",conclusion:"conclusion",cover:"cover",credit:"credit",credits:"credits",dedication:"dedication",description:"description",glossdef:"definition",endnote:"footnote",endnotes:"endnotes",rearnote:"footnote",rearnotes:"endnotes",epigraph:"epigraph",epilogue:"epilogue",errata:"errata",example:"example",figure:"figure",footnote:"footnote",foreword:"foreword",glossary:"glossary",glossref:"glossref",index:"index",introduction:"introduction",landmarks:"landmarks",list:"list","list-item":"listItem",loa:"loa",loi:"loi",lot:"lot",lov:"lov",noteref:"noteref",notice:"notice",pagebreak:"pagebreak","page-list":"pagelist",panel:"panel","panel-group":"panelGroup",pagelist:"pagelist",part:"part",preface:"preface",prologue:"prologue",pullquote:"pullquote",qna:"qna","sound-area":"sound","table-row":"row",subtitle:"subtitle",table:"table",glossterm:"term",tip:"tip",toc:"toc"},rh={abbr:"abbreviation",acronym:"abbreviation",article:"article",aside:"aside",audio:"audio",blockquote:"blockquote",caption:"caption",figcaption:"caption",td:"cell",dd:"definition",details:"details",figure:"figure",header:"header",h1:"heading1",h2:"heading2",h3:"heading3",h4:"heading4",h5:"heading5",h6:"heading6",img:"image",ul:"list",ol:"list",li:"listItem",main:"main",math:"math",nav:"navigation",p:"paragraph",pre:"preformatted",tr:"row",section:"section",hr:"separator",summary:"summary",table:"table",thead:"tableHead",tfoot:"tableFooter",dfn:"term",dt:"term",video:"video",svg:"image"},Np=new Set(["abbreviation","abstract","acknowledgments","afterword","bibliography","body","bubble","caption","cell","chapter","colophon","columnheader","conclusion","cover","credit","credits","dedication","definition","description","endnotes","epigraph","epilogue","errata","footnote","foreword","glossary",...Yr,"index","introduction","landmarks","listItem","loa","loi","lot","lov","main","pagelist","panel","paragraph","preface","prologue","pullquote","row","rowheader","sound","subtitle","summary","tableBody","tableFooter","tableHead","term","toc"]),Pi=new Set(["thead","tbody","tfoot"]),sh=new Set([...Pi,"tr","td","th"]),ah=new Set([...Pi,"tr"]);function Kr(n){return(n.getAttribute("role")??"").toLowerCase().split(/\s+/).filter(Boolean)}var lh=new Set(["heading","rowgroup","treegrid"]);function Jo(n){return Kr(n).find(t=>lh.has(t)||Object.hasOwn(Ei,t))}function qr(n){return n!==void 0&&Ei[n]==="presentation"}function Jr(n){return qr(Jo(n))?!["aria-label","aria-labelledby","aria-describedby","aria-description","aria-details"].some(t=>n.hasAttribute(t)):!1}function Xr(n){return Kr(n).length>0}function hh(n,t){if(!sh.has(t)||Xr(n))return!1;for(let e=n.parentElement;e;e=e.parentElement){let i=e.tagName.toLowerCase();if(i!=="table"&&!ah.has(i))return!1;if(Jr(e))return!0;if(i==="table"||Xr(e))return!1}return!1}function Ve(n,t){return Jo(n)===t}function Zr(n){return n.tagName.toLowerCase()==="table"||Ve(n,"table")||Ve(n,"grid")||Ve(n,"treegrid")}function ch(n){return n.tagName.toLowerCase()==="tr"||Ve(n,"row")}function dh(n){return Pi.has(n.tagName.toLowerCase())||Ve(n,"rowgroup")}function mh(n,t){for(let e=n.parentElement;e;e=e.parentElement)if(t(e))return e;return null}function uh(n,t){return n.ownerDocument.createTreeWalker(n,NodeFilter.SHOW_ELEMENT,{acceptNode:e=>{let i=e;return t&&(Zr(i)||dh(i))?NodeFilter.FILTER_REJECT:ch(i)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}})}function ph(n){let t=mh(n,Zr);return!!t&&uh(t,!1).nextNode()===n}function gh(n){let t=[],e=Jr(n),i=Jo(n);if(i==="heading"){let r=2,s=parseInt(n.getAttribute("aria-level")??"",10);Number.isFinite(s)&&s>=1&&(r=Math.min(s,6)),t.push(Yr[r-1])}else i&&Object.hasOwn(Ei,i)&&!qr(i)&&t.push(Ei[i]);let o=n.getAttribute("epub:type");if(o)for(let r of o.split(/\s+/).filter(Boolean)){let s=nh[r];s&&t.push(s)}return{attrRoles:t,presentational:e}}function Fi(n){let t=[],e=s=>{t.includes(s)||t.push(s)},{attrRoles:i,presentational:o}=gh(n),r=n.tagName.toLowerCase();if(o)return["presentation"];if(hh(n,r))return Pi.has(r)?[]:["presentation"];if(r==="body")e("body");else if(r==="th")switch(n.getAttribute("scope")){case"col":e("columnheader");break;case"row":e("rowheader");break;default:{let s=n.parentElement;s&&ph(s)?e("columnheader"):n.previousElementSibling===null?e("rowheader"):e("cell")}}else if(r==="tbody")n.parentElement?.querySelector(":scope > thead, :scope > tfoot")&&e("tableBody");else{let s=rh[r];s&&e(s)}for(let s of i)e(s);return t}function ts(n,t){return Zo(n,t).flatMap(({rects:e})=>e)}function Zo(n,t){let e=t.map(h=>h.toUpperCase()),i=[],o=n.commonAncestorContainer,r=o.nodeType===Node.TEXT_NODE?o.parentNode:o,s=n.startContainer.ownerDocument.createTreeWalker(r,NodeFilter.SHOW_TEXT),a=s.nextNode();for(;a;){if(n.intersectsNode(a)){let h=a.parentNode,l=!1;for(;h;){if(h.nodeType===Node.ELEMENT_NODE&&e.includes(h.tagName.toUpperCase())){l=!0;break}h=h.parentNode}if(!l){let c=n.cloneRange();c.selectNode(a),c.compareBoundaryPoints(Range.START_TO_START,n)<0&&c.setStart(n.startContainer,n.startOffset),c.compareBoundaryPoints(Range.END_TO_END,n)>0&&c.setEnd(n.endContainer,n.endOffset);let d=Array.from(c.getClientRects(),m=>({left:m.left,right:m.right,top:m.top,bottom:m.bottom,width:m.width,height:m.height}));i.push({node:a,rects:d})}}a=s.nextNode()}return i}function Nt(n,t,e=!1,i=0){let o;if(Array.isArray(n))o=n;else{let l=n.getClientRects();l.length||n.commonAncestorContainer.nodeType===Node.ELEMENT_NODE&&(l=n.commonAncestorContainer.getClientRects()),o=[];for(let c of l)o.push({bottom:c.bottom,height:c.height,left:c.left,right:c.right,top:c.top,width:c.width})}if(i)for(let l of o)l.left-=i,l.top-=i,l.right+=i,l.bottom+=i,l.width+=i*2,l.height+=i*2;let r=es(o,1,t,e),s=fh(r,1),a=is(s),h=4;for(let l=a.length-1;l>=0;l--){let c=a[l];if(!(c.width*c.height>h))if(a.length>1)a.splice(l,1);else break}return a}function es(n,t,e,i=!1){for(let o=0;o<n.length;o++)for(let r=o+1;r<n.length;r++){let s=n[o],a=n[r];if(s===a)continue;let h=gt(s.top,a.top,t)&&gt(s.bottom,a.bottom,t),l=gt(s.left,a.left,t)&&gt(s.right,a.right,t);if((l&&!e&&!i||h&&!l)&&os(s,a,t)){let c=n.filter(m=>m!==s&&m!==a),d=qt(s,a);return c.push(d),es(c,t,e,i)}}return n}function qt(n,t){let e=Math.min(n.left,t.left),i=Math.max(n.right,t.right),o=Math.min(n.top,t.top),r=Math.max(n.bottom,t.bottom);return{bottom:r,height:r-o,left:e,right:i,top:o,width:i-e}}function fh(n,t){let e=new Set(n);for(let i of n){if(!(i.width>1&&i.height>1)){e.delete(i);continue}for(let o of n)if(i!==o&&e.has(o)&&Sh(o,i,t)){e.delete(i);break}}return Array.from(e)}function Sh(n,t,e){return K(n,t.left,t.top,e)&&K(n,t.right,t.top,e)&&K(n,t.left,t.bottom,e)&&K(n,t.right,t.bottom,e)}function K(n,t,e,i){return(n.left<t||gt(n.left,t,i))&&(n.right>t||gt(n.right,t,i))&&(n.top<e||gt(n.top,e,i))&&(n.bottom>e||gt(n.bottom,e,i))}function is(n){for(let t=0;t<n.length;t++)for(let e=t+1;e<n.length;e++){let i=n[t],o=n[e];if(i!==o&&os(i,o,-1)){let r=[],s,a=Qr(i,o);if(a.length===1)r=a,s=i;else{let l=Qr(o,i);a.length<l.length?(r=a,s=i):(r=l,s=o)}let h=n.filter(l=>l!==s);return Array.prototype.push.apply(h,r),is(h)}}return n}function Qr(n,t){let e=yh(t,n);if(e.height===0||e.width===0)return[n];let i=[];{let o={bottom:n.bottom,height:0,left:n.left,right:e.left,top:n.top,width:0};o.width=o.right-o.left,o.height=o.bottom-o.top,o.height!==0&&o.width!==0&&i.push(o)}{let o={bottom:e.top,height:0,left:e.left,right:e.right,top:n.top,width:0};o.width=o.right-o.left,o.height=o.bottom-o.top,o.height!==0&&o.width!==0&&i.push(o)}{let o={bottom:n.bottom,height:0,left:e.left,right:e.right,top:e.bottom,width:0};o.width=o.right-o.left,o.height=o.bottom-o.top,o.height!==0&&o.width!==0&&i.push(o)}{let o={bottom:n.bottom,height:0,left:e.right,right:n.right,top:n.top,width:0};o.width=o.right-o.left,o.height=o.bottom-o.top,o.height!==0&&o.width!==0&&i.push(o)}return i}function yh(n,t){let e=Math.max(n.left,t.left),i=Math.min(n.right,t.right),o=Math.max(n.top,t.top),r=Math.min(n.bottom,t.bottom);return{bottom:r,height:Math.max(0,r-o),left:e,right:i,top:o,width:Math.max(0,i-e)}}function os(n,t,e){return(n.left<t.right||e>=0&&gt(n.left,t.right,e))&&(t.left<n.right||e>=0&&gt(t.left,n.right,e))&&(n.top<t.bottom||e>=0&&gt(n.top,t.bottom,e))&&(t.top<n.bottom||e>=0&&gt(t.top,n.bottom,e))}function gt(n,t,e){return Math.abs(n-t)<=e}var xi=class{constructor(t,e){this.window=t,this.copyHistory=[],this.lastSelectionLength=0,this.lastSelectionTime=0,this.options=e}cleanupOldHistory(t){this.copyHistory=this.copyHistory.filter(e=>t-e.timestamp<1e4),this.copyHistory.length>this.options.historySize&&(this.copyHistory=this.copyHistory.slice(-this.options.historySize))}isSuspiciousPattern(t){return this.copyHistory.length<3?!1:this.copyHistory.filter(e=>t-e.timestamp<2e3).length>=3?!0:this.copyHistory.slice().sort((e,i)=>e.timestamp-i.timestamp).every((e,i,o)=>i===0?!0:e.length>o[i-1].length*1.5)}shouldAllowCopy(t){if(!this.options.enabled)return!0;let e=this.window.getSelection();if(!e)return!0;let i=e.toString().length,o=this.window.document.body.innerText.length,r=Date.now();if(this.cleanupOldHistory(r),i<this.options.minThreshold)return this.copyHistory.push({timestamp:r,length:i,wasBlocked:!1}),!0;let s=r-this.lastSelectionTime<100&&i>this.lastSelectionLength*1.5,a=Math.min(o*this.options.maxSelectionPercent,this.options.absoluteMaxChars),h=this.isSuspiciousPattern(r),l=i>a||s||h;return this.copyHistory.push({timestamp:r,length:i,wasBlocked:l}),l?(t?.preventDefault(),!1):(this.lastSelectionLength=i,this.lastSelectionTime=r,!0)}destroy(){this.lastSelectionLength=0,this.lastSelectionTime=0,this.copyHistory=[],this.options.enabled=!1}};var ki=class{constructor(t=Ci){this.options=t,this.events=[],this.selectionStartTime=0,this.lastSelectionTime=0,this.lastSelectionPosition=0,this.selectionPatterns=[],this.lastSelectedText=""}analyze(t){if(!t)return this.clear(),!1;let e=t.toString();if(e.length===0)return this.clear(),!1;if(t.type!=="Range"||!t.rangeCount)return!1;let i=Date.now();if(e.length<=50||e===this.lastSelectedText)return!1;if(this.selectionStartTime===0)return this.selectionStartTime=i,this.lastSelectedText=e,!1;if(i-this.selectionStartTime<500)return!1;i-this.lastSelectionTime>1e3&&(this.lastSelectionTime=i),this.selectionStartTime===0&&(this.selectionStartTime=i),this.lastSelectedText=e;let o=this.analyzeSelectionPattern(t,i);return this.cleanup(i),o}analyzeSelectionPattern(t,e){if(!t.rangeCount)return!1;let i=t.getRangeAt(0),o=i.toString(),r=(e-this.selectionStartTime)/1e3;if(o.length/Math.max(1,r)>this.options.maxSelectionsPerSecond)return!0;let s=i.startOffset,a=Math.abs(s-this.lastSelectionPosition);return this.selectionPatterns.push(a),this.selectionPatterns.length>this.options.historySize&&(this.selectionPatterns.shift(),this.calculateVariance(this.selectionPatterns)<this.options.minVariance)?!0:(this.lastSelectionPosition=s,!1)}calculateVariance(t){if(t.length===0)return 0;let e=t.reduce((i,o)=>i+o,0)/t.length;return t.reduce((i,o)=>i+Math.pow(o-e,2),0)/t.length}cleanup(t){this.events=this.events.filter(e=>t-e.timestamp<=1e3)}clear(){this.events=[],this.selectionStartTime=0,this.lastSelectionTime=0,this.lastSelectionPosition=0,this.selectionPatterns=[],this.lastSelectedText=""}};var Jt=class{match(t,e){for(let i of e)if(this.matchesCombo(t,i))return!0;return!1}matchesCombo(t,e){return t.keyCode===e.keyCode&&this.matchesModifier(t.ctrlKey,e.ctrl)&&this.matchesModifier(t.shiftKey,e.shift)&&this.matchesModifier(t.altKey,e.alt)&&this.matchesModifier(t.metaKey,e.meta)}matchesModifier(t,e){return e===void 0?!t:t===e}createKeyHandler(t,e){return i=>{this.match(i,t)&&(i.preventDefault(),i.stopPropagation(),e(i))}}createActivityEvent(t,e,i,o){let r,s;if(o){let a=o.getSelection(),h=a?.toString()||"",l=(h&&a?.rangeCount?a.getRangeAt(0)?.getClientRects():null)?.[0];l&&h&&(r={text:h,x:l.x,y:l.y,width:l.width,height:l.height});let c=o.document.activeElement;c&&c!==o.document.body&&(s=Ge(c)?.outerHTML)}return{type:e,timestamp:Date.now(),key:t.key,code:t.code,keyCode:t.keyCode,ctrlKey:t.ctrlKey,altKey:t.altKey,shiftKey:t.shiftKey,metaKey:t.metaKey,targetFrameSrc:i,selectedText:r,interactiveElement:s}}createKeyboardHandlers(t,e,i,o){let r=[];return e.forEach(s=>{r.push(...s.keyCombos.map(a=>({...a,handler:h=>{let l=s.type,c=this.createActivityEvent(h,l,t,o);i(c)}})))}),r}createUnifiedHandler(t,e,i,o){let r=this.createKeyboardHandlers(t,e,i,o);return s=>{if(s.isTrusted){for(let a of r)if(this.match(s,[a])){let h=a.suppressOnInteractiveElement;if(h){let l=(o?.document??document).activeElement;if(Array.isArray(h)?h.some(c=>l?.matches(c)):qo(l))return}s.preventDefault(),s.stopPropagation(),a.handler(s);return}}}}};var ns=class xt extends st{constructor(){super(...arguments),this.configApplied=!1,this.cleanupCallbacks=[],this.pointerMoved=!1,this.isContextMenuEnabled=!1,this.isDragAndDropEnabled=!1,this.isSelectionMonitoringEnabled=!1,this.isBulkCopyProtectionEnabled=!1,this.selectionAnalyzer=null,this.currentSelection=null,this.bulkCopyProtector=null,this.keyManager=new Jt,this.keyDownHandler=null,this.preventBulkCopy=t=>{if(!this.isBulkCopyProtectionEnabled||!this.bulkCopyProtector)return!0;if(!this.bulkCopyProtector.shouldAllowCopy(t)){t.preventDefault();let e=this.wnd.getSelection(),i=e?.toString()||"",o=(i?e?.getRangeAt(0)?.getClientRects():null)?.[0],r={type:"bulk_copy",timestamp:Date.now(),clipboardTypes:t.clipboardData?.types?[...t.clipboardData.types]:[],selectedText:o?{text:i,x:o.x,y:o.y,width:o.width,height:o.height}:void 0,selectionLength:i.length,targetFrameSrc:this.wnd.location.href};return this.comms?.send("content_protection",r),!1}return!0},this.handleSelection=t=>{if(!this.isSelectionMonitoringEnabled||!this.wnd||!this.selectionAnalyzer)return;let e=this.wnd.getSelection();if(e){if(this.currentSelection=e.toString(),this.selectionAnalyzer.analyze(e)&&this.currentSelection){let i=this.wnd.getSelection(),o=i?.toString()||"",r=(o&&i?.rangeCount?i.getRangeAt(0)?.getClientRects():null)?.[0],s={type:"suspicious_selection",timestamp:Date.now(),selectionLength:o.length,selectedText:{text:o,x:r?.x??0,y:r?.y??0,width:r?.width??0,height:r?.height??0},eventType:t?.type||"selectionchange",targetFrameSrc:this.wnd.location.href};this.comms?.send("content_protection",s)}}else this.currentSelection=null},this.onDragOver=t=>{this.isDragAndDropEnabled&&(t.preventDefault(),t.stopPropagation())},this.onDragStart=t=>{if(this.isDragAndDropEnabled){t.preventDefault();let e={type:"drag_detected",timestamp:Date.now(),dataTransferTypes:t.dataTransfer?.types?[...t.dataTransfer.types]:[],targetFrameSrc:this.wnd.location.href};return this.comms?.send("content_protection",e),!1}else return!0},this.onDrop=t=>{if(this.isDragAndDropEnabled){t.preventDefault();let e=t.dataTransfer,i={type:"drop_detected",timestamp:Date.now(),dataTransferTypes:e?.types?[...e.types]:[],fileCount:e?.files?.length||0,targetFrameSrc:this.wnd.location.href};return this.comms?.send("content_protection",i),!1}else return!0},this.onContext=t=>{if(this.isContextMenuEnabled){t.preventDefault();let e=this.wnd.getSelection(),i=e?.toString()||"",o=(i&&e?.rangeCount?e.getRangeAt(0)?.getClientRects():null)?.[0],r={timestamp:Date.now(),clientX:t.clientX,clientY:t.clientY,...o&&{selectedText:{text:i,x:o.x,y:o.y,width:o.width,height:o.height}},targetFrameSrc:this.wnd.location.href};this.comms?.send("context_menu",r)}},this.onPointerUp=this.onPointUp.bind(this),this.onPointerMove=this.onPointMove.bind(this),this.onPointerDown=this.onPointDown.bind(this),this.onClicker=this.onClick.bind(this)}addContextMenuPrevention(){this.isContextMenuEnabled||!this.wnd||(this.wnd.document.addEventListener("contextmenu",this.onContext),this.isContextMenuEnabled=!0)}removeContextMenuPrevention(){!this.isContextMenuEnabled||!this.wnd||(this.wnd.document.removeEventListener("contextmenu",this.onContext),this.isContextMenuEnabled=!1)}addDragAndDropPrevention(){this.isDragAndDropEnabled||!this.wnd||(this.wnd.document.addEventListener("dragstart",this.onDragStart),this.wnd.document.addEventListener("dragover",this.onDragOver),this.wnd.document.addEventListener("drop",this.onDrop),this.isDragAndDropEnabled=!0)}removeDragAndDropPrevention(){!this.isDragAndDropEnabled||!this.wnd||(this.wnd.document.removeEventListener("dragstart",this.onDragStart),this.wnd.document.removeEventListener("dragover",this.onDragOver),this.wnd.document.removeEventListener("drop",this.onDrop),this.isDragAndDropEnabled=!1)}enableKeyboardPeripherals(t=[]){this.disableKeyboardPeripherals();let e=i=>{this.comms?.send("keyboard_peripherals",i)};this.keyDownHandler=this.keyManager.createUnifiedHandler(this.wnd.location.href,t,e,this.wnd),this.wnd&&this.wnd.document.addEventListener("keydown",this.keyDownHandler,{capture:!0})}disableKeyboardPeripherals(){this.wnd&&this.keyDownHandler&&(this.wnd.document.removeEventListener("keydown",this.keyDownHandler,{capture:!0}),this.keyDownHandler=null)}addBulkCopyProtection(t={}){if(this.isBulkCopyProtectionEnabled||!this.wnd)return;let e=Ir,i=t?{...e,...t}:e;this.bulkCopyProtector=new xi(this.wnd,i),this.wnd.document.addEventListener("copy",this.preventBulkCopy,!0),this.wnd.document.addEventListener("cut",this.preventBulkCopy,!0),this.isBulkCopyProtectionEnabled=!0}removeBulkCopyProtection(){!this.isBulkCopyProtectionEnabled||!this.wnd||(this.wnd.document.removeEventListener("copy",this.preventBulkCopy,!0),this.wnd.document.removeEventListener("cut",this.preventBulkCopy,!0),this.bulkCopyProtector?.destroy(),this.bulkCopyProtector=null,this.isBulkCopyProtectionEnabled=!1)}addSelectionMonitoring(t){if(this.isSelectionMonitoringEnabled||!this.wnd)return;let e=t||Ci;this.selectionAnalyzer=new ki(e),this.wnd.document.addEventListener("selectionchange",this.handleSelection),this.isSelectionMonitoringEnabled=!0}removeSelectionMonitoring(){!this.isSelectionMonitoringEnabled||!this.wnd||(this.wnd.document.removeEventListener("selectionchange",this.handleSelection),this.selectionAnalyzer?.clear(),this.selectionAnalyzer=null,this.isSelectionMonitoringEnabled=!1)}onPointUp(t){let e=this.wnd.getSelection();if(e&&e.toString()?.length>0){let o=e.getRangeAt(0)?.getClientRects();if(!o||o.length===0)return;let r=o[0],s={text:e.toString(),x:r.x,y:r.y,width:r.width,height:r.height,targetFrameSrc:this.wnd?.location?.href};this.comms.send("text_selected",s)}if(this.pointerMoved){this.pointerMoved=!1;return}if(!e?.isCollapsed||!t.isPrimary)return;let i=this.wnd.devicePixelRatio;t.preventDefault(),this.comms.send(t.pointerType==="touch"?"tap":"click",{defaultPrevented:t.defaultPrevented,x:t.clientX*i,y:t.clientY*i,targetFrameSrc:this.wnd.location.href,targetElement:t.target.outerHTML,interactiveElement:Ge(t.target)?.outerHTML,cssSelector:this.wnd._readium_cssSelectorGenerator.getCssSelector(t.target),onContent:this.isOnContent(t.target,t.clientX,t.clientY)}),this.pointerMoved=!1}onPointMove(t){if(t.movementY!==void 0&&t.movementX!==void 0){(Math.abs(t.movementX)>1||Math.abs(t.movementY)>1)&&(this.pointerMoved=!0);return}this.pointerMoved=!0}onPointDown(){this.pointerMoved=!1}onClick(t){if(t.preventDefault(),!t.isTrusted){let e=new PointerEvent("pointerup",{isPrimary:!0,pointerType:"mouse",clientX:t.clientX,clientY:t.clientY});Object.defineProperty(e,"target",{writable:!1,value:t.target}),Object.defineProperty(e,"defaultPrevented",{writable:!1,value:t.defaultPrevented}),this.onPointUp(e)}}isOnContent(t,e,i){if(t.closest("img, svg, video, audio, canvas, object"))return!0;let o=this.wnd.document.createRange();for(let r of Array.from(t.childNodes))if(!(r.nodeType!==Node.TEXT_NODE||!r.textContent?.trim())&&(o.selectNodeContents(r),Array.from(o.getClientRects()).some(s=>K(s,e,i,0))))return!0;return!1}static matches(t,e){try{return t.matches(e)}catch{return!1}}static startsIn(t,e){return t.comparePoint(e.startContainer,e.startOffset)===0&&!(e.startContainer===t.endContainer&&e.startOffset===t.endOffset)}containerRange(t,e,i){let o;for(let r=t;r;r=r.parentElement){let s=Fi(r),a=e.find(l=>s.includes(l.role)&&(!l.selector||xt.matches(r,l.selector)));if(!a)continue;let h=this.ruleRange(r,a);if(!(i!==void 0&&xt.startsIn(h,i)?a.currentContainer??a.container:a.container))break;o=h}return o}ruleRange(t,e){let i=this.wnd.document.createRange();i.selectNode(t);let o=e.startAt;if(o){let r=a=>Fi(a).includes(o),s=t.previousElementSibling;for(;s&&!r(s);)s=s.previousElementSibling;for(;s&&r(s);)i.setStartBefore(s),s=s.previousElementSibling}return i}pieceRange([t,e]){return be(this.wnd.document,new I({href:this.wnd.location.href,type:"text/html",text:ut.deserialize(t),locations:e?new J({otherLocations:new Map([["cssSelector",e]])}):void 0}))??void 0}pointedPiece({cssSelector:t,x:e,y:i,pieces:o,rules:r,current:s}){let a=this.wnd.document.querySelector(t);if(!a)return-1;let h=this.wnd.document.createRange();h.selectNode(a);let l=r?.length?this.containerRange(a,r,s&&this.pieceRange(s)):void 0,c=this.wnd.devicePixelRatio,d=(f,S)=>f.compareBoundaryPoints(Range.START_TO_START,S)<=0&&f.compareBoundaryPoints(Range.END_TO_END,S)>=0,m=(f,S,g)=>!f||d(f.range,g)&&!d(g,f.range)?{index:S,range:g}:f,p,u;for(let f=0;f<o.length;f++){let S=this.pieceRange(o[f]);if(S){if(l&&xt.startsIn(l,S))return f;S.intersectsNode(a)&&(Nt(S,!1).some(g=>K(g,e/c,i/c,0))?p=m(p,f,S):d(S,h)&&(u=m(u,f,S)))}}return(p??u)?.index??-1}registerPointedPiece(){this.comms.register("pointed_piece",xt.moduleName,(t,e)=>{let i=t;this.comms.send("pointed_piece",{id:i.id,index:this.pointedPiece(i)}),e(!0)})}registerProtectionHandlers(){this.comms?.register("peripherals_protection",xt.moduleName,(t,e)=>{let i=t;if(!this.configApplied){if(this.configApplied=!0,i.monitorSelection){let o=typeof i.monitorSelection=="boolean"?void 0:i.monitorSelection;this.addSelectionMonitoring(o),this.comms?.log("Selection monitoring enabled")}typeof i.protectCopy=="object"?(this.addBulkCopyProtection({enabled:!0,...i.protectCopy}),this.comms?.log("Copy protection enabled (limited)")):i.protectCopy===!0&&(this.addBulkCopyProtection({enabled:!0,maxSelectionPercent:0,minThreshold:0,absoluteMaxChars:0}),this.comms?.log("Copy protection enabled")),i.disableContextMenu&&(this.addContextMenuPrevention(),this.comms?.log("Context menu protection enabled")),i.disableDragAndDrop&&(this.addDragAndDropPrevention(),this.comms?.log("Drag and drop protection enabled"))}e(!0)}),this.comms?.register("unfocus",xt.moduleName,(t,e)=>{this.disableKeyboardPeripherals(),e(!0)}),this.comms?.register("keyboard_peripherals",xt.moduleName,(t,e)=>{let i=t;i&&i.length>0&&(this.enableKeyboardPeripherals(i),this.comms?.log(`Keyboard peripherals enabled: ${i.map(o=>o.type).join(", ")}`)),e(!0)})}mount(t,e){return this.wnd=t,this.comms=e,this.registerProtectionHandlers(),this.registerPointedPiece(),t.document.addEventListener("pointerdown",this.onPointerDown),t.document.addEventListener("pointerup",this.onPointerUp),t.document.addEventListener("pointermove",this.onPointerMove),t.document.addEventListener("click",this.onClicker),e.log("Peripherals Mounted"),!0}unmount(t,e){return this.removeBulkCopyProtection(),this.removeSelectionMonitoring(),this.removeContextMenuPrevention(),this.removeDragAndDropPrevention(),this.disableKeyboardPeripherals(),this.cleanupCallbacks.forEach(i=>i()),this.cleanupCallbacks=[],t.document.removeEventListener("pointerdown",this.onPointerDown),t.document.removeEventListener("pointerup",this.onPointerUp),t.document.removeEventListener("pointermove",this.onPointerMove),t.document.removeEventListener("click",this.onClicker),e.unregisterAll(xt.moduleName),this.configApplied=!1,e.log("Peripherals Unmounted"),!0}};ns.moduleName="peripherals";var rs=ns;var ss=class Qo extends st{constructor(){super(...arguments),this.mediaPlayingCount=0,this.allAnimations=new Set}wndOnErr(t){this.comms?.send("error",{message:t.message,filename:t.filename,lineno:t.lineno,colno:t.colno})}unblock(t){for(t._readium_blockEvents=!1;t._readium_blockedEvents?.length>0;){let e=t._readium_blockedEvents.shift();switch(e[0]){case 0:Reflect.apply(e[1],e[2],e[3]);break;case 1:let i=e[1],o=e[2];t.removeEventListener(i.type,t._readium_eventBlocker,!0);let r=new Event(i.type,{bubbles:i.bubbles,cancelable:i.cancelable});o?o.dispatchEvent(r):t.dispatchEvent(r);break}}}onMediaPlayEvent(){this.mediaPlayingCount++,this.comms?.send("media_play",this.mediaPlayingCount)}onMediaPauseEvent(){this.mediaPlayingCount>0&&this.mediaPlayingCount--,this.comms?.send("media_pause",this.mediaPlayingCount)}pauseAllMedia(t){let e=t.document.querySelectorAll("audio,video");for(let i=0;i<e.length;i++)e[i].pause()}mount(t,e){this.comms=e,t.addEventListener("error",this.wndOnErr,!1),Reflect.defineProperty(t.navigator,"epubReadingSystem",{value:{name:"readium-ts-toolkit",version:"2.11.3",hasFeature:(o,r="")=>{switch(o){case"dom-manipulation":return!0;case"layout-changes":return!0;case"touch-events":return!0;case"mouse-events":return!0;case"keyboard-events":return!0;case"spine-scripting":return!0;case"embedded-web-content":return!0;default:return!1}}},writable:!1}),"getAnimations"in t.document&&t.document.getAnimations().forEach(o=>{o.cancel(),this.allAnimations.add(o)}),e.register("activate",Qo.moduleName,(o,r)=>{this.allAnimations.forEach(s=>{s.cancel(),s.play()}),r(!0)}),e.register("unfocus",Qo.moduleName,(o,r)=>{this.pauseAllMedia(t),this.allAnimations.forEach(s=>s.pause()),r(!0)});let i=t.document.querySelectorAll("audio,video");for(let o=0;o<i.length;o++){let r=i[o];r.addEventListener("play",this.onMediaPlayEvent,{passive:!0}),r.addEventListener("pause",this.onMediaPauseEvent,{passive:!0})}return e.log("Setup Mounted"),!0}unmount(t,e){return t.removeEventListener("error",this.wndOnErr),t.removeEventListener("play",this.onMediaPlayEvent),t.removeEventListener("pause",this.onMediaPauseEvent),this.allAnimations.forEach(i=>i.cancel()),this.allAnimations.clear(),e.log("Setup Unmounted"),!0}};ss.moduleName="setup";var Ti=ss;var as="readium-viewport",ls=class Zt extends Ti{onViewportWidthChanged(t){let e=t.target;Ot(e,"--RS__viewportWidth",`${e.innerWidth}px`)}mount(t,e){if(!super.mount(t,e))return!1;let i=t.document.createElement("meta");return i.dataset.readium="true",i.setAttribute("name","viewport"),i.setAttribute("id",as),i.setAttribute("content","width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, shrink-to-fit=no"),t.document.head.appendChild(i),t.addEventListener("orientationchange",this.onViewportWidthChanged),t.addEventListener("resize",this.onViewportWidthChanged),this.onViewportWidthChanged({target:t}),e.register("get_properties",Zt.moduleName,(o,r)=>{je(t),r(!0)}),e.register("update_properties",Zt.moduleName,(o,r)=>{o["--RS__viewportWidth"]=`${t.innerWidth}px`,Ri(t,o),r(!0)}),e.register("set_property",Zt.moduleName,(o,r)=>{let s=o;Ot(t,s[0],s[1]),r(!0)}),e.register("remove_property",Zt.moduleName,(o,r)=>{Kt(t,o),r(!0)}),e.register("activate",Zt.moduleName,(o,r)=>{this.unblock(t),r(!0)}),e.log("ReflowableSetup Mounted"),!0}unmount(t,e){return e.unregisterAll(Zt.moduleName),t.document.head.querySelector(`#${as}`)?.remove(),t.removeEventListener("orientationchange",this.onViewportWidthChanged),e.log("ReflowableSetup Unmounted"),super.unmount(t,e)}};ls.moduleName="reflowable_setup";var hs=ls;var cs="readium-fixed-style",ds=class Mt extends Ti{mount(t,e){if(!super.mount(t,e))return!1;t.navigator.epubReadingSystem&&(t.navigator.epubReadingSystem.layoutStyle="paginated");let i=t.document.createElement("style");return i.id=cs,i.dataset.readium="true",i.textContent=`
        html, body {
            text-size-adjust: none;
            -ms-text-size-adjust: none;
            -webkit-text-size-adjust: none;
            -moz-text-size-adjust: none;

            /* Fight Safari pinches */
            touch-action: none !important;
            min-height: 100%;

            /*cursor: var() TODO*/
        }`,t.document.head.appendChild(i),e.register("set_property",Mt.moduleName,(o,r)=>{let s=o;Ot(t,s[0],s[1]),r(!0)}),e.register("remove_property",Mt.moduleName,(o,r)=>{Kt(t,o),r(!0)}),e.register("first_visible_locator",Mt.moduleName,(o,r)=>r(!1)),e.register("unfocus",Mt.moduleName,(o,r)=>{T(t),r(!0)}),e.register(["focus","go_next","go_prev","go_id","go_end","go_start","go_text","go_progression"],Mt.moduleName,(o,r)=>r(!0)),e.register("activate",Mt.moduleName,(o,r)=>{this.unblock(t),r(!0)}),e.log("FixedSetup Mounted"),!0}unmount(t,e){return e.unregisterAll(Mt.moduleName),t.document.getElementById(cs)?.remove(),e.log("FixedSetup Unmounted"),super.unmount(t,e)}};ds.moduleName="fixed_setup";var ms=ds;var us=["div","span","p","br","hr","b","i","em","strong","s","u","mark","small","sub","sup","abbr","cite","code","data","dfn","kbd","q","samp","time","var","blockquote","pre","svg","g","path","circle","ellipse","rect","line","polygon","polyline","text","tspan","defs","use"],_h=/^on/i,bh=new Set(["href","src","action","formaction","xlink:href"]),vh=/^\s*(javascript|data):/i;function ps(n,t){let e=n.document.createElement("div");if("Sanitizer"in n&&typeof e.setHTML=="function")try{let o=new n.Sanitizer({allowElements:us});return e.setHTML(t,{sanitizer:o}),e.firstElementChild}catch{}let i=n.document.implementation.createHTMLDocument("");for(i.body.innerHTML=t,wh(i.body,new Set(us));i.body.firstChild;)e.appendChild(n.document.adoptNode(i.body.firstChild));return e.firstElementChild}function wh(n,t){let e=Array.from(n.querySelectorAll("*")).reverse();for(let i of e){if(!t.has(i.localName)){i.replaceWith(...Array.from(i.childNodes));continue}for(let{name:o,value:r}of Array.from(i.attributes))(_h.test(o)||bh.has(o)&&vh.test(r))&&i.removeAttribute(o)}}function tn(n){switch(n){case C.Mask:return"rgba(255, 255, 255, 0.5)";case C.Highlight:case C.HighlightUnderline:return"#FFFF00";default:return"#FF0000"}}var C={Highlight:"highlight",HighlightUnderline:"highlightUnderline",Underline:"underline",Strikethrough:"strikethrough",Outline:"outline",TextColor:"textColor",Mask:"mask",Template:"template"},fs=(n=>(n.Wrap="wrap",n.Viewport="viewport",n.Bounds="bounds",n.Page="page",n))(fs||{}),Ss=(n=>(n.Boxes="boxes",n.Bounds="bounds",n))(Ss||{}),ys=(n=>(n.Solid="solid",n.Dashed="dashed",n.Dotted="dotted",n.Wavy="wavy",n))(ys||{}),Rh=()=>"Highlight"in window,en=["IMG","IMAGE","AUDIO","VIDEO","SVG"],Ch=[...en,"IFRAME","OBJECT","EMBED","CANVAS"],Eh=new Set(["SUP","SUB","SMALL","CODE"]),Ph=2,zi=1,gs=.1,on=class n{constructor(t,e,i,o){this.wnd=t,this.comms=e,this.id=i,this.name=o,this.items=[],this.lastItemId=0,this.container=void 0,this._activatable=!1,this._hoverable=!1,this.hoveredItem=void 0,this.hoveredFragment=0,this.experimentalHighlights=!1,this._tintSubKeys=new Map,this._subKeyCounter=0,this.pendingWebkitReflow=null,this.maskSvg=void 0,this.shadowHost=void 0,this.shadowRoot=void 0,this.currentRender=0,this.pendingRender=new Set,this.maskFrame=0,Rh()&&(this.experimentalHighlights=!0,this.notTextFlag=new Map),this.activationHandler=this.handleActivation.bind(this),this.wnd.document.addEventListener("pointerup",this.activationHandler),this.hoverHandler=this.handleHover.bind(this),this.wnd.document.addEventListener("pointermove",this.hoverHandler)}get activatable(){return this._activatable}set activatable(t){this._activatable=t}get hoverable(){return this._hoverable}get hasOverlayItems(){return!this.experimentalHighlights||(this.notTextFlag?.size??0)>0}set hoverable(t){if(this._hoverable=t,!t&&this.hoveredItem){let e=this.hoveredBounds(this.hoveredItem),i=this.wnd.devicePixelRatio;this.comms.send("decoration_pointer_leave",{decorationId:this.hoveredItem.decoration.id,group:this.name,rect:{top:e.top*i,left:e.left*i,width:e.width*i,height:e.height*i}}),this.hoveredItem=void 0}}add(t){let e=`${this.id}-${this.lastItemId++}`,i=be(this.wnd.document,t.locator);if(!i){this.comms.log("Can't locate DOM range for decoration",t);return}let o=i.commonAncestorContainer;if(o.nodeType!==Node.TEXT_NODE&&this.experimentalHighlights&&(en.includes(o.nodeName.toUpperCase())&&this.notTextFlag?.set(e,!0),i.cloneContents().querySelector(en.join(", ").toLowerCase())&&this.notTextFlag?.set(e,!0),(o.textContent?.trim()||"").length===0&&this.notTextFlag?.set(e,!0)),this.experimentalHighlights&&!this.notTextFlag?.has(e)){let s=a=>{for(;a&&a.nodeType===Node.ELEMENT_NODE;){if(a.namespaceURI?.includes("svg"))return!0;a=a.parentNode}return!1};(s(i.startContainer)||s(i.endContainer))&&this.notTextFlag?.set(e,!0)}if(this.experimentalHighlights){let{type:s}=t.style,{layout:a,width:h,expand:l,thickness:c,lineStyle:d}=t.style;s!==C.TextColor&&(s===C.Outline||s===C.Template||s===C.Mask||a!==void 0&&a!=="boxes"||h!==void 0&&h!=="wrap"||l||j.UA.WebKit&&s!==C.Highlight&&(c!==void 0||d&&d!=="solid")||j.UA.Blink&&$o(this.wnd)&&(s===C.Underline||s===C.HighlightUnderline))&&this.notTextFlag?.set(e,!0)}let r={decoration:t,id:e,range:i,hitRects:[],clickableElements:void 0,container:void 0};this.items.push(r),this.layout(r),r.hitRects=this.clientRectsToDocCoords(Nt(n.rangeBoxes(r.range),!1,!1,this.scaledExpand(r.decoration.style)+this.hitGap())),this.renderLayout([r])}remove(t){let e=this.items.findIndex(r=>r.decoration.id===t);if(e<0)return;let i=this.items[e],o=i.decoration.style?.type===C.Mask;if(this.items.splice(e,1),i.clickableElements=void 0,i.container&&(i.container.remove(),i.container=void 0),this.experimentalHighlights&&!this.notTextFlag?.has(i.id)&&i.highlightSubKey){let r=this.wnd.CSS.highlights;r.get(i.highlightSubKey)?.delete(i.range),this.items.some(a=>a.highlightSubKey===i.highlightSubKey)||r.delete(i.highlightSubKey);let s=this.wnd.document.getElementById(`${this.id}-style`);s&&this._rebuildHighlightStylesheet(s),this.scheduleWebkitRepaintFix([i])}this.notTextFlag?.delete(i.id),this.hoveredItem===i&&(this.hoveredItem=void 0),o&&this.scheduleMaskUpdate()}update(t){this.remove(t.id),this.add(t)}clear(){this.experimentalHighlights&&this.scheduleWebkitRepaintFix(this.items),this.clearContainer(),this.items.length=0,this.notTextFlag?.clear(),this.hoveredItem=void 0,this.maskSvg?this.scheduleMaskUpdate():this.removeShadowHost()}destroy(){this.clear(),this.wnd.cancelAnimationFrame(this.maskFrame),this.maskFrame=0,this.maskSvg?.remove(),this.maskSvg=void 0,this.removeShadowHost(),this.wnd.document.removeEventListener("pointerup",this.activationHandler),this.wnd.document.removeEventListener("pointermove",this.hoverHandler)}isWebkitRepaintProne(t){let e=this.wnd.getComputedStyle(t);if(Eh.has(t.tagName.toUpperCase())||e.display==="inline-block"||e.verticalAlign!=="baseline")return!0;let i=t.parentElement?this.wnd.getComputedStyle(t.parentElement):null;return!!i&&parseFloat(e.fontSize)!==parseFloat(i.fontSize)}findWebkitRepaintProneElement(t){let e=t.startContainer.nodeType===Node.ELEMENT_NODE?t.startContainer:t.startContainer.parentElement;for(;e;){if(this.isWebkitRepaintProne(e))return e;if(this.wnd.getComputedStyle(e).display!=="inline")break;e=e.parentElement}let i=t.commonAncestorContainer,o=i.nodeType===Node.ELEMENT_NODE?i:i.parentElement;if(!o)return null;let r=this.wnd.document.createTreeWalker(o,NodeFilter.SHOW_ELEMENT,s=>t.intersectsNode(s)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT);for(let s=r.nextNode();s;s=r.nextNode())if(this.isWebkitRepaintProne(s))return s;return null}forceWebkitBlockReflow(t){let e=t;for(;e;){let s=this.wnd.getComputedStyle(e).display;if(s!=="inline"&&s!=="inline-block")break;e=e.parentElement}if(!e||!e.isConnected)return;let i=e,o=i.style.getPropertyValue("transform"),r=i.style.getPropertyPriority("transform");i.style.setProperty("transform","translateZ(0.001px)","important"),i.offsetHeight,i.style.setProperty("transform","translateZ(0px)","important"),i.offsetHeight,o?i.style.setProperty("transform",o,r):i.style.removeProperty("transform")}scheduleWebkitRepaintFix(t){if(j.UA.WebKit)for(let e of t){if(this.notTextFlag?.has(e.id)||!e.highlightSubKey)continue;let i=this.findWebkitRepaintProneElement(e.range);i&&this.queueWebkitReflow(i)}}queueWebkitReflow(t){this.pendingWebkitReflow||(this.pendingWebkitReflow=new Set,this.wnd.requestAnimationFrame(()=>{let e=this.pendingWebkitReflow;this.pendingWebkitReflow=null,e?.forEach(i=>this.forceWebkitBlockReflow(i))})),this.pendingWebkitReflow.add(t)}clientRectsToDocCoords(t,e=Ft(this.wnd)){let i=e.xDocOffset,o=e.yDocOffset;return i===0&&o===0?t:t.map(r=>({left:r.left+i,top:r.top+o,right:r.right+i,bottom:r.bottom+o,width:r.width,height:r.height}))}pointerToDocCoords(t){let e=Ft(this.wnd);return{docX:t.clientX+e.xDocOffset,docY:t.clientY+e.yDocOffset}}effectiveZoom(){if(!j.UA.Blink)return 1;let t=parseFloat(this.wnd.getComputedStyle(this.wnd.document.documentElement).zoom),e=parseFloat(this.wnd.getComputedStyle(this.wnd.document.body).zoom);return(t||1)*(e||1)}hitGap(){return 2*this.effectiveZoom()}scaledExpand(t){return(t.expand??0)*this.effectiveZoom()}handleActivation(t){if(!this._activatable)return;let{docX:e,docY:i}=this.pointerToDocCoords(t),o=this.wnd.devicePixelRatio;for(let r of this.items){let s;if(r.decoration.style.type===C.Template)for(let a of r.clickableElements??[]){let h=a.getBoundingClientRect();if(K(h,t.clientX,t.clientY,0)){s=h;break}}else for(let a of r.hitRects)if(K(a,e,i,0)){let h=n.fragmentBounds(r.range);s=h[n.fragmentIndex(h,n.pointRect(t),Ft(this.wnd))];break}if(s){this.comms.send("decoration_activated",{decorationId:r.decoration.id,group:this.name,rect:{top:s.top*o,left:s.left*o,width:s.width*o,height:s.height*o},point:{x:t.clientX*o,y:t.clientY*o}});return}}}handleHover(t){if(!this._hoverable)return;let{docX:e,docY:i}=this.pointerToDocCoords(t),o=this.wnd.devicePixelRatio,r,s,a=0;for(let h of this.items){if(h.decoration.style.type===C.Template)for(let l of h.clickableElements??[]){let c=l.getBoundingClientRect();if(K(c,t.clientX,t.clientY,0)){r=h,s=c;break}}else for(let l of h.hitRects)if(K(l,e,i,0)){r=h;break}if(r)break}if(r!==this.hoveredItem){if(r){let h=n.fragmentBounds(r.range);a=n.fragmentIndex(h,n.pointRect(t),Ft(this.wnd)),s??(s=h[a])}if(this.hoveredItem){let h=this.hoveredItem.range.commonAncestorContainer.isConnected?this.hoveredBounds(this.hoveredItem):null;this.comms.send("decoration_pointer_leave",{decorationId:this.hoveredItem.decoration.id,group:this.name,rect:h?{top:h.top*o,left:h.left*o,width:h.width*o,height:h.height*o}:void 0,point:{x:t.clientX*o,y:t.clientY*o}})}this.hoveredItem=r,this.hoveredFragment=a,r&&s&&this.comms.send("decoration_pointer_enter",{decorationId:r.decoration.id,group:this.name,rect:{top:s.top*o,left:s.left*o,width:s.width*o,height:s.height*o},point:{x:t.clientX*o,y:t.clientY*o}})}}requestLayout(){this.wnd.cancelAnimationFrame(this.currentRender),this.clearContainer(),this.wnd.document.fonts.ready.then(()=>{this.currentRender=this.wnd.requestAnimationFrame(()=>{this.items.forEach(t=>{this.layout(t),t.hitRects=this.clientRectsToDocCoords(Nt(n.rangeBoxes(t.range),!1,!1,this.scaledExpand(t.decoration.style)+this.hitGap()))}),this.renderLayout(this.items)})})}repositionOverlays(){let t=[],e=Ft(this.wnd),i;this.items.forEach(o=>{if(!(this.experimentalHighlights&&!this.notTextFlag?.has(o.id))){if(o.decoration.style?.type===C.Mask){this.scheduleMaskUpdate();return}this.repositionItem(o,i??(i=this.overlayContext()))||(o.container?.remove(),this.layout(o),t.push(o)),o.hitRects=this.clientRectsToDocCoords(Nt(n.rangeBoxes(o.range),!1,!1,this.scaledExpand(o.decoration.style)+this.hitGap()),e)}}),t.length&&this.renderLayout(t)}experimentalLayout(t){let e=this.requireContainer(!0),i=this.wnd.CSS.highlights,o=t.decoration.style,r=o.type??C.Highlight,s=o.tint??tn(r),a=o.width,h=o.layout,l=this._getSubKey(r,s,o.thickness,o.lineStyle);t.highlightSubKey&&(i.get(t.highlightSubKey)?.delete(t.range),t.highlightSubKey!==l&&!this.items.some(g=>g!==t&&g.highlightSubKey===t.highlightSubKey)&&i.delete(t.highlightSubKey)),t.highlightSubKey=l;let c;i.has(l)?c=i.get(l):(c=new this.wnd.Highlight,i.set(l,c));let d=(g,y)=>this.wnd.document.caretPositionFromPoint?.(g,y)??null;if(r===C.TextColor&&(h==="bounds"||a==="bounds"||a==="page")){let g=Ft(this.wnd);if(g.isVertical)console.warn("Vertical writing detected: caretPositionFromPoint has known bugs, falling back to original range"),c.add(t.range);else{let y=n.fragmentBounds(t.range),b=y[0],w=y[y.length-1],R=t.range.commonAncestorContainer,E=R.nodeType===Node.ELEMENT_NODE?R:R.parentElement,P=Go(this.wnd,E),F=Fe=>{let he=a==="page"?Math.floor(g.inlineStart(Fe)/g.pageInlineSize)*g.pageInlineSize:g.inlineStart(Fe),Ze=a==="page"?g.pageInlineSize:g.inlineSize(Fe);return P?[he+Ze,he]:[he,he+Ze]},W=d(F(b)[0],g.blockStart(b)+1),O=d(F(w)[1],g.blockStart(w)+g.blockSize(w)-1),ot=this.wnd.document.createRange();W&&O&&(ot.setStart(W.offsetNode,W.offset),ot.comparePoint(O.offsetNode,O.offset)<0?ot.setStart(O.offsetNode,O.offset):ot.setEnd(O.offsetNode,O.offset)),ot.collapsed?c.add(t.range):(c.add(ot),t.range=ot)}}else c.add(t.range);let m=this.getBackgroundColor(),p=o.enforceContrast!==!1?Ct(s,m):s,u=o.thickness===void 0?`${gs}em`:`${o.thickness}px`,f=o.lineStyle??"solid",S;switch(r){case C.Underline:S=`::highlight(${l}) {
                    text-decoration: underline;
                    text-decoration-color: ${p};
                    text-decoration-thickness: ${u};
                    text-decoration-style: ${f};
                }`;break;case C.Strikethrough:S=`::highlight(${l}) {
                    text-decoration: line-through;
                    text-decoration-color: ${p};
                    text-decoration-thickness: ${u};
                    text-decoration-style: ${f};
                }`;break;case C.Outline:S=`::highlight(${l}) {
                    outline: 2px solid ${p};
                    outline-offset: 1px;
                }`;break;case C.TextColor:{let g=o.thickness?o.thickness/2:0,[y,b]=Ft(this.wnd).isVertical?[0,g]:[g,0];S=`::highlight(${l}) {
                    color: ${p};${g?`
                    text-shadow: ${y}px ${b}px 0 ${p}, ${-y}px ${-b}px 0 ${p};`:""}
                }`;break}case C.HighlightUnderline:{let{r:g,g:y,b}=Rt(p),w=`rgba(${g}, ${y}, ${b}, 0.3)`;S=`::highlight(${l}) {
                    color: ${li(w,m)};
                    background-color: ${w};
                    text-decoration: underline;
                    text-decoration-color: ${p};
                    text-decoration-thickness: ${u};
                    text-decoration-style: ${f};
                }`;break}case C.Highlight:default:S=`::highlight(${l}) {
                    color: ${li(p,m)};
                    background-color: ${p};
                }`}t.highlightCSS=S,this._rebuildHighlightStylesheet(e)}_getSubKey(t,e,i,o){let r=`${t}::${e}::${i??""}::${o??""}`,s=this._tintSubKeys.get(r);return s||(s=`${this.id}--${this._subKeyCounter++}`,this._tintSubKeys.set(r,s)),s}_rebuildHighlightStylesheet(t){let e=new Set,i=[];for(let o of this.items)o.highlightSubKey&&o.highlightCSS&&!e.has(o.highlightSubKey)&&(e.add(o.highlightSubKey),i.push(o.highlightCSS));t.innerHTML=i.join(`
`)}positionElement(t,e,i,o,r,s,a=0){let[h,l,c,d]=this.overlayBox(t,e,r,s,a);e.applyPosition(o,h,l,c,d,i)}overlayBox(t,e,i,o,r=0){let s=t.decoration?.style?.width,a=i;switch(s){case"viewport":return[Math.floor(e.inlineStart(a)/e.viewportInlineSize)*e.viewportInlineSize+e.inlineScrollOffset+r,e.blockStart(a)+e.blockScrollOffset,e.viewportInlineSize-2*r,e.blockSize(a)];case"page":return[Math.floor(e.inlineStart(a)/e.pageInlineSize)*e.pageInlineSize+e.inlineScrollOffset+r,e.blockStart(a)+e.blockScrollOffset,e.pageInlineSize-2*r,e.blockSize(a)];case"bounds":{let h=o[n.fragmentIndex(o,a,e)];return[e.inlineStart(h)+e.inlineScrollOffset,e.blockStart(a)+e.blockScrollOffset,e.inlineSize(h),e.blockSize(a)]}default:return[e.inlineStart(a)+e.inlineScrollOffset,e.blockStart(a)+e.blockScrollOffset,e.inlineSize(a),e.blockSize(a)]}}static fragmentBounds(t){let e=n.fragmentParts(t),i=n.rangeBoxes(t);if(!e.length||e.length<2&&!Array.isArray(i))return[t.getBoundingClientRect()];for(let o of Array.isArray(i)?i:Array.from(i.getClientRects())){if(!o.width&&!o.height)continue;let r=e.find(s=>K(o,...n.center(s.column??s.text),0))??e.find(s=>K(s.text,...n.center(o),0))??e.find(s=>K(s.column??s.text,...n.center(o),0));r?r.text=qt(r.text,o):e.push({text:o,run:0,vertical:!1})}return e.map(o=>o.text)}static fragmentParts(t){let e=t.startContainer.ownerDocument?.defaultView;if(!e)return[];let i=new Map,o=u=>i.get(u)??i.set(u,e.getComputedStyle(u)).get(u),r=new Map,s=u=>{let f=r.get(u);if(!f){let S=u.ownerDocument.createRange();S.selectNode(u);let g=u.nodeType===Node.ELEMENT_NODE?u:S;r.set(u,f=Array.from(g.getClientRects()))}return f},a=n.center,h=[],l=(u,f)=>u.vertical?u.column.top<f.bottom&&f.top<u.column.bottom:u.column.left<f.right&&f.left<u.column.right,c=0,d,m=n.rangeElements(t).textless.map(u=>({node:u,rects:n.plainRects(u.getClientRects())})),p=[...Zo(t,["rt","rp"]),...m].sort((u,f)=>u.node.compareDocumentPosition(f.node)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);for(let{node:u,rects:f}of p){let S=u,g=null,y=u.nodeType===Node.ELEMENT_NODE&&o(u).columnSpan==="all"?u:null;for(let w=u.parentElement;w;S=w,w=w.parentElement){let R=o(w);if(R.columnCount!=="auto"||R.columnWidth!=="auto"){g=w;break}R.columnSpan==="all"&&(y=w)}g||(y=null),(!d||d[0]!==g||d[1]!==y)&&c++,d=[g,y];let b=!!g&&!o(g).writingMode.startsWith("horizontal");for(let w of f){if(!w.width&&!w.height)continue;let R=g&&!y?s(S).find(P=>K(P,...a(w),0))??w:void 0,E=h.find(P=>P.run===c&&(R&&P.column?l(P,R):!R&&!P.column));E?(E.text=qt(E.text,w),R&&(E.column=qt(E.column,R))):h.push({text:w,column:R,run:c,vertical:b})}}for(let u=!0;u;){u=!1;for(let f=0;f<h.length&&!u;f++){let S=h.findIndex((g,y)=>y>f&&g.run===h[f].run&&!!g.column&&!!h[f].column&&l(h[f],g.column));S<0||(h[f].text=qt(h[f].text,h[S].text),h[f].column=qt(h[f].column,h[S].column),h.splice(S,1),u=!0)}}return h}static rangeBoxes(t){let{textless:e,columns:i}=n.rangeElements(t);if(!i.length)return t;let o=i.flatMap(s=>n.plainRects(s.getClientRects())),r=(s,a)=>Math.abs(s.left-a.left)<.5&&Math.abs(s.top-a.top)<.5&&Math.abs(s.right-a.right)<.5&&Math.abs(s.bottom-a.bottom)<.5;return[...n.plainRects(t.getClientRects()).filter(s=>!o.some(a=>r(a,s))),...e.flatMap(s=>n.plainRects(s.getClientRects()))]}static center(t){return[(t.left+t.right)/2,(t.top+t.bottom)/2]}static fragmentIndex(t,e,i){let o=(e.left+e.right)/2,r=(e.top+e.bottom)/2,s=t.findIndex(c=>K(c,o,r,0));if(s>=0)return s;let a=(c,d,m)=>Math.max(0,c-m,m-c-d),h=c=>[a(i.inlineStart(c),i.inlineSize(c),i.isVertical?r:o),a(i.blockStart(c),i.blockSize(c),i.isVertical?o:r)],l=0;return t.forEach((c,d)=>{let[m,p]=h(c),[u,f]=h(t[l]);(m<u||m===u&&p<f)&&(l=d)}),l}static pointRect(t){return{left:t.clientX,right:t.clientX,top:t.clientY,bottom:t.clientY,width:0,height:0}}static drawnBounds(t){let e=t.decoration?.style;return e?.layout==="bounds"||e?.width==="bounds"?n.fragmentBounds(t.range):[]}hoveredBounds(t){let e=n.fragmentBounds(t.range);return e[Math.min(this.hoveredFragment,e.length-1)]}static replacedContentRects(t){let e=t.commonAncestorContainer;return e.nodeType!==Node.ELEMENT_NODE?[]:Array.from(e.querySelectorAll(Ch.join(", ").toLowerCase())).filter(i=>t.intersectsNode(i)).flatMap(i=>n.plainRects(i.getClientRects()))}static rangeElements(t){let e=t.commonAncestorContainer,i=e.ownerDocument,o=i?.defaultView;if(e.nodeType!==Node.ELEMENT_NODE||!o)return{textless:[],columns:[]};let r=i.createTreeWalker(e,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:u=>t.intersectsNode(u)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}),s=[],a=new Set,h=new Set,l=(u,f)=>{for(let S=u;S&&S!==e&&!f.has(S);S=S.parentNode)f.add(S)};for(let u=r.nextNode();u;u=r.nextNode()){if(u.nodeType!==Node.ELEMENT_NODE){u.textContent.trim()&&l(u.parentNode,a);continue}s.push(u);let f=o.getComputedStyle(u);(f.columnCount!=="auto"||f.columnWidth!=="auto")&&l(u,h)}let c,d=s.filter(u=>!a.has(u)&&!h.has(u)&&!c?.contains(u)&&(c=u)),m=i.createRange(),p=s.filter(u=>h.has(u)?(m.selectNode(u),t.compareBoundaryPoints(Range.START_TO_START,m)<=0&&t.compareBoundaryPoints(Range.END_TO_END,m)>=0):!1);return{textless:d,columns:p}}static plainRects(t){return Array.from(t,({left:e,right:i,top:o,bottom:r,width:s,height:a})=>({left:e,right:i,top:o,bottom:r,width:s,height:a}))}static mergeLineRects(t,e,i){let o=l=>e.blockStart(l)+e.blockSize(l),r=l=>e.inlineStart(l)+e.inlineSize(l),s=(l,c)=>Math.min(o(l),o(c))-Math.max(e.blockStart(l),e.blockStart(c))>Math.min(e.blockSize(l),e.blockSize(c))/2&&Math.max(e.inlineStart(l),e.inlineStart(c))-Math.min(r(l),r(c))<=1,a=(l,c,d)=>{let m=Math.min(l.left,c.left),p=Math.max(l.right,c.right),u=Math.min(l.top,c.top),f=Math.max(l.bottom,c.bottom),S={left:m,right:p,top:u,bottom:f,width:p-m,height:f-u};return d?e.isVertical?{...S,left:d.left,right:d.right,width:d.width}:{...S,top:d.top,bottom:d.bottom,height:d.height}:S},h=[];for(let l of[...t].sort((c,d)=>e.inlineStart(c)-e.inlineStart(d))){let c=h.findIndex(m=>s(l,m));if(c<0){h.push(l);continue}let d=h[c];h[c]=a(d,l,i&&(e.blockSize(l)>e.blockSize(d)?l:d))}for(let l of i??[]){let c=h.findIndex(d=>s(l,d));c<0?h.push(l):h[c]=a(h[c],l,h[c])}return h}static isShapeOutline(t){let{lineStyle:e}=t;return t.type===C.Outline&&(t.layout!=="bounds"||e==="wavy"||n.drawsOwnDots(e))}static drawsOwnDots(t){return!!j.UA.WebKit&&t==="dotted"}static dotImage(t,e){let i=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${e?"0 0 1 2":"0 0 2 1"}" preserveAspectRatio="none"><circle cx="0.5" cy="0.5" r="0.5" fill="${t}"/></svg>`;return`url('data:image/svg+xml,${encodeURIComponent(i)}')`}static waveImage(t,e){let[i,o]=e?["0 0 3 6","M1.5 0Q-0.5 1.5 1.5 3T1.5 6"]:["0 0 6 3","M0 1.5Q1.5 -0.5 3 1.5T6 1.5"],r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${i}" preserveAspectRatio="none"><path d="${o}" fill="none" stroke="${t}" stroke-width="1" stroke-linecap="round"/></svg>`;return`url('data:image/svg+xml,${encodeURIComponent(r)}')`}underlineDeclarations(t,e,i,o,r,s){let a=this.underlineWidth(t),[h,l]=e.isVertical?["right","left"]:["bottom","top"],c=r?[h,l]:[h],d=["box-sizing: content-box !important"],m=o==="wavy";if(!m&&!n.drawsOwnDots(o))return d.push(...c.map(y=>`border-${y}: ${a} ${o} ${i} !important`)),r&&d.push(`margin-${l}: calc(-1 * ${a}) !important`),d.push(s?`background: ${s} padding-box !important`:"background-color: transparent !important"),d;let p=m?`calc(3 * ${a})`:a,u=`calc(${m?6:2} * ${a})`;d.push(...c.map(y=>`padding-${y}: ${p} !important`)),r&&d.push(`margin-${l}: calc(-1 * ${p}) !important`);let f=m?n.waveImage(i,e.isVertical):n.dotImage(i,e.isVertical),S=c.map(y=>({position:e.isVertical?`${y} top`:`left ${y}`,size:e.isVertical?`${p} ${u}`:`${u} ${p}`,repeat:e.isVertical?"no-repeat round":"round no-repeat"})),g=s?[...S.map(y=>({...y,image:f,clip:"border-box"})),{image:`linear-gradient(${s}, ${s})`,position:"0 0",size:"auto",repeat:"no-repeat",clip:"content-box"}]:S.map(y=>({...y,image:f,clip:"border-box"}));return d.push(`background-image: ${g.map(y=>y.image).join(", ")} !important`,`background-position: ${g.map(y=>y.position).join(", ")} !important`,`background-size: ${g.map(y=>y.size).join(", ")} !important`,`background-repeat: ${g.map(y=>y.repeat).join(", ")} !important`,`background-clip: ${g.map(y=>y.clip).join(", ")} !important`,"background-color: transparent !important"),d}underlineWidth(t){let{thickness:e}=t.decoration.style;return e===void 0?`${gs}em`:`${e}px`}sizeStrikethroughPattern(t,e,i,o,r){let{type:s,layout:a,lineStyle:h}=t.decoration.style;if(s!==C.Strikethrough||a==="bounds"||!h||h==="solid")return;let l=e.blockSize(r)*i;if(h==="wavy"||n.drawsOwnDots(h)){o.style.setProperty("background-size",e.isVertical?`${l}px ${l*2}px`:`${l*2}px ${l}px`,"important");return}o.style.setProperty(e.isVertical?"border-left-width":"border-top-width",`${l}px`,"important")}outlineMetrics(t){let e=t.decoration.style;if(e.type!==C.Outline)return{stroke:0,wave:0,inset:0};let i=e.thickness??Ph,o=e.lineStyle==="wavy"?i:0,r=e.width==="page"||e.width==="viewport"?(i+zi+o*2)*this.effectiveZoom():0;return{stroke:i,wave:o,inset:r}}outlinePath(t,e,i,o,r,s,a,h){let l=e.isVertical&&!e.isVertLR?-1:1,c=o.map(p=>{let[u,f,S,g]=this.overlayBox(t,e,p,r,s).map(w=>w*i),y=u+S,b=f+g;return l===1?{i0:u,i1:y,b0:f,b1:b}:{i0:u,i1:y,b0:-b,b1:-f}}).sort((p,u)=>p.b0-u.b0),d=[];for(let p of c){let u=d.find(f=>{let S=f[f.length-1];return p.b0>S.b0&&p.b0-S.b1<Math.min(S.b1-S.b0,p.b1-p.b0)&&p.i0<S.i1&&p.i1>S.i0});u?u.push(p):d.push([p])}let m=(p,u)=>e.isVertical?`${u*l} ${p}`:`${p} ${u}`;return d.map(p=>{let u=p.length-1,f=y=>(p[y].b1+p[y+1].b0)/2,S=(y,b)=>f(y)+Math.sign(b)*a,g=[[p[0].i1+a,p[0].b0-a]];for(let y=0;y<u;y++){let b=S(y,p[y].i1-p[y+1].i1);g.push([p[y].i1+a,b],[p[y+1].i1+a,b])}g.push([p[u].i1+a,p[u].b1+a],[p[u].i0-a,p[u].b1+a]);for(let y=u-1;y>=0;y--){let b=S(y,p[y+1].i0-p[y].i0);g.push([p[y+1].i0-a,b],[p[y].i0-a,b])}return g.push([p[0].i0-a,p[0].b0-a]),h?n.wavyPolygon(g,h,m):`M${g.map(([y,b])=>m(y,b)).join(" L")} Z`}).join(" ")}static wavyPolygon(t,e,i){let o=e*3,r=`M${i(...t[0])}`;return t.forEach(([s,a],h)=>{let[l,c]=t[(h+1)%t.length],d=Math.hypot(l-s,c-a);if(d<o){r+=` L${i(l,c)}`;return}let m=Math.round(d/o),[p,u]=[(l-s)/m,(c-a)/m],[f,S]=[-(c-a)/d*e*2,(l-s)/d*e*2];for(let g=0;g<m;g++){let y=g%2?-1:1;r+=` Q${i(s+p*(g+.5)+f*y,a+u*(g+.5)+S*y)} ${i(s+p*(g+1),a+u*(g+1))}`}}),`${r} Z`}computeOverlayRects(t,e,i,o){if(t.decoration?.style?.layout==="bounds")return i.map(u=>o?{left:u.left-o,right:u.right+o,top:u.top-o,bottom:u.bottom+o,width:u.width+o*2,height:u.height+o*2}:u);let r=t.decoration.style,s=r.type,a=s===C.Underline||s===C.Strikethrough,h=s===C.Strikethrough,l=h?r.thickness:void 0,c=h&&r.lineStyle==="wavy",d,m=[];if(a||s===C.Outline||s===C.HighlightUnderline){let u=ts(t.range,["rt","rp"]);u.length&&(m=n.replacedContentRects(t.range),d=a?u:[...u,...m])}d??(d=n.rangeBoxes(t.range));let p=n.mergeLineRects(Nt(d,!0,e.isVertical,a?0:o),e,a?m:void 0);return p=p.sort((u,f)=>e.isVertical?(e.isVertLR?1:-1)*(u.left-f.left):u.top-f.top),p.map(u=>{let f=u;if(h){let S=l!==void 0?l*this.effectiveZoom():e.blockSize(u)*.1,g=c?S*3:S,y=e.blockStart(u)+e.blockSize(u)/2-g/2;f=e.isVertical?{left:y,right:y+g,top:u.top,bottom:u.bottom,width:g,height:u.height}:{top:y,bottom:y+g,left:u.left,right:u.right,height:g,width:u.width}}if(o&&a){let S=o,g=h?0:o,[y,b]=e.isVertical?[g,S]:[S,g];f={left:f.left-y,right:f.right+y,top:f.top-b,bottom:f.bottom+b,width:f.width+y*2,height:f.height+b*2}}return f})}repositionItem(t,e){if(!t.container)return!0;let i=t.decoration.style;if(i.type!==C.Template){let d=i.type??C.Highlight;if(d===C.TextColor||d===C.Mask)return!0}let o=1/this.effectiveZoom(),r=this.scaledExpand(i),s=n.drawnBounds(t),a=this.outlineMetrics(t),h=a.inset,l=this.computeOverlayRects(t,e,s,r);if(n.isShapeOutline(i))return t.container.querySelector("path")?.setAttribute("d",this.outlinePath(t,e,o,l,s,h,zi+a.stroke/2+a.wave,a.wave)),!0;let c=Array.from(t.container.children);return c.length!==l.length?!1:(c.forEach((d,m)=>{this.positionElement(t,e,o,d,l[m],s,h),this.sizeStrikethroughPattern(t,e,o,d,l[m])}),!0)}layout(t){if(this.experimentalHighlights&&!this.notTextFlag?.has(t.id))return this.experimentalLayout(t);let e=this.wnd.document.createElement("div");e.setAttribute("id",t.id),e.dataset.highlightId=t.decoration.id,e.style.setProperty("pointer-events","none");let i=this.overlayContext(),o=1/this.effectiveZoom(),r=this.scaledExpand(t.decoration.style),s=n.drawnBounds(t),a=t.decoration.style,h=this.outlineMetrics(t),l=h.inset,c;if(a.type===C.Template){a.stylesheet&&this.injectCustomStylesheet(a.stylesheet);let m=ps(this.wnd,a.element);if(!m){t.container=e,t.clickableElements=[];return}m.style.setProperty("pointer-events","none"),c=m}else{let m=a,p=m.type??C.Highlight,u=m.tint??tn(p);if(p===C.TextColor){t.container=e,t.clickableElements=[];return}if(p===C.Mask){t.container=e,t.clickableElements=[],this.scheduleMaskUpdate();return}let f=this.getCurrentDarkMode(),S=this.getBackgroundColor(),g=m.enforceContrast!==!1,y=m.lineStyle??"solid";if(n.isShapeOutline(m)){let R="http://www.w3.org/2000/svg",E=this.wnd.document.createElementNS(R,"svg");E.dataset.readium="true",E.style.cssText=`position:absolute;top:0;left:0;width:1px;height:1px;overflow:visible;writing-mode:horizontal-tb;pointer-events:none;z-index:${vi}`;let P=this.wnd.document.createElementNS(R,"path");P.setAttribute("fill","none"),P.setAttribute("stroke",g?Ct(u,S):u),P.setAttribute("stroke-width",String(h.stroke)),y==="dashed"&&P.setAttribute("stroke-dasharray",`${h.stroke*3} ${h.stroke*2}`),y==="dotted"&&(P.setAttribute("stroke-dasharray",`0 ${h.stroke*2}`),P.setAttribute("stroke-linecap","round")),P.setAttribute("d",this.outlinePath(t,i,o,this.computeOverlayRects(t,i,s,r),s,l,zi+h.stroke/2+h.wave,h.wave)),E.append(P),e.append(E),t.container=e,t.clickableElements=[];return}let b=(()=>{switch(p){case C.Underline:{let E=g?Ct(u,S):u,P=m.layout==="bounds";return this.underlineDeclarations(t,i,E,y,P).join("; ")}case C.Strikethrough:{let E=g?Ct(u,S):u;if(m.layout==="bounds"){let P=m.thickness??1,[F,W]=y==="dashed"?[P*3,P*5]:y==="dotted"?[P,P*2]:[],O=F?`repeating-linear-gradient(45deg, black 0 ${F}px, transparent ${F}px ${W}px)`:null;return[`background: repeating-linear-gradient(-45deg, transparent, transparent 19px, ${E} 19px, ${E} ${19+P}px) !important`,"background-color: transparent !important",O?`-webkit-mask-image: ${O} !important`:null,O?`mask-image: ${O} !important`:null,"box-sizing: border-box !important"].filter(Boolean).join("; ")}return y==="wavy"||n.drawsOwnDots(y)?[`background-image: ${y==="wavy"?n.waveImage(E,i.isVertical):n.dotImage(E,i.isVertical)} !important`,`background-repeat: ${i.isVertical?"no-repeat round":"round no-repeat"} !important`,"background-color: transparent !important","box-sizing: border-box !important"].join("; "):y!=="solid"?[`${i.isVertical?"border-left":"border-top"}: 0 ${y} ${E} !important`,"background-color: transparent !important","box-sizing: border-box !important"].join("; "):[`background-color: ${E} !important`,"box-sizing: border-box !important"].join("; ")}case C.Outline:let R=g?Ct(u,S):u;return[`outline: ${h.stroke}px ${y} ${R} !important`,`outline-offset: ${zi}px !important`,"background-color: transparent !important","box-sizing: border-box !important"].join("; ");case C.HighlightUnderline:{let E=g?Ct(u,S):u,{r:P,g:F,b:W}=Rt(E),O=`rgba(${P}, ${F}, ${W}, 0.3)`,ot=m.layout==="bounds";return this.underlineDeclarations(t,i,E,y,ot,O).join("; ")}case C.Highlight:default:return[`background-color: ${g?Ct(u,S):u} !important`,`mix-blend-mode: ${f?"exclusion":"multiply"} !important`,"opacity: 1 !important","box-sizing: border-box !important","transform: translateZ(0) !important"].join("; ")}})(),w=this.wnd.document.createElement("template");w.innerHTML=`<div data-readium="true" class="readium-${p}" style="${b}"></div>`.trim(),c=w.content.firstElementChild}let d=this.computeOverlayRects(t,i,s,r);for(let m of d){let p=c.cloneNode(!0);p.style.setProperty("pointer-events","none"),this.positionElement(t,i,o,p,m,s,l),this.sizeStrikethroughPattern(t,i,o,p,m),e.append(p)}t.container=e,t.clickableElements=Array.from(e.querySelectorAll("[data-activable='1']")),t.clickableElements.length||(t.clickableElements=Array.from(e.children))}renderLayout(t){t.forEach(e=>this.pendingRender.add(e)),this.wnd.cancelAnimationFrame(this.currentRender),this.currentRender=this.wnd.requestAnimationFrame(()=>{t=Array.from(this.pendingRender).filter(e=>this.items.includes(e)&&(!this.experimentalHighlights||!!this.notTextFlag?.has(e.id))),this.pendingRender.clear(),t.length!==0&&this.requireContainer().append(...t.map(e=>e.container).filter(e=>!!e))})}requireShadowHost(){return(!this.shadowHost||!this.shadowRoot)&&(this.shadowHost=this.wnd.document.createElement("div"),this.shadowHost.style.cssText="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none",this.wnd.document.body.appendChild(this.shadowHost),this.shadowRoot=this.shadowHost.attachShadow({mode:"open"})),this.shadowHost}overlayContext(){return Ft(this.wnd,this.requireShadowHost())}requireContainer(t=!1){if(t){let e;return this.wnd.document.getElementById(`${this.id}-style`)?e=this.wnd.document.getElementById(`${this.id}-style`):(e=this.wnd.document.createElement("style"),e.dataset.readium="true",e.id=`${this.id}-style`,this.wnd.document.head.appendChild(e)),e}return this.container||(this.requireShadowHost(),this.container=this.wnd.document.createElement("div"),this.container.setAttribute("id",this.id),this.container.dataset.group=this.name,this.container.dataset.readium="true",this.container.style.setProperty("pointer-events","none"),this.container.style.display="contents",this.shadowRoot.appendChild(this.container)),this.container}getCurrentDarkMode(){return Ko(this.wnd,"--USER__appearance")==="readium-night-on"||ai(this.getBackgroundColor())}getBackgroundColor(){return Ko(this.wnd,"--USER__backgroundColor")||this.wnd.getComputedStyle(this.wnd.document.documentElement).getPropertyValue("background-color")}scheduleMaskUpdate(){this.maskFrame||(this.maskFrame=this.wnd.requestAnimationFrame(()=>{this.maskFrame=0,this.updateSharedMask()}))}removeShadowHost(){this.shadowHost?.remove(),this.shadowHost=void 0,this.shadowRoot=void 0}opaqueBackgroundColor(){let t=this.getBackgroundColor().trim();return!t||t==="transparent"||/^rgba\(.*,\s*(0|0?\.0+)\s*\)$|\/\s*(0|0?\.0+)\s*\)$/.test(t)?void 0:t}updateSharedMask(){let t=this.items.filter(g=>g.decoration.style?.type===C.Mask);if(t.length===0){this.maskSvg&&(this.maskSvg.remove(),this.maskSvg=void 0),this.container||this.removeShadowHost();return}this.maskSvg&&(this.maskSvg.style.display="none");let e=this.overlayContext(),i=1/this.effectiveZoom(),o=this.wnd.document.documentElement,r=o.scrollWidth*i,s=o.scrollHeight*i,a=this.wnd.document.scrollingElement,h=(((e.isVertical?!e.isVertLR:Go(this.wnd,o))?a.clientWidth-a.scrollWidth:0)-a.scrollLeft+e.xDocOffset)*i,l=(-a.scrollTop+e.yDocOffset)*i,c=[];for(let g of t){let y=g.decoration.style,b=y.layout??"boxes",w=y.width??"wrap",R=this.scaledExpand(y),E=n.drawnBounds(g),P=b==="bounds"?E.map(F=>R?{left:F.left-R,top:F.top-R,right:F.right+R,bottom:F.bottom+R,width:F.width+R*2,height:F.height+R*2}:F):Nt(n.rangeBoxes(g.range),!1,!1,R);for(let F of P){let W;switch(w){case"viewport":{let O=Math.floor(e.inlineStart(F)/e.viewportInlineSize)*e.viewportInlineSize;W=e.toRect(O,e.blockStart(F),e.viewportInlineSize,e.blockSize(F));break}case"page":{let O=Math.floor(e.inlineStart(F)/e.pageInlineSize)*e.pageInlineSize;W=e.toRect(O,e.blockStart(F),e.pageInlineSize,e.blockSize(F));break}case"bounds":{let O=E[n.fragmentIndex(E,F,e)];W=e.toRect(e.inlineStart(O),e.blockStart(F),e.inlineSize(O),e.blockSize(F));break}default:W=e.toRect(e.inlineStart(F),e.blockStart(F),e.inlineSize(F),e.blockSize(F))}c.push(W)}}let d=this.closeInterlines(e,c).map(g=>{let y=(g.left+e.xDocOffset)*i,b=(g.top+e.yDocOffset)*i,w=(g.right+e.xDocOffset)*i,R=(g.bottom+e.yDocOffset)*i;return`M${y} ${b} H${w} V${R} H${y} Z`}).join(" "),m="http://www.w3.org/2000/svg";if(!this.maskSvg){this.requireShadowHost(),this.maskSvg=this.wnd.document.createElementNS(m,"svg"),this.maskSvg.style.cssText=`position:absolute;top:0;left:0;width:${r}px;height:${s}px;pointer-events:none;z-index:${vi-1}`,this.maskSvg.dataset.readium="true";let g=this.wnd.document.createElementNS(m,"defs"),y=this.wnd.document.createElementNS(m,"mask"),b=`${this.id}-mask-holes`;y.setAttribute("id",b),y.setAttribute("maskUnits","userSpaceOnUse");let w=this.wnd.document.createElementNS(m,"rect");w.setAttribute("fill","white");let R=this.wnd.document.createElementNS(m,"path");R.setAttribute("fill","black"),y.append(w,R),g.appendChild(y),this.maskSvg.appendChild(g);let E=this.wnd.document.createElementNS(m,"rect");E.setAttribute("id",`${this.id}-mask-rect`),E.setAttribute("mask",`url(#${b})`),E.style.pointerEvents="none",this.maskSvg.appendChild(E),this.shadowRoot.appendChild(this.maskSvg)}this.maskSvg.style.display="",this.maskSvg.style.left=`${h}px`,this.maskSvg.style.top=`${l}px`,this.maskSvg.style.width=`${r}px`,this.maskSvg.style.height=`${s}px`,this.maskSvg.setAttribute("viewBox",`${h} ${l} ${r} ${s}`);let p=this.maskSvg.querySelector("mask");p?.setAttribute("x",String(h)),p?.setAttribute("y",String(l)),p?.setAttribute("width",String(r)),p?.setAttribute("height",String(s));let u=this.maskSvg.querySelector("mask > rect");u?.setAttribute("x",String(h)),u?.setAttribute("y",String(l)),u?.setAttribute("width",String(r)),u?.setAttribute("height",String(s));let f=this.maskSvg.querySelector("mask > path");f&&f.setAttribute("d",d);let S=this.maskSvg.querySelector(":scope > rect");if(S){let g=t[0].decoration.style.tint,y=g?void 0:this.opaqueBackgroundColor(),b=g??y??tn(C.Mask),w=y?"0.5":"1";S.setAttribute("x",String(h)),S.setAttribute("y",String(l)),S.setAttribute("width",String(r)),S.setAttribute("height",String(s)),S.setAttribute("fill",b),S.setAttribute("fill-opacity",w)}}closeInterlines(t,e){let i=e.map(s=>({i0:t.inlineStart(s),i1:t.inlineStart(s)+t.inlineSize(s),b0:t.blockStart(s),b1:t.blockStart(s)+t.blockSize(s)})).sort((s,a)=>s.b0-a.b0),o=i.map(s=>s.b1),r=i.map(s=>s.b0);return i.forEach((s,a)=>{let h=i.flatMap((d,m)=>d.b0>=s.b1&&d.i0<s.i1&&d.i1>s.i0&&d.b0-s.b1<Math.min(s.b1-s.b0,d.b1-d.b0)?[m]:[]);if(h.length===0)return;let l=i[h[0]],c=(s.b1+l.b0)/2;o[a]=c;for(let d of h)i[d].b0<l.b1&&(r[d]=Math.min(r[d],c))}),i.map((s,a)=>t.toRect(s.i0,r[a],s.i1-s.i0,o[a]-r[a]))}injectCustomStylesheet(t){let e=`${this.id}-custom-style`,i=this.wnd.document.getElementById(e);i||(i=this.wnd.document.createElement("style"),i.id=e,i.dataset.readium="true",this.wnd.document.head.appendChild(i)),i.innerHTML=t}clearContainer(){if(this.experimentalHighlights){let t=this.wnd.CSS.highlights;for(let e of this._tintSubKeys.values())t.delete(e);this._tintSubKeys.clear(),this._subKeyCounter=0}this.wnd.document.getElementById(`${this.id}-custom-style`)?.remove(),this.container&&(this.container.remove(),this.container=void 0)}},_s=class Re extends st{constructor(){super(...arguments),this.observedResizeTargets=new Map,this.resizeFrame=0,this.lastGroupId=0,this.groups=new Map,this.handleResizer=this.handleResize.bind(this),this.scrollScheduled=!1,this.handleScroller=this.handleScroll.bind(this)}cleanup(){this.groups.forEach(t=>t.destroy()),this.groups.clear(),this.observedResizeTargets.clear()}updateHighlightStyles(){this.groups.forEach(t=>{t.requestLayout()})}handleResize(){this.wnd.clearTimeout(this.resizeFrame),this.resizeFrame=this.wnd.setTimeout(()=>{this.groups.forEach(t=>t.requestLayout())},50)}handleScroll(){this.scrollScheduled||(this.scrollScheduled=!0,this.wnd.requestAnimationFrame(()=>{this.scrollScheduled=!1,this.groups.forEach(t=>{t.hasOverlayItems&&t.repositionOverlays()})}))}mount(t,e){return this.wnd=t,e.register("decorate",Re.moduleName,(i,o)=>{let r=i;(r.action==="add"||r.action==="update")&&r.decoration.locator&&(r.decoration.locator=I.deserialize(r.decoration.locator)),this.groups.has(r.group)||this.groups.set(r.group,new on(t,e,`readium-decoration-${this.lastGroupId++}`,r.group));let s=this.groups.get(r.group);switch(r.action){case"add":s?.add(r.decoration);break;case"remove":s?.remove(r.decoration.id);break;case"clear":s?.clear();break;case"update":s?.update(r.decoration);break}o(!0)}),e.register("decoration_resize",Re.moduleName,(i,o)=>{let r=i;r.action==="watch"?this.addDecorationResizeTarget(r.selector):this.removeDecorationResizeTarget(r.selector),o(!0)}),e.register("decoration_activatable",Re.moduleName,(i,o)=>{let r=i,s=this.groups.get(r.group);s&&(s.activatable=r.activatable),o(!0)}),e.register("decoration_hoverable",Re.moduleName,(i,o)=>{let r=i,s=this.groups.get(r.group);s&&(s.hoverable=r.hoverable),o(!0)}),this.resizeObserver=new ResizeObserver(()=>t.requestAnimationFrame(()=>this.handleResize())),this.resizeObserver.observe(t.document.documentElement),t.addEventListener("orientationchange",this.handleResizer),t.addEventListener("resize",this.handleResizer),t.addEventListener("scroll",this.handleScroller,{passive:!0,capture:!0}),this.styleObserver=new MutationObserver(i=>{i.some(o=>o.type==="attributes"&&o.attributeName==="style"&&o.oldValue!==o.target.getAttribute("style"))&&this.updateHighlightStyles()}),this.styleObserver.observe(t.document.documentElement,{attributes:!0,attributeFilter:["style"],attributeOldValue:!0}),e.log("Decorator Mounted"),!0}unmount(t,e){return t.removeEventListener("orientationchange",this.handleResizer),t.removeEventListener("resize",this.handleResizer),t.removeEventListener("scroll",this.handleScroller,{capture:!0}),e.unregisterAll(Re.moduleName),this.resizeObserver.disconnect(),this.styleObserver.disconnect(),this.cleanup(),e.log("Decorator Unmounted"),!0}addDecorationResizeTarget(t){let e=this.observedResizeTargets.get(t);e&&this.resizeObserver.unobserve(e);let i=this.wnd.document.querySelector(t);i?(this.resizeObserver.observe(i),this.observedResizeTargets.set(t,i)):this.observedResizeTargets.delete(t)}removeDecorationResizeTarget(t){let e=this.observedResizeTargets.get(t);e&&(this.resizeObserver.unobserve(e),this.observedResizeTargets.delete(t))}};_s.moduleName="decorator";var nn=_s;var bs=class Qt extends st{wndOnErr(t){this.comms?.send("error",{message:t.message,filename:t.filename,lineno:t.lineno,colno:t.colno})}mount(t,e){return this.comms=e,t.addEventListener("error",this.wndOnErr,!1),e.register("get_properties",Qt.moduleName,(i,o)=>{je(t),o(!0)}),e.register("update_properties",Qt.moduleName,(i,o)=>{Ri(t,i),o(!0)}),e.register("set_property",Qt.moduleName,(i,o)=>{let r=i;Ot(t,r[0],r[1]),o(!0)}),e.register("remove_property",Qt.moduleName,(i,o)=>{Kt(t,i),o(!0)}),e.register("activate",Qt.moduleName,(i,o)=>{o(!0)}),e.log("WebPubSetup Mounted"),!0}unmount(t,e){return e.unregisterAll(Qt.moduleName),t.removeEventListener("error",this.wndOnErr),e.log("WebPubSetup Unmounted"),!0}};bs.moduleName="webpub_setup";var vs=bs;var ws=class rn extends st{constructor(){super(...arguments),this.styleElement=null,this.beforePrintHandler=null,this.configApplied=!1}setupPrintProtection(t,e){if(!e.disable)return;let i=t.document.createElement("style");i.textContent=`
            @media print {
                body * {
                    display: none !important;
                }
                body::after {
                    content: "${e.watermark||"Printing has been disabled"}";
                    font-size: 200%;
                    display: block;
                    text-align: center;
                    margin-top: 50vh;
                    transform: translateY(-50%);
                }
            }
        `,t.document.head.appendChild(i),this.styleElement=i,this.beforePrintHandler=o=>(o.preventDefault(),!1),t.addEventListener("beforeprint",this.beforePrintHandler)}registerPrintHandlers(){this.comms?.register("print_protection",rn.moduleName,t=>{let e=t;return this.configApplied||(this.configApplied=!0,this.setupPrintProtection(this.wnd,e),this.comms?.log("Print protection configuration applied")),!0})}mount(t,e){return this.wnd=t,this.comms=e,this.registerPrintHandlers(),!0}unmount(t,e){return this.beforePrintHandler&&(t.removeEventListener("beforeprint",this.beforePrintHandler),this.beforePrintHandler=null),this.styleElement?.parentNode&&(this.styleElement.parentNode.removeChild(this.styleElement),this.styleElement=null),this.comms?.unregisterAll(rn.moduleName),this.configApplied=!1,!0}};ws.moduleName="print_protection";var Rs=ws;var Cs="readium-cjk-vertical-snapper-style",Es=class tt extends U{constructor(){super(...arguments),this.patternAnalyzer=null,this.lastScrollTime=0,this.isScrollProtectionEnabled=!1,this.initialScrollHandled=!1,this.isScrolling=!1,this.lastScrollLeft=0,this.isResizing=!1,this.resizeDebounce=null,this.verticalLR=!1,this.handleScroll=t=>{if(this.comms.ready&&!this.isResizing){if(!this.initialScrollHandled){this.lastScrollLeft=Math.abs(this.doc().scrollLeft),this.initialScrollHandled=!0,this.reportProgress();return}this.isScrolling||(this.isScrolling=!0,this.wnd.requestAnimationFrame(()=>{this.reportProgress();let e=Math.abs(this.doc().scrollLeft),i=e-this.lastScrollLeft;if(this.lastScrollLeft=e,this.isScrollProtectionEnabled&&Math.abs(i)>5){let o=Date.now(),r=o-(this.lastScrollTime||o);if(this.patternAnalyzer&&this.patternAnalyzer.analyze(i>0?"down":"up",Math.abs(i),r)){let s=t.target&&"tagName"in t.target?{tagName:t.target.tagName}:null;this.comms?.send("content_protection",{type:"suspicious_scrolling",timestamp:Date.now(),scrollDelta:i,scrollDirection:i>0?"left":"right",targetElement:s})}this.lastScrollTime=o}this.comms.send("scroll",i),this.isScrolling=!1}))}}}doc(){return this.wnd.document.scrollingElement}scrollable(){return Math.max(0,this.doc().scrollWidth-this.wnd.innerWidth)}hasScrolledPast(t){let e=t.getBoundingClientRect(),i=this.wnd.innerWidth/2,o=this.wnd.innerWidth*U.CENTER_TOLERANCE;return this.verticalLR?e.right<=i+o:e.left>=i-o}inCenterBand(t){let e=t.getBoundingClientRect(),i=this.wnd.innerWidth/2,o=this.wnd.innerWidth*U.CENTER_TOLERANCE,r=i-o,s=i+o;return e.width===0?e.left<=s&&e.left>=r:Math.max(0,Math.min(e.right,s)-Math.max(e.left,r))/e.width>=U.CENTER_TOLERANCE}fragmentStart(t){return t.getBoundingClientRect().left+Math.abs(this.doc().scrollLeft)}currentScrollExtent(){return{pos:Math.abs(this.doc().scrollLeft),size:this.wnd.innerWidth}}rectStart(t){let e=Math.abs(this.doc().scrollLeft);return this.verticalLR?t.left+e:e+this.wnd.innerWidth-t.right}reportProgress(t){if(!this.comms.ready)return;let e=this.doc().scrollWidth,i=this.wnd.innerWidth,o=Math.max(1,e-i),r=Math.abs(this.doc().scrollLeft),s=Math.max(0,Math.min(1,r/o)),a=Math.max(0,Math.min(1,(r+i)/e));this.comms.send("progress",{start:s,end:a,fragmentId:t!==void 0?t:this.currentTimelineFragment(),visibleFragmentIds:this.sortedVisibleFragmentIds()}),this.sendTextLayout()}enableScrollProtection(){this.patternAnalyzer||(this.patternAnalyzer=new vt(we),this.isScrollProtectionEnabled=!0,this.comms?.log("Scroll protection enabled"))}mount(t,e){this.wnd=t,this.comms=e,this.initialScrollHandled=!1,this.lastScrollLeft=0,this.isResizing=!1,this.verticalLR=Vo(t),this.resizeDebounce&&(this.wnd.clearTimeout(this.resizeDebounce),this.resizeDebounce=null),t.navigator.epubReadingSystem&&(t.navigator.epubReadingSystem.layoutStyle="scrolling");let i=t.document.createElement("style");return i.dataset.readium="true",i.id=Cs,i.textContent=`
        * {
            scrollbar-width: none;
        }
        body::-webkit-scrollbar {
            display: none;
        }
        html {
            overflow-x: auto !important;
            overflow-y: hidden !important;
        }
        `,t.document.head.appendChild(i),this.resizeObserver=new ResizeObserver(()=>{this.resizeDebounce&&this.wnd.clearTimeout(this.resizeDebounce),this.isResizing=!0,this.resizeDebounce=this.wnd.setTimeout(()=>{this.isResizing=!1,this.resizeDebounce=null,this.refreshFragmentStarts(),this.reportProgress(),this.sendTextLayout(!0)},50)}),this.resizeObserver.observe(t.document.body),t.addEventListener("scroll",this.handleScroll,{passive:!0}),e.register("force_webkit_recalc",tt.moduleName,()=>{ve(this.wnd);let o=this.doc().scrollLeft;this.verticalLR?this.doc().scrollLeft=o>1?o-1:o+1:this.doc().scrollLeft=o<-1?o+1:o-1,this.doc().scrollLeft=o}),this.registerTextLayout(t,e,tt.moduleName),this.registerNavigationLock(t,e,tt.moduleName),e.register("go_progression",tt.moduleName,(o,r)=>{let s=o;if(s<0||s>1){e.send("error",{message:"go_progression must be given a position from 0.0 to 1.0"}),r(!1);return}this.wnd.requestAnimationFrame(()=>{let a=this.scrollable()*s;this.doc().scrollLeft=this.verticalLR?a:-a,this.reportProgress(this.fragmentFromGeometry()),T(this.wnd),r(!0)})}),e.register("go_id",tt.moduleName,(o,r)=>{let s=t.document.getElementById(o);if(!s){r(!1);return}this.wnd.requestAnimationFrame(()=>{this.doc().scrollLeft+=s.getBoundingClientRect().left-t.innerWidth/2;let a=o;this.reportProgress(this.timelineEntries.has(a)?a:this.nearestPrecedingTimelineEntry(s)),T(this.wnd),r(!0)})}),e.register("go_text",tt.moduleName,(o,r)=>{let s=U.rangeOf(t,o);if(!s){r(!1);return}this.wnd.requestAnimationFrame(()=>{this.doc().scrollLeft+=s.getBoundingClientRect().left-t.innerWidth/2,this.reportProgress(this.nearestPrecedingTimelineEntry(s.startContainer)),T(this.wnd),r(!0)})}),e.register("go_start",tt.moduleName,(o,r)=>{if(this.doc().scrollLeft===0)return r(!1);this.doc().scrollLeft=0,this.reportProgress(this.firstFragmentIfReached()),r(!0)}),e.register("go_end",tt.moduleName,(o,r)=>{if(Math.abs(this.doc().scrollLeft)===this.scrollable())return r(!1);this.doc().scrollLeft=this.verticalLR?this.scrollable():-this.scrollable(),this.reportProgress(this.sortedFragmentIds[this.sortedFragmentIds.length-1]),r(!0)}),e.register(["go_next","go_prev"],tt.moduleName,(o,r)=>r(!1)),e.register("unfocus",tt.moduleName,(o,r)=>{T(this.wnd),r(!0)}),e.register("scroll_protection",tt.moduleName,(o,r)=>{this.enableScrollProtection(),r(!0)}),e.register("focus",tt.moduleName,(o,r)=>{this.reportProgress(),r(!0)}),e.register("first_visible_locator",tt.moduleName,(o,r)=>{let s=Lt(t,!0);this.comms.send("first_visible_locator",s.serialize()),r(!0)}),e.register("timeline_entries",tt.moduleName,(o,r)=>{this.updateTimelineEntries(Array.isArray(o)?o:[],t),r(!0)}),e.log("CJKVerticalSnapper Mounted"),!0}unmount(t,e){return e.unregisterAll(tt.moduleName),this.unwatchTextLayout(),this.unlockNavigation(t),this.resizeObserver.disconnect(),this.handleScroll&&t.removeEventListener("scroll",this.handleScroll),t.document.getElementById(Cs)?.remove(),this.patternAnalyzer&&(this.patternAnalyzer.clear(),this.patternAnalyzer=null,this.isScrollProtectionEnabled=!1),this.timelineEntries.clear(),this.cachedFragmentIds=[],this.sortedFragmentIds=[],this.cachedFragmentStarts.clear(),e.log("CJKVerticalSnapper Unmounted"),!0}};Es.moduleName="cjk_vertical_snapper";var Ps=Es;var sn=["fixed_setup","decorator","peripherals","print_protection"],an=["reflowable_setup","decorator","peripherals","column_snapper","scroll_snapper","cjk_vertical_snapper","print_protection"];var Ce=new Map([ms,hs,vs,$r,rs,nn,Wr,Gr,Ps,Rs].map(n=>[n.moduleName,n]));var kt=class{constructor(t=window,e=[]){this.loadedModules=[],this.wnd=t,t._readium_cssSelectorGenerator??(t._readium_cssSelectorGenerator={getCssSelector:Io}),this.comms=new We(t);let i=[...new Set(e)];if(i.length){if(typeof t>"u")throw Error("Loader is not in a web browser");t.parent!==t&&this.comms.log("Loader is probably in a frame"),this.loadedModules=i.map(o=>{let r=this.loadModule(o);if(r)return r.mount(this.wnd,this.comms),r}).filter(o=>o!==void 0)}}loadModule(t){let e=Ce.get(t);return e===void 0?(this.comms.log(`Module "${name}" does not exist in the library`),e):new e}addModule(t){let e=this.loadModule(t);return!e||!e.mount(this.wnd,this.comms)?!1:(this.loadedModules.push(e),!0)}removeModule(t){let e=Ce.get(t);if(e===void 0)return this.comms.log(`Module "${t}" does not exist in the library`),!1;let i=this.loadedModules.findIndex(o=>o instanceof e);return i<0?!1:(this.loadedModules[i].unmount(this.wnd,this.comms),this.loadedModules.splice(i,1),!0)}destroy(){this.comms.destroy(),this.loadedModules.forEach(t=>t.unmount(this.wnd,this.comms)),this.loadedModules=[]}};var ln={type:"developer_tools",keyCombos:[{keyCode:73,meta:!0,alt:!0},{keyCode:73,ctrl:!0,shift:!0},{keyCode:74,meta:!0,alt:!0},{keyCode:74,ctrl:!0,shift:!0},{keyCode:85,meta:!0,alt:!0},{keyCode:67,meta:!0,alt:!0},{keyCode:67,meta:!0,shift:!0},{keyCode:67,ctrl:!0,shift:!0},{keyCode:65,meta:!0,alt:!0},{keyCode:84,meta:!0,shift:!0,alt:!0},{keyCode:67,shift:!0,alt:!0},{keyCode:123},{keyCode:123,shift:!0},{keyCode:123,ctrl:!0,shift:!0},{keyCode:123,meta:!0,alt:!0}]},hn={type:"select_all",keyCombos:[{keyCode:65,meta:!0},{keyCode:65,ctrl:!0}]},cn={type:"print",keyCombos:[{keyCode:80,meta:!0},{keyCode:80,ctrl:!0},{keyCode:80,meta:!0,shift:!0},{keyCode:80,ctrl:!0,shift:!0},{keyCode:80,meta:!0,alt:!0},{keyCode:80,ctrl:!0,alt:!0}]},dn={type:"save",keyCombos:[{keyCode:83,meta:!0},{keyCode:83,ctrl:!0}]};var mn=class{mergeKeyboardPeripherals(t,e=[]){let i=[],o=e.filter(s=>!["developer_tools","select_all","print","save"].includes(s.type));t.disableSelectAll&&i.push(hn),t.disableSave&&i.push(dn),t.monitorDevTools&&i.push(ln),t.protectPrinting?.disable&&i.push(cn);let r=[...i];for(let s of o){let a=s.keyCombos.filter(h=>!i.some(l=>l.keyCombos.some(c=>h.keyCode===c.keyCode&&h.ctrl===c.ctrl&&h.shift===c.shift&&h.alt===c.alt&&h.meta===c.meta&&(r.includes(l)||h.condition===c.condition))));a.length>0&&i.push({...s,keyCombos:a})}return i}},Oi=class n extends mn{constructor(){super(...arguments),this.viewportWatchers=new Set}watchViewport(t){return this.viewportWatchers.add(t),()=>{this.viewportWatchers.delete(t)}}notifyViewportChange(t){let e=this.viewport,i={readingOrder:[...e.readingOrder],progressions:new Map([...e.progressions].map(([o,r])=>[o,{...r}])),positions:e.positions?[...e.positions]:null};this.notifiedViewport&&n.sameViewport(this.notifiedViewport,i)||(this.notifiedViewport=i,t(i),this.viewportWatchers.forEach(o=>o(i)))}static sameViewport(t,e){let i=(o,r)=>o===r||!!o&&!!r&&o.length===r.length&&o.every((s,a)=>s===r[a]);return i(t.readingOrder,e.readingOrder)&&i(t.positions,e.positions)&&t.readingOrder.every(o=>t.progressions.get(o)?.start===e.progressions.get(o)?.start&&t.progressions.get(o)?.end===e.progressions.get(o)?.end)}goLeft(t=!1,e){this.readingProgression===x.ltr?this.goBackward(t,e):this.readingProgression===x.rtl&&this.goForward(t,e)}goRight(t=!1,e){this.readingProgression===x.ltr?this.goForward(t,e):this.readingProgression===x.rtl&&this.goBackward(t,e)}};var xs=new Set(Object.values(C));function un(n,t){return n===C.TextColor?typeof window<"u"&&"Highlight"in window:xs.has(n)?!0:!!t?.[n]}function $e(n,t){let{style:e}=n;if(e.type===C.Template){let i=e;return{...n,style:{...i,element:Fs(i,n)}}}if(e.type&&t?.[e.type]){let i=t[e.type];return{...n,style:{type:C.Template,layout:i.layout,width:i.width,stylesheet:i.stylesheet,element:Fs(i,n)}}}return n}function Fs(n,t){return typeof n.element=="function"?n.element(t):n.element}function Fh(n,t){if(n.type!==t.type)return!1;if(n.type===C.Template){let o=n,r=t;return o.layout===r.layout&&o.width===r.width&&o.stylesheet===r.stylesheet}let e=n,i=t;return e.tint===i.tint&&e.layout===i.layout&&e.width===i.width&&(e.enforceContrast??!0)===(i.enforceContrast??!0)&&(e.expand??0)===(i.expand??0)&&e.thickness===i.thickness&&e.lineStyle===i.lineStyle}function pn(n,t){return n.locator.href===t.locator.href&&JSON.stringify(n.locator.locations?.serialize?.()??n.locator.locations)===JSON.stringify(t.locator.locations?.serialize?.()??t.locator.locations)&&JSON.stringify(n.locator.text??null)===JSON.stringify(t.locator.text??null)&&Fh(n.style,t.style)&&JSON.stringify(n.extras??null)===JSON.stringify(t.extras??null)}var xh=1e4,kh=5e3,te=class{constructor(t,e){this.registry=new Map,this._ready=!1,this.listenerBuffer=[],this.visibleTime=0,this.visibleSince=document.hidden?void 0:performance.now(),this.visibilityHandler=this.handleVisibility.bind(this),this.handler=this.handle.bind(this),this.wnd=t,this.origin=e;try{this.channelId=window.crypto.randomUUID()}catch{this.channelId=Se()}this.startGc(),window.addEventListener("message",this.handler),this.send("_ping",void 0)}set listener(t){this.listenerBuffer.length>0&&this.listenerBuffer.forEach(e=>t(e[0],e[1])),this.listenerBuffer=[],this._listener=t}clearListener(){typeof this._listener=="function"&&(this._listener=void 0)}startGc(){this.gc===void 0&&(this.handleVisibility(),document.addEventListener("visibilitychange",this.visibilityHandler),this.gc=setInterval(()=>{let t=this.visibleNow();this.registry.forEach((e,i)=>{t-e.time>xh&&(console.warn(i,"event for",e.key,"was never handled!"),this.registry.delete(i))})},kh))}stopGc(){this.visibleTime=this.visibleNow(),this.visibleSince=void 0,document.removeEventListener("visibilitychange",this.visibilityHandler),clearInterval(this.gc),this.gc=void 0}visibleNow(){return this.visibleTime+(this.visibleSince===void 0?0:performance.now()-this.visibleSince)}handleVisibility(){document.hidden?(this.visibleTime=this.visibleNow(),this.visibleSince=void 0):this.visibleSince===void 0&&(this.visibleSince=performance.now())}halt(){this._ready=!1,window.removeEventListener("message",this.handler),this.stopGc(),this._listener=void 0,this.registry.clear()}resume(){window.addEventListener("message",this.handler),this.startGc(),this._ready=!0}handle(t){let e=t.data;if(!e._readium){console.warn("Ignoring",e);return}if(e._channel===this.channelId)switch(e.key){case"_ack":{if(!e.id)return;let i=this.registry.get(e.id);if(!i)return;this.registry.delete(e.id),i.cb(!!e.data);return}case"_pong":this._ready=!0;default:{if(!this.ready)return;typeof this._listener=="function"?this._listener(e.key,e.data):this.listenerBuffer.push([e.key,e.data])}}}get ready(){return this._ready}send(t,e,i,o=!1,r=[]){let s=Se();return i&&this.registry.set(s,{cb:i,time:this.visibleNow(),key:t}),this.wnd.postMessage({_readium:zt,_channel:this.channelId,id:s,data:e,key:t,strict:o},"/",r),s}};var At=class{constructor(t,e){this.config=t,this.onUpdate=e,this.unsubs=[],this.conditionValues=new Map}setup(){let t=!0,e=new Map;this.config.forEach(i=>i.keyCombos.forEach(o=>{if(o.condition){let r=e.get(o.condition)??[];r.push(o),e.set(o.condition,r)}})),e.forEach((i,o)=>{let r=o.subscribe(s=>{i.forEach(a=>this.conditionValues.set(a,s)),t||this.onUpdate(this.buildSerializable())});this.unsubs.push(r)}),t=!1,this.onUpdate(this.buildSerializable())}buildSerializable(){return this.config.map(t=>({...t,keyCombos:t.keyCombos.filter(e=>!e.condition||this.conditionValues.get(e)===!0).map(({condition:e,...i})=>i)})).filter(t=>t.keyCombos.length>0)}destroy(){this.unsubs.forEach(t=>t()),this.unsubs=[],this.conditionValues.clear()}};function Li(){let n=Promise.resolve();return t=>{let e=n.then(t);return n=e.catch(()=>{}),e}}var gn,ks;function Ts(){if(ks)return gn;ks=1;function n(o){if(typeof o!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(o))}function t(o,r){for(var s="",a=0,h=-1,l=0,c,d=0;d<=o.length;++d){if(d<o.length)c=o.charCodeAt(d);else{if(c===47)break;c=47}if(c===47){if(!(h===d-1||l===1))if(h!==d-1&&l===2){if(s.length<2||a!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var m=s.lastIndexOf("/");if(m!==s.length-1){m===-1?(s="",a=0):(s=s.slice(0,m),a=s.length-1-s.lastIndexOf("/")),h=d,l=0;continue}}else if(s.length===2||s.length===1){s="",a=0,h=d,l=0;continue}}r&&(s.length>0?s+="/..":s="..",a=2)}else s.length>0?s+="/"+o.slice(h+1,d):s=o.slice(h+1,d),a=d-h-1;h=d,l=0}else c===46&&l!==-1?++l:l=-1}return s}function e(o,r){var s=r.dir||r.root,a=r.base||(r.name||"")+(r.ext||"");return s?s===r.root?s+a:s+o+a:a}var i={resolve:function(){for(var o="",r=!1,s,a=arguments.length-1;a>=-1&&!r;a--){var h;a>=0?h=arguments[a]:(s===void 0&&(s=process.cwd()),h=s),n(h),h.length!==0&&(o=h+"/"+o,r=h.charCodeAt(0)===47)}return o=t(o,!r),r?o.length>0?"/"+o:"/":o.length>0?o:"."},normalize:function(o){if(n(o),o.length===0)return".";var r=o.charCodeAt(0)===47,s=o.charCodeAt(o.length-1)===47;return o=t(o,!r),o.length===0&&!r&&(o="."),o.length>0&&s&&(o+="/"),r?"/"+o:o},isAbsolute:function(o){return n(o),o.length>0&&o.charCodeAt(0)===47},join:function(){if(arguments.length===0)return".";for(var o,r=0;r<arguments.length;++r){var s=arguments[r];n(s),s.length>0&&(o===void 0?o=s:o+="/"+s)}return o===void 0?".":i.normalize(o)},relative:function(o,r){if(n(o),n(r),o===r||(o=i.resolve(o),r=i.resolve(r),o===r))return"";for(var s=1;s<o.length&&o.charCodeAt(s)===47;++s);for(var a=o.length,h=a-s,l=1;l<r.length&&r.charCodeAt(l)===47;++l);for(var c=r.length,d=c-l,m=h<d?h:d,p=-1,u=0;u<=m;++u){if(u===m){if(d>m){if(r.charCodeAt(l+u)===47)return r.slice(l+u+1);if(u===0)return r.slice(l+u)}else h>m&&(o.charCodeAt(s+u)===47?p=u:u===0&&(p=0));break}var f=o.charCodeAt(s+u),S=r.charCodeAt(l+u);if(f!==S)break;f===47&&(p=u)}var g="";for(u=s+p+1;u<=a;++u)(u===a||o.charCodeAt(u)===47)&&(g.length===0?g+="..":g+="/..");return g.length>0?g+r.slice(l+p):(l+=p,r.charCodeAt(l)===47&&++l,r.slice(l))},_makeLong:function(o){return o},dirname:function(o){if(n(o),o.length===0)return".";for(var r=o.charCodeAt(0),s=r===47,a=-1,h=!0,l=o.length-1;l>=1;--l)if(r=o.charCodeAt(l),r===47){if(!h){a=l;break}}else h=!1;return a===-1?s?"/":".":s&&a===1?"//":o.slice(0,a)},basename:function(o,r){if(r!==void 0&&typeof r!="string")throw new TypeError('"ext" argument must be a string');n(o);var s=0,a=-1,h=!0,l;if(r!==void 0&&r.length>0&&r.length<=o.length){if(r.length===o.length&&r===o)return"";var c=r.length-1,d=-1;for(l=o.length-1;l>=0;--l){var m=o.charCodeAt(l);if(m===47){if(!h){s=l+1;break}}else d===-1&&(h=!1,d=l+1),c>=0&&(m===r.charCodeAt(c)?--c===-1&&(a=l):(c=-1,a=d))}return s===a?a=d:a===-1&&(a=o.length),o.slice(s,a)}else{for(l=o.length-1;l>=0;--l)if(o.charCodeAt(l)===47){if(!h){s=l+1;break}}else a===-1&&(h=!1,a=l+1);return a===-1?"":o.slice(s,a)}},extname:function(o){n(o);for(var r=-1,s=0,a=-1,h=!0,l=0,c=o.length-1;c>=0;--c){var d=o.charCodeAt(c);if(d===47){if(!h){s=c+1;break}continue}a===-1&&(h=!1,a=c+1),d===46?r===-1?r=c:l!==1&&(l=1):r!==-1&&(l=-1)}return r===-1||a===-1||l===0||l===1&&r===a-1&&r===s+1?"":o.slice(r,a)},format:function(o){if(o===null||typeof o!="object")throw new TypeError('The "pathObject" argument must be of type Object. Received type '+typeof o);return e("/",o)},parse:function(o){n(o);var r={root:"",dir:"",base:"",ext:"",name:""};if(o.length===0)return r;var s=o.charCodeAt(0),a=s===47,h;a?(r.root="/",h=1):h=0;for(var l=-1,c=0,d=-1,m=!0,p=o.length-1,u=0;p>=h;--p){if(s=o.charCodeAt(p),s===47){if(!m){c=p+1;break}continue}d===-1&&(m=!1,d=p+1),s===46?l===-1?l=p:u!==1&&(u=1):l!==-1&&(u=-1)}return l===-1||d===-1||u===0||u===1&&l===d-1&&l===c+1?d!==-1&&(c===0&&a?r.base=r.name=o.slice(1,d):r.base=r.name=o.slice(c,d)):(c===0&&a?(r.name=o.slice(1,l),r.base=o.slice(1,d)):(r.name=o.slice(c,l),r.base=o.slice(c,d)),r.ext=o.slice(l,d)),c>0?r.dir=o.slice(0,c-1):a&&(r.dir="/"),r},sep:"/",delimiter:":",win32:null,posix:null};return i.posix=i,gn=i,gn}var fn=Ts();function Dt(n){let t=n.languages?.[0]?.toLowerCase(),e=n.readingProgression;if(t){if(t.startsWith("zh")||t.startsWith("ja")||t.startsWith("ko"))return e===x.rtl?"cjk-vertical":"cjk-horizontal";if(t.startsWith("mn-mong"))return"mongolian-vertical";if(t.startsWith("ar")||t.startsWith("fa")||t.startsWith("he"))return"rtl"}return"ltr"}var Th={description:"Attempts to filter out paragraphs that are implicitly headings or part of headers",scope:"RS",value:"readium-experimentalHeaderFiltering-on"},zh={description:"Attempts to filter out elements that are sized using viewport units and should not be scaled directly e.g. tables, images, iframes, etc.",scope:"RS",value:"readium-experimentalZoom-on"},zs={experimentalHeaderFiltering:Th,experimentalZoom:zh};var Ni=zs;var It=(n=>(n.start="start",n.left="left",n.right="right",n.justify="justify",n))(It||{}),ee={range:[0,100],step:1},ie={range:[.7,4],step:.05},oe={range:[100,1e3],step:100},ne={range:[50,250],step:10},Sn={range:[0,1],step:.125},yn={range:[1,2.5],step:.1},re={range:[20,100],step:1},_n={range:[0,3],step:.25},bn={range:[0,3],step:.25},vn={range:[0,2],step:.125};var Xe=class{constructor(){}toFlag(t){return`readium-${t}-on`}toUnitless(t){return t.toString()}toPercentage(t,e=!1){return e||t>0&&t<=1?`${Math.round(t*100)}%`:`${t}%`}toVw(t){let e=Math.round(t*100);return`${Math.min(e,100)}vw`}toVh(t){let e=Math.round(t*100);return`${Math.min(e,100)}vh`}toPx(t){return`${t}px`}toRem(t){return`${t}rem`}};function Os(n,t){return n==null||t==null||n<=t?n:void 0}function Ls(n,t){return n==null||t==null||n>=t?n:void 0}function et(n){return typeof n=="string"?n:n===null?null:void 0}function A(n){return typeof n=="boolean"||n==null?n:void 0}function Mi(n,t){if(n!==void 0)return n===null?null:t[n]!==void 0?n:void 0}function Ut(n){return typeof n=="boolean"||typeof n=="number"&&n>=0?n:n===null?null:void 0}function k(n){if(n!==void 0)return n===null?null:n<0?void 0:n}function Ht(n,t){if(n===void 0)return;if(n===null)return null;let e=Math.min(...t),i=Math.max(...t);return n>=e&&n<=i?n:void 0}function Ai(n,t){return n===void 0?t:n}function Ns(n){if(n!==void 0)return n===null?null:n.filter(t=>t in Ni)}var H=class{constructor({initialValue:t=null,effectiveValue:e,isEffective:i,onChange:o}){this._value=t,this._effectiveValue=e,this._isEffective=i,this._onChange=o}set value(t){this._value=t,this._onChange(this._value)}get value(){return this._value}get effectiveValue(){return this._effectiveValue}get isEffective(){return this._isEffective}clear(){this._value=null}},at=class extends H{set value(t){this._value=t,this._onChange(this._value)}get value(){return this._value}get effectiveValue(){return this._effectiveValue}get isEffective(){return this._isEffective}clear(){this._value=null}toggle(){this._value=!this._value,this._onChange(this._value)}},Di=class extends H{constructor({initialValue:t=null,effectiveValue:e,isEffective:i,onChange:o,supportedValues:r}){super({initialValue:t,effectiveValue:e,isEffective:i,onChange:o}),this._supportedValues=r}set value(t){if(t&&!this._supportedValues.includes(t))throw new Error(`Value '${String(t)}' is not in the supported values for this preference.`);this._value=t,this._onChange(this._value)}get value(){return this._value}get effectiveValue(){return this._effectiveValue}get isEffective(){return this._isEffective}get supportedValues(){return this._supportedValues}clear(){this._value=null}},q=class extends H{constructor({initialValue:t=null,effectiveValue:e,isEffective:i,onChange:o,supportedRange:r,step:s}){super({initialValue:t,effectiveValue:e,isEffective:i,onChange:o}),this._supportedRange=r,this._step=s,this._decimals=this._step.toString().includes(".")?this._step.toString().split(".")[1].length:0}set value(t){if(t&&(t<this._supportedRange[0]||t>this._supportedRange[1]))throw new Error(`Value '${String(t)}' is out of the supported range for this preference.`);this._value=t,this._onChange(this._value)}get value(){return this._value}get effectiveValue(){return this._effectiveValue}get isEffective(){return this._isEffective}get supportedRange(){return this._supportedRange}get step(){return this._step}increment(){this._value&&this._value<this._supportedRange[1]&&(this._value=Math.min(Math.round((this._value+this._step)*10**this._decimals)/10**this._decimals,this._supportedRange[1]),this._onChange(this._value))}decrement(){this._value&&this._value>this._supportedRange[0]&&(this._value=Math.max(Math.round((this._value-this._step)*10**this._decimals)/10**this._decimals,this._supportedRange[0]),this._onChange(this._value))}format(t){return t.toString()}clear(){this._value=null}};var As=n=>{if("blob"in n&&n.blob.type)return n.blob.type;if(n.as==="script")return"text/javascript";if(n.as==="link"&&"url"in n){let t=n.url.toLowerCase();if(t.endsWith(".css"))return"text/css";if([".js",".mjs",".cjs"].some(e=>t.endsWith(e)))return"text/javascript"}},Ds=(n,t)=>{t.attributes&&Object.entries(t.attributes).forEach(([e,i])=>{e==="type"||e==="rel"||e==="href"||e==="src"||i!=null&&(typeof i=="boolean"?i&&n.setAttribute(e,""):n.setAttribute(e,i))})},Oh=(n,t,e)=>{let i=n.createElement("script");i.dataset.readium="true",t.id&&(i.id=t.id);let o=t.type||As(t);return o&&(i.type=o),Ds(i,t),i.src=e,i},Ms=(n,t,e)=>{let i=n.createElement("link");i.dataset.readium="true",t.id&&(i.id=t.id),t.rel&&(i.rel=t.rel);let o=t.type||As(t);return o&&(i.type=o),Ds(i,t),i.href=e,i},Ii=class{constructor(t){this.blobStore=new Map,this.createdBlobUrls=new Set,this.allowedDomains=[],this.injectableIdCounter=0,this.allowedDomains=(t.allowedDomains||[]).map(e=>{try{return new URL(e),e}catch{throw new Error(`Invalid allowed domain: "${e}". Must be a valid URL (e.g., "https://fonts.googleapis.com").`)}}),this.rules=t.rules.map(e=>{let i={...e};return e.prepend&&(i.prepend=e.prepend.map(o=>({...o,id:o.id||`injectable-${this.injectableIdCounter++}`})).reverse()),e.append&&(i.append=e.append.map(o=>({...o,id:o.id||`injectable-${this.injectableIdCounter++}`}))),i})}dispose(){for(let t of this.createdBlobUrls)try{URL.revokeObjectURL(t)}catch(e){console.warn("Failed to revoke blob URL:",t,e)}this.createdBlobUrls.clear()}getAllowedDomains(){return[...this.allowedDomains]}async injectForDocument(t,e){for(let i of this.rules)this.matchesRule(i,e)&&await this.applyRule(t,i)}matchesRule(t,e){let i=e.href;return t.resources.some(o=>o instanceof RegExp?o.test(i):i===o)}async getOrCreateBlobUrl(t){let e=t.id;if(this.blobStore.has(e)){let i=this.blobStore.get(e);return i.refCount++,i.url}if("blob"in t){let i=URL.createObjectURL(t.blob);return this.blobStore.set(e,{url:i,refCount:1}),this.createdBlobUrls.add(i),i}throw new Error("Resource must have a blob property")}async releaseBlobUrl(t){if(!this.createdBlobUrls.has(t))return;let e=Array.from(this.blobStore.values()).find(i=>i.url===t);if(e&&(e.refCount--,e.refCount<=0)){URL.revokeObjectURL(t),this.createdBlobUrls.delete(t);for(let[i,o]of this.blobStore.entries())if(o.url===t){this.blobStore.delete(i);break}}}async getResourceUrl(t,e){if("url"in t){let i=new URL(t.url,e.baseURI).toString();if(!this.isValidUrl(i,e))throw new Error(`Invalid URL: Only HTTPS, data:, blob:, or localhost HTTP URLs are allowed. Got: ${t.url}`);return i}else return this.getOrCreateBlobUrl(t)}createPreloadLink(t,e,i){if(e.as!=="link"||e.rel!=="preload")return;let o={...e,rel:"preload",attributes:{...e.attributes,as:e.as}},r=Ms(t,o,i);t.head.appendChild(r)}createElement(t,e,i){if(e.as==="script")return Oh(t,e,i);if(e.as==="link")return Ms(t,e,i);throw new Error(`Unsupported element type: ${e.as}`)}async applyRule(t,e){let i=[],o=e.prepend?e.prepend.filter(s=>!s.condition||s.condition(t)):[],r=e.append?e.append.filter(s=>!s.condition||s.condition(t)):[];try{for(let s of o)await this.processInjectable(s,t,i,"prepend");for(let s of r)await this.processInjectable(s,t,i,"append")}catch(s){for(let{element:a,url:h}of i)try{a.remove(),await this.releaseBlobUrl(h)}catch(l){console.error("Error during cleanup:",l)}throw s}}async processInjectable(t,e,i,o){let r=t.target==="body"?e.body:e.head;if(!r)return;let s=null;try{if(s=await this.getResourceUrl(t,e),t.rel==="preload"&&"url"in t)this.createPreloadLink(e,t,s);else{let a=this.createElement(e,t,s);i.push({element:a,url:s}),o==="prepend"?r.prepend(a):r.append(a)}}catch(a){throw console.error("Failed to process resource:",a),s&&"blob"in t&&await this.releaseBlobUrl(s),a}}isValidUrl(t,e){try{let i=new URL(t,e.baseURI);if(i.protocol==="data:"||i.protocol==="blob:"&&this.createdBlobUrls.has(t))return!0;if(this.allowedDomains.length>0){let o=i.origin;return this.allowedDomains.some(r=>{let s=new URL(r).origin;return o===s})}return!1}catch{return!1}}};var Ui=n=>n.replace(/\/\/.*/g,"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\n/g,"").replace(/\s+/g," "),Ye=n=>n.replace(/\/\*(?:(?!\*\/)[\s\S])*\*\/|[\r\n\t]+/g,"").replace(/ {2,}/g," ");var Is='!function(e,t){"object"==typeof exports&&"object"==typeof module?module.exports=t():"function"==typeof define&&define.amd?define([],t):"object"==typeof exports?exports._readium_cssSelectorGenerator=t():e._readium_cssSelectorGenerator=t()}(self,()=>(()=>{"use strict";const e={d:(t,n)=>{if(Array.isArray(n))for(var o=0;o<n.length;){var r=n[o++],i=n[o++];e.o(t,r)?0===i&&o++:0===i?Object.defineProperty(t,r,{enumerable:!0,value:n[o++]}):Object.defineProperty(t,r,{enumerable:!0,get:i})}else for(var r in n)e.o(n,r)&&!e.o(t,r)&&Object.defineProperty(t,r,{enumerable:!0,get:n[r]})},o:(e,t)=>Object.prototype.hasOwnProperty.call(e,t),r:e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})}};let t={};function n(e){return"object"==typeof e&&null!==e&&e.nodeType===Node.ELEMENT_NODE}e.r(t),e.d(t,{_readium_cssSelectorGenerator:()=>re,default:()=>ie,getCssSelector:()=>oe});const o={NONE:"",DESCENDANT:" ",CHILD:" > "},r={id:"id",class:"class",tag:"tag",attribute:"attribute",nthchild:"nthchild",nthoftype:"nthoftype"},i="_readium_cssSelectorGenerator";function s(e="unknown problem",...t){console.warn(`${i}: ${e}`,...t)}const c={selectors:[r.id,r.class,r.tag,r.attribute],includeTag:!1,whitelist:[],blacklist:[],combineWithinSelector:!0,combineBetweenSelectors:!0,root:null,maxCombinations:Number.POSITIVE_INFINITY,maxCandidates:Number.POSITIVE_INFINITY,useScope:!1,ignoreGeneratedClassNames:!1};function l(e){return!!e}function u(e){return e instanceof RegExp}function a(e){return["string","function"].includes(typeof e)||u(e)}function f(e){return Array.isArray(e)?e.filter(a):[]}function d(e){const t=[Node.DOCUMENT_NODE,Node.DOCUMENT_FRAGMENT_NODE,Node.ELEMENT_NODE];return function(e){return null!=e&&"object"==typeof e&&"nodeType"in e&&"number"==typeof e.nodeType}(e)&&t.includes(e.nodeType)}function p(e,t){if(d(e))return e.contains(t)||s("element root mismatch","Provided root does not contain the element. This will most likely result in producing a fallback selector using element\'s real root node. If you plan to use the selector using provided root (e.g. `root.querySelector`), it will not work as intended."),e;const n=t.getRootNode({composed:!1});return d(n)?(n.nodeType!==Node.DOCUMENT_NODE&&s("shadow root inferred","You did not provide a root and the element is a child of Shadow DOM. This will produce a selector using ShadowRoot as a root. If you plan to use the selector using document as a root (e.g. `document.querySelector`), it will not work as intended."),n):S(t)}function m(e){return"number"==typeof e?e:Number.POSITIVE_INFINITY}function g(e=[]){const[t=[],...n]=e;return 0===n.length?t:n.reduce((e,t)=>{const n=new Set(t);return e.filter(e=>n.has(e))},t)}function h(e){const t=e.map(e=>{if(u(e))return t=>e.test(t);if("function"==typeof e)return t=>{const n=e(t);return"boolean"!=typeof n?(s("pattern matcher function invalid","Provided pattern matching function does not return boolean. It\'s result will be ignored.",e),!1):n};if("string"==typeof e){const t=new RegExp("^"+e.replace(/[|\\\\{}()[\\]^$+?.]/g,"\\\\$&").replace(/\\*/g,".+")+"$");return e=>t.test(e)}return s("pattern matcher invalid","Pattern matching only accepts strings, regular expressions and/or functions. This item is invalid and will be ignored.",e),()=>!1});return e=>t.some(t=>t(e))}function y(e,t,n){const o=p(n,e[0]).querySelectorAll(t);if(o.length!==e.length)return!1;const r=new Set(o);return e.every(e=>r.has(e))}function b(e,t){t=null!=t?t:S(e);const o=[];let r=e;for(;r&&r!==t;)n(r)&&o.push(r),r=r.parentNode;return o}function N(e,t){return g(e.map(e=>b(e,t)))}function S(e){return e.ownerDocument.querySelector(":root")}const v=new RegExp(["^$","\\\\s"].join("|")),O=new RegExp(["^$"].join("|")),w=[r.nthoftype,r.tag,r.id,r.class,r.attribute,r.nthchild],E=h(["class","id","ng-*"]);function x({name:e}){return`[${e}]`}function T({name:e,value:t}){return`[${e}=\'${t}\']`}function j({nodeName:e,nodeValue:t}){return{name:B(e),value:B(null!=t?t:void 0)}}function C(e,t){const n=Array.from(e.attributes).filter(t=>function({nodeName:e,nodeValue:t},n){const o=n.tagName.toLowerCase();return!(["input","option"].includes(o)&&"value"===e||"src"===e&&(null==t?void 0:t.startsWith("data:"))||E(e))}(t,e)).map(j);return[...n.map(x),...n.map(T)]}const I=/^[a-z_-]{3,}$/i,A=/[bcdfghjklmnpqrstvwxyz]{4,}/i;function R(e,t){var n;const o=(null!==(n=e.getAttribute("class"))&&void 0!==n?n:"").trim().split(/\\s+/).filter(e=>!O.test(e));let r=o;if(null==t?void 0:t.ignoreGeneratedClassNames){const e=h(t.whitelist);r=o.filter(t=>{const n=`.${B(t)}`;return!!e(n)||function(e){if(!I.test(e))return!1;if(e.includes("_")&&!e.includes("__"))return!1;if(/^(css|sc|jsx|emotion|makeStyles|MuiButton|MuiBox)-/i.test(e))return!1;const t=e.split(/--|__|[-]|(?<=[a-z])(?=[A-Z])/).filter(e=>e.length>0);if(0===t.length)return!1;if(1===t.length&&t[0].length<4)return!1;for(const e of t){if(e.length<=2)return!1;if(A.test(e))return!1}return!0}(t)})}return r.map(e=>`.${B(e)}`)}function _(e,t){var n;const o=null!==(n=e.getAttribute("id"))&&void 0!==n?n:"",r=`#${B(o)}`,i=e.getRootNode({composed:!1});return!v.test(o)&&y([e],r,i)?[r]:[]}function $(e,t){const n=e.parentNode,o=n&&"children"in n?n.children:null;if(o)for(let t=0;t<o.length;t++)if(o[t]===e)return[`:nth-child(${String(t+1)})`];return[]}function D(e,t){return[B(e.tagName.toLowerCase())]}function P(e,t){const n=[...new Set((o=e.map(e=>D(e)),[].concat(...o)))];var o;return 0===n.length||n.length>1?[]:[n[0]]}function M(e,t){const n=P([e])[0],o=e.parentNode,r=o&&"children"in o?o:null;if(r){const t=Array.from(r.children).filter(e=>e.tagName.toLowerCase()===n),o=t.indexOf(e);if(o>-1)return[`${n}:nth-of-type(${String(o+1)})`]}return[]}function*k(e=[],{maxResults:t=Number.POSITIVE_INFINITY}={}){let n=0,o=L(1);for(;o.length<=e.length&&n<t;){n+=1;const t=new Array(o.length);for(let n=0;n<o.length;n++)t[n]=e[o[n]];yield t,o=G(o,e.length-1)}}function G(e=[],t=0){const n=e.length;if(0===n)return e;let o=n-1;for(;o>=0&&e[o]===t-(n-1-o);)o-=1;if(o<0)return L(n+1);e[o]+=1;for(let t=o+1;t<n;t++)e[t]=e[t-1]+1;return e}function L(e=1){const t=new Array(e);for(let n=0;n<e;n++)t[n]=n;return t}const F=":".charCodeAt(0).toString(16).toUpperCase(),V=/[ !"#$%&\'()[\\]{|}<>*+,./;=?@^`~\\\\]/;function B(e=""){return CSS?CSS.escape(e):function(e=""){return e.split("").map(e=>":"===e?`\\\\${F} `:V.test(e)?`\\\\${e}`:escape(e).replace(/%/g,"\\\\")).join("")}(e)}const Y={tag:P,id:function(e,t){return 0===e.length||e.length>1?[]:_(e[0])},class:function(e,t){return g(e.map(e=>R(e,t)))},attribute:function(e,t){return g(e.map(e=>C(e)))},nthchild:function(e,t){return g(e.map(e=>$(e)))},nthoftype:function(e,t){return g(e.map(e=>M(e)))}},q={tag:D,id:_,class:R,attribute:C,nthchild:$,nthoftype:M};function U(){const e=new Map;let t;return(n,o)=>{if(1!==n.length)return null!=t?t:t=W(n,o);const[r]=n;let i=e.get(r);return i||(i=W(n,o),e.set(r,i)),i}}function W(e,t){const{blacklist:n,whitelist:o,combineWithinSelector:r,maxCombinations:i}=t,s=h(n),c=h(o);return function(e){const{selectors:t,includeTag:n}=e,o=[...t];return n&&!o.includes("tag")&&o.push("tag"),o}(t).reduce((n,o)=>{const l=function(e,t,n){return(0,Y[t])(e,n)}(e,o,t),u=function(e=[],t,n){return e.filter(e=>n(e)||!t(e))}(l,s,c),a=function(e=[],t){return e.sort((e,n)=>{const o=t(e),r=t(n);return o&&!r?-1:!o&&r?1:0})}(u,c);return n[o]=r?Array.from(k(a,{maxResults:i})):a.map(e=>[e]),n},{})}function H(e){return e.includes(r.tag)||e.includes(r.nthoftype)?[...e]:[...e,r.tag]}function*z(e,t){const n={};for(const o of e){const e=t[o];e&&e.length>0&&(n[o]=e)}for(const e of function*(e={}){const t=Object.entries(e);if(0===t.length)return;const n=[{index:t.length-1,partial:{}}];for(;n.length>0;){const e=n.pop();if(!e)break;const{index:o,partial:r}=e;if(o<0){yield r;continue}const[i,s]=t[o];for(let e=s.length-1;e>=0;e--)n.push({index:o-1,partial:Object.assign(Object.assign({},r),{[i]:s[e]})})}}(n))yield Z(e)}function Z(e={}){const t=[...w];return e[r.tag]&&e[r.nthoftype]&&t.splice(t.indexOf(r.tag),1),t.map(t=>{return(o=e)[n=t]?o[n].join(""):"";var n,o}).join("")}function J(e,t){return[...e.map(e=>t+o.DESCENDANT+e),...e.map(e=>t+o.CHILD+e)]}function*K(e,t,n="",o,r=U()){const i=function*(e,t,n=U()){const o=new Set,r=n(e,t);for(const e of function*(e,t){for(const n of function(e){const{selectors:t,combineBetweenSelectors:n,includeTag:o,maxCandidates:r}=e,i=n?function(e=[],{maxResults:t=Number.POSITIVE_INFINITY}={}){return Array.from(k(e,{maxResults:t}))}(t,{maxResults:r}):t.map(e=>[e]);return o?i.map(H):i}(t))yield*z(n,e)}(r,t))o.has(e)||(o.add(e),yield e)}(e,o,r);for(const o of function*(e,t){if(""===t)yield*e;else for(const n of e)yield*J([n],t)}(i,n))y(e,o,t)&&(yield o)}function*Q(e,t,n="",o,r=U()){if(0===e.length)return null;const i=[e.length>1?e:[],...N(e,t).map(e=>[e])];for(const e of i)for(const i of K(e,t,n,o,r))yield{foundElements:e,selector:i}}function X(e){return{value:e,include:!1}}function ee({selectors:e,operator:t}){let n=[...w];e[r.tag]&&e[r.nthoftype]&&(n=n.filter(e=>e!==r.tag));let o="";return n.forEach(t=>{var n;(null!==(n=e[t])&&void 0!==n?n:[]).forEach(({value:e,include:t})=>{t&&(o+=e)})}),t+o}function te(e,t){const n=b(e,t).reverse(),i="object"==typeof(s=t)&&null!==s&&"nodeType"in s&&s.nodeType===Node.DOCUMENT_FRAGMENT_NODE&&"host"in s;var s;const c=n.map((e,t)=>{var n;const s=function(e,t,n=o.NONE){const r={};return t.forEach(t=>{Reflect.set(r,t,function(e,t){return q[t](e,void 0)}(e,t).map(X))}),{element:e,operator:n,selectors:r}}(e,[r.nthchild],i&&0===t?o.NONE:o.CHILD);return(null!==(n=s.selectors.nthchild)&&void 0!==n?n:[]).forEach(e=>{e.include=!0}),s});return[i?"":t?":scope":":root",...c.map(ee)].join("")}var ne=function(e,t){var n={};for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&t.indexOf(o)<0&&(n[o]=e[o]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var r=0;for(o=Object.getOwnPropertySymbols(e);r<o.length;r++)t.indexOf(o[r])<0&&Object.prototype.propertyIsEnumerable.call(e,o[r])&&(n[o[r]]=e[o[r]])}return n};function oe(e,t={}){return re(e,Object.assign(Object.assign({},t),{maxResults:1})).next().value}function*re(e,t={}){var o;const i=function(e){(e instanceof NodeList||e instanceof HTMLCollection)&&(e=Array.from(e));const t=(Array.isArray(e)?e:[e]).filter(n);return[...new Set(t)]}(e),s=function(e,t={}){const n=Object.assign(Object.assign({},c),t);return{selectors:(o=n.selectors,Array.isArray(o)?o.filter(e=>{return t=r,n=e,Object.values(t).includes(n);var t,n}):[]),whitelist:f(n.whitelist),blacklist:f(n.blacklist),root:p(n.root,e),combineWithinSelector:l(n.combineWithinSelector),combineBetweenSelectors:l(n.combineBetweenSelectors),includeTag:l(n.includeTag),maxCombinations:m(n.maxCombinations),maxCandidates:m(n.maxCandidates),useScope:l(n.useScope),maxResults:m(n.maxResults),ignoreGeneratedClassNames:l(n.ignoreGeneratedClassNames)};var o}(i[0],t),u=null!==(o=s.root)&&void 0!==o?o:S(i[0]);let a=0;for(const e of function*({elements:e,root:t,rootSelector:n="",options:o}){let r=t,i=n,s=!0;const c=U();for(;s;){let n=!1;for(const s of Q(e,r,i,o,c)){const{foundElements:o,selector:c}=s;if(n=!0,!y(e,c,t)){r=o[0],i=c;break}yield c}n||(s=!1)}}({elements:i,options:s,root:u,rootSelector:""}))if(yield e,a++,a>=s.maxResults)return;if(i.length>1){const{maxResults:e}=t,n=ne(t,["maxResults"]);if(yield i.map(e=>oe(e,n)).join(", "),a++,a>=s.maxResults)return}const d=void 0!==t.root;yield function(e,t){return e.map(e=>te(e,t)).join(", ")}(i,s.useScope||d?u:void 0)}const ie=oe;return t})());';var Us=`(function() {
    if(window.onload) window.onload = new Proxy(window.onload, {
        apply: function(target, receiver, args) {
            if(!window._readium_blockEvents) {
                Reflect.apply(target, receiver, args);
                return;
            }
            _readium_blockedEvents.push([
                0, target, receiver, args
            ]);
        }
    });
})();
`;var Hi=class{constructor(t){if(this.detectedTools=new Set,!t.onDetected)throw new Error("onDetected callback is required");this.options=t,this.setupDetection()}isAutomationToolPresent(){let t=window;return t.domAutomation||t.domAutomationController?"Selenium":navigator.webdriver===!0?"Puppeteer/Playwright":t.__webdriver_evaluate||t.__selenium_evaluate?"Chrome Automation":t.callPhantom||t._phantom?"PhantomJS":t.__nightmare?"Nightmare":t.$testCafe?"TestCafe":null}setupDetection(){let t=this.isAutomationToolPresent();if(t){this.handleDetected(t);return}this.observer=new MutationObserver(()=>{let e=this.isAutomationToolPresent();e&&!this.detectedTools.has(e)&&this.handleDetected(e)}),this.observer.observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0}),window.addEventListener("unload",()=>this.destroy())}handleDetected(t){this.detectedTools.add(t),this.options.onDetected?.(t)}destroy(){this.observer?.disconnect(),this.observer=void 0,this.detectedTools.clear()}};var Lh=0;function Nh(){return++Lh}var Mh=`
onmessage = function(event) {
  var action = event.data;
  var startTime = performance.now()

  console[action.type](...action.payload);
  postMessage({
    id: action.id,
    time: performance.now() - startTime
  })
}
`,Hs=class{constructor(t,e){this.callbacks=new Map,this.worker=t,this.blobUrl=e,this.worker.onmessage=i=>{let o=i.data,r=o.id,s=this.callbacks.get(o.id);s&&(s({time:o.time}),this.callbacks.delete(r))},this.log=(...i)=>this.send("log",...i),this.table=(...i)=>this.send("table",...i),this.clear=(...i)=>this.send("clear",...i)}async send(t,...e){let i=Nh();return new Promise((o,r)=>{this.callbacks.set(i,o),this.worker.postMessage({id:i,type:t,payload:e}),setTimeout(()=>{r(new Error("timeout")),this.callbacks.delete(i)},2e3)})}destroy(){this.worker.terminate(),URL.revokeObjectURL(this.blobUrl)}};Hs.workerScript=Mh;var wn=Hs;function Rn(n){return typeof window<"u"&&console?console[n]:(...t)=>{}}var Ws=Rn("log"),Cn=Rn("table"),Bs=Rn("clear");async function En(){if(typeof navigator<"u"&&navigator.brave&&navigator.brave.isBrave)try{return await Promise.race([navigator.brave.isBrave(),new Promise(n=>setTimeout(()=>n(!1),1e3))])}catch{return!0}return!1}function js(n){return n.excludes.some(t=>t())?!1:n.includes.some(t=>t())}var Wi=class{constructor(t={}){if(this.isOpen=!1,this.checkCount=0,this.maxChecks=10,this.maxPrintTime=0,this.largeObjectArray=null,this.options={onDetected:t.onDetected||(()=>{}),onClosed:t.onClosed||(()=>{}),interval:t.interval||1e3,enableDebuggerDetection:t.enableDebuggerDetection||!1},!j.UA.Firefox)try{let e=new Blob([wn.workerScript],{type:"application/javascript"}),i=URL.createObjectURL(e),o=new Worker(i);this.workerConsole=new wn(o,i)}catch(e){console.warn("Failed to create Web Worker for DevTools detection:",e)}this.startDetection()}createLargeObjectArray(){let t={};for(let i=0;i<500;i++)t[`${i}`]=`${i}`;let e=[];for(let i=0;i<50;i++)e.push(t);return e}getLargeObjectArray(){return this.largeObjectArray===null&&(this.largeObjectArray=this.createLargeObjectArray()),this.largeObjectArray}async calcTablePrintTime(){let t=this.getLargeObjectArray();if(this.workerConsole)try{return(await this.workerConsole.table(t)).time}catch{let e=performance.now();return Cn(t),performance.now()-e}else{let e=performance.now();return Cn(t),performance.now()-e}}async calcLogPrintTime(){let t=this.getLargeObjectArray();if(this.workerConsole)return(await this.workerConsole.log(t)).time;{let e=performance.now();return Ws(t),performance.now()-e}}isPerformanceDetectionEnabled(){return js({includes:[()=>!!j.UA.Chrome,()=>!!j.UA.Chromium,()=>!!j.UA.Safari,()=>!!j.UA.Firefox],excludes:[]})}isDebuggerDetectionEnabled(){return this.options.enableDebuggerDetection}async checkPerformanceBased(){if(!this.isPerformanceDetectionEnabled())return!1;let t=await this.calcTablePrintTime(),e=Math.max(await this.calcLogPrintTime(),await this.calcLogPrintTime());return this.maxPrintTime=Math.max(this.maxPrintTime,e),this.workerConsole?await this.workerConsole.clear():Bs(),t===0?!1:this.maxPrintTime===0?!!await En():t>this.maxPrintTime*10}async checkDebuggerBased(){if(!this.isDebuggerDetectionEnabled()||await En())return!1;let t=performance.now();try{(()=>{}).constructor("debugger")()}catch{debugger}return performance.now()-t>100}async detectDevTools(){return await this.checkPerformanceBased()?!0:this.options.enableDebuggerDetection&&this.checkCount>=this.maxChecks?await this.checkDebuggerBased():!1}startDetection(){this.intervalId=window.setInterval(async()=>{this.checkCount++;let t=await this.detectDevTools();t!==this.isOpen&&(this.isOpen=t,t?this.options.onDetected():this.options.onClosed()),this.checkCount>this.maxChecks*2&&(this.checkCount=0)},this.options.interval),window.addEventListener("beforeunload",()=>this.destroy())}isDevToolsOpen(){return this.isOpen}async checkNow(){let t=this.isOpen;return this.isOpen=await this.detectDevTools(),this.isOpen!==t&&(this.isOpen?this.options.onDetected():this.options.onClosed()),this.isOpen}destroy(){this.intervalId&&(clearInterval(this.intervalId),this.intervalId=void 0),this.workerConsole&&(this.workerConsole.destroy(),this.workerConsole=void 0),this.isOpen=!1,this.checkCount=0}};var Bi=class{constructor(t){if(this.detected=!1,!t.onDetected)throw new Error("onDetected callback is required");this.options=t,this.setupDetection()}isIframed(){try{return window.self!==window.top?{isEmbedded:!0,isCrossOrigin:!window.top.location.href}:{isEmbedded:!1,isCrossOrigin:!1}}catch{return{isEmbedded:!0,isCrossOrigin:!0}}}setupDetection(){let{isEmbedded:t,isCrossOrigin:e}=this.isIframed();if(t){this.handleDetected(e);return}this.observer=new MutationObserver(()=>{let{isEmbedded:i,isCrossOrigin:o}=this.isIframed();i&&!this.detected&&(this.handleDetected(o),this.observer?.disconnect())}),this.observer.observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0}),window.addEventListener("unload",()=>this.destroy())}handleDetected(t){this.detected=!0,this.options.onDetected?.(t)}destroy(){this.observer?.disconnect(),this.observer=void 0,this.detected=!1}};var ji=class{constructor(t={}){this.styleElement=null,this.beforePrintHandler=null,this.onPrintAttempt=t.onPrintAttempt,t.disable&&this.setupPrintProtection(t.watermark)}setupPrintProtection(t){let e=document.createElement("style");e.textContent=`
            @media print {
                body * {
                    display: none !important;
                }
                body::after {
                    content: "${t||"Printing has been disabled"}";
                    font-size: 200%;
                    display: block;
                    text-align: center;
                    margin-top: 50vh;
                    transform: translateY(-50%);
                }
            }
        `,document.head.appendChild(e),this.styleElement=e,this.beforePrintHandler=i=>(i.preventDefault(),this.onPrintAttempt?.(),!1),window.addEventListener("beforeprint",this.beforePrintHandler)}destroy(){this.beforePrintHandler&&(window.removeEventListener("beforeprint",this.beforePrintHandler),this.beforePrintHandler=null),this.styleElement?.parentNode&&(this.styleElement.parentNode.removeChild(this.styleElement),this.styleElement=null)}};var Gi=class{constructor(t={}){this.onContextMenuBlocked=t.onContextMenuBlocked,this.contextMenuHandler=this.handleContextMenu.bind(this),document.addEventListener("contextmenu",this.contextMenuHandler,!0),window.addEventListener("unload",()=>this.destroy())}handleContextMenu(t){t.preventDefault(),t.stopPropagation();let e={type:"context_menu",timestamp:Date.now(),clientX:t.clientX,clientY:t.clientY,targetFrameSrc:""};return this.onContextMenuBlocked&&this.onContextMenuBlocked(e),!1}destroy(){this.contextMenuHandler&&(document.removeEventListener("contextmenu",this.contextMenuHandler,!0),this.contextMenuHandler=void 0)}};var $i="readium:navigator:suspiciousActivity",Vi=class{dispatchSuspiciousActivity(t,e){let i=new CustomEvent($i,{detail:{type:t,timestamp:Date.now(),...e}});window.dispatchEvent(i)}constructor(t={}){t.monitorDevTools&&(this.devToolsDetector=new Wi({onDetected:()=>{this.dispatchSuspiciousActivity("developer_tools",{targetFrameSrc:"",key:"",code:"",keyCode:-1,ctrlKey:!1,altKey:!1,shiftKey:!1,metaKey:!1})}})),t.checkAutomation&&(this.automationDetector=new Hi({onDetected:e=>{this.dispatchSuspiciousActivity("automation_detected",{tool:e})}})),t.checkIFrameEmbedding&&(this.iframeEmbeddingDetector=new Bi({onDetected:e=>{this.dispatchSuspiciousActivity("iframe_embedding_detected",{isCrossOrigin:e})}})),t.protectPrinting?.disable&&(this.printProtector=new ji({...t.protectPrinting,onPrintAttempt:()=>{this.dispatchSuspiciousActivity("print",{})}})),t.disableContextMenu&&(this.contextMenuProtector=new Gi({onContextMenuBlocked:e=>{this.dispatchSuspiciousActivity("context_menu",e)}}))}destroy(){this.automationDetector?.destroy(),this.devToolsDetector?.destroy(),this.iframeEmbeddingDetector?.destroy(),this.printProtector?.destroy(),this.contextMenuProtector?.destroy()}};var Yi="readium:navigator:keyboardPeripheral",Xi=class{constructor(t={}){this.keyManager=new Jt,this.pagehideHandler=e=>{e.persisted||this.destroy()},this.dispatcher=e=>{let i=new CustomEvent(Yi,{detail:e});window.dispatchEvent(i)},this.conditionBridge=new At(t.keyboardPeripherals||[],e=>this.setupKeyboardPeripherals(e)),this.conditionBridge.setup(),window.addEventListener("pagehide",this.pagehideHandler)}setupKeyboardPeripherals(t){this.removeKeydownHandler(),t.length!==0&&(this.keydownHandler=this.keyManager.createUnifiedHandler("",t,this.dispatcher),document.addEventListener("keydown",this.keydownHandler,!0))}removeKeydownHandler(){this.keydownHandler&&(document.removeEventListener("keydown",this.keydownHandler,!0),this.keydownHandler=void 0)}destroy(){this.conditionBridge.destroy(),this.removeKeydownHandler(),window.removeEventListener("pagehide",this.pagehideHandler)}};var Gs=n=>n.split(/[?#]/)[0],Ah=n=>{let t=Gs(n);if(t.endsWith("/"))return t;try{let e=new URL(t);return e.pathname=e.pathname.substring(0,e.pathname.lastIndexOf("/")+1),e.href}catch{return t.replace(/[^/]*$/,"")}},Dh=(n,t="always",e)=>{let i=t==="always"||(t==="never"?!1:typeof e=="string"&&e.startsWith("https:")),o=n.join(" ");return[...i?["upgrade-insecure-requests"]:[],`default-src ${o} blob:`,"connect-src 'none'",`script-src ${o} blob: 'unsafe-inline'`,`style-src ${o} blob: 'unsafe-inline'`,`img-src ${o} blob: data:`,`font-src ${o} blob: data:`,`object-src ${o} blob:`,`child-src ${o}`,"form-action 'none'"].join("; ")},Ee=class{constructor(t,e,i,o){this.pub=t,this.baseURL=e,this.item=i,this.injector=null,this.item=i,this.cssProperties=o.cssProperties,this.injector=o.injector??null,this.upgradeInsecureRequests=o.upgradeInsecureRequests??"always"}reset(){this.currentUrl&&URL.revokeObjectURL(this.currentUrl),this.currentUrl=void 0,this.currentResource?.close(),this.currentResource=void 0,this.pendingBuild=void 0}async build(t=!1){if(this.currentUrl)return this.currentUrl;if(this.pendingBuild)return this.pendingBuild;let e=this.doBuild(t).finally(()=>{this.pendingBuild===e&&(this.pendingBuild=void 0)});return this.pendingBuild=e,e}async doBuild(t){this.currentResource=this.pub.get(this.item);let e=await this.currentResource.link();if(!this.currentResource)return"about:blank";if(e.mediaType.isHTML){let i=await this.buildHtmlFrame(t);return this.currentUrl=i,i}else if(e.mediaType.isBitmap||e.mediaType.equals($.SVG)){let i=await this.buildImageFrame();return this.currentUrl=i,i}else throw Error("Unsupported frame mediatype "+e.mediaType.string)}async buildHtmlFrame(t=!1){if(!this.currentResource)throw new Error("No resource loaded");let e=await this.currentResource.link(),i=await this.currentResource.readAsXML();if(!i)throw new Error(`Failed reading item ${e.href}`);let o=i.querySelector("parsererror");if(o){let r=o.querySelector("div");throw new Error(`Failed parsing item ${e.href}: ${r?.textContent||o.textContent}`)}return this.injector&&await this.injector.injectForDocument(i,e),this.finalizeDOM(i,this.pub.baseURL,e.toURL(this.baseURL)||"",e.mediaType,t,this.cssProperties,this.upgradeInsecureRequests)}async buildImageFrame(){if(!this.currentResource)throw new Error("No resource loaded");let t=await this.currentResource.link(),e=t.toURL(this.baseURL)||"",i=document.implementation.createHTMLDocument(t.title||t.href);if((t?.height||0)>0&&(t?.width||0)>0){let s=i.createElement("meta");s.name="viewport",s.content=`width=${t.width}, height=${t.height}`,s.dataset.readium="true",i.head.appendChild(s)}let o=document.createElement("img");o.src=e||"",o.alt=t.title||"",await o.decode(),i.body.appendChild(o),this.injector&&await this.injector.injectForDocument(i,new it({href:"readium-image-frame.xhtml",type:$.XHTML.string}));let r=i.createElement("style");return r.dataset.readium="true",r.textContent=`
        html, body { width: 100%; height: 100%; margin: 0; padding: 0; font-size: 0; }
        img { margin: 0; padding: 0; border: 0; }`,i.head.appendChild(r),this.finalizeDOM(i,this.pub.baseURL,e,t.mediaType,!0,void 0,this.upgradeInsecureRequests)}async buildBlankFrame(t,e){let i=document.implementation.createHTMLDocument(this.item.title||this.item.href),o=i.createElement("meta");return o.name="viewport",o.content=`width=${t}, height=${e}`,o.dataset.readium="true",i.head.appendChild(o),this.injector&&await this.injector.injectForDocument(i,this.item.mediaType.isHTML?this.item:new it({href:"readium-image-frame.xhtml",type:$.XHTML.string})),this.reset(),this.currentUrl=this.finalizeDOM(i,this.pub.baseURL,this.item.toURL(this.baseURL)||"",$.XHTML,!0,void 0,this.upgradeInsecureRequests),this.currentUrl}setProperties(t,e){for(let i in t){let o=t[i];o&&e.documentElement.style.setProperty(i,o)}}finalizeDOM(t,e,i,o,r=!1,s,a="always"){if(!t)return"";let h=(this.injector?.getAllowedDomains?.()||[]).map(Gs),l=e?Ah(e):void 0,c=[...new Set([...l?[l]:[],...h])].filter(Boolean);if(s&&!r&&this.setProperties(s,t),t.body.querySelectorAll("img").forEach(m=>{m.setAttribute("fetchpriority","high"),m.setAttribute("referrerpolicy","origin")}),o.isHTML&&this.pub.metadata.languages?.[0]){let m=this.pub.metadata.languages[0];if(o===$.XHTML){let p=t.documentElement.lang||t.documentElement.getAttribute("xml:lang"),u=t.body.lang||t.body.getAttribute("xml:lang");u&&!p?(t.documentElement.lang=u,t.documentElement.setAttribute("xml:lang",u),t.body.removeAttribute("xml:lang"),t.body.removeAttribute("lang")):p||(t.documentElement.lang=m,t.documentElement.setAttribute("xml:lang",m))}else o===$.HTML&&!t.documentElement.lang&&(t.documentElement.lang=m)}if(Dt(this.pub.metadata)==="rtl"&&!t.documentElement.dir&&!t.body.dir&&(t.documentElement.dir=x.rtl),i!==void 0){let m=t.createElement("base");m.href=i,m.dataset.readium="true",t.head.prepend(m)}let d=t.createElement("meta");return d.httpEquiv="Content-Security-Policy",d.content=Dh(c,a,e),d.dataset.readium="true",t.head.prepend(d),URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(t)],{type:o.isHTML?o.string:"application/xhtml+xml"}))}};var wt=class{constructor(t,e={},i=[],o=[],r=[]){this.timelineFragmentIds=o,this.hidden=!0,this.destroyed=!1,this.pendingUnwatchSelectors=[],this.currModules=[],this.serialize=Li(),this.frame=document.createElement("iframe"),this.frame.sandbox.value="allow-same-origin allow-scripts",this.frame.classList.add("readium-navigator-iframe"),this.frame.style.visibility="hidden",this.frame.ariaHidden="true",this.frame.style.opacity="0",this.frame.style.position="absolute",this.frame.style.pointerEvents="none",this.frame.style.transition="visibility 0s, opacity 0.1s linear",this.source=t,this.contentProtectionConfig={...e},this.keyboardPeripheralsConfig=[...i],this.resizeWatchSelectors=[...r]}async load(t){return this.serialize(()=>new Promise((e,i)=>{if(this.loader){let o=this.frame.contentWindow;if([...this.currModules].sort().join("|")===[...t].sort().join("|")){try{e(o)}catch{}return}this.comms?.halt(),this.loader.destroy(),this.loader=new kt(o,t),this.currModules=t,this.comms=void 0,this.conditionBridge?.destroy();try{e(o)}catch{}return}this.frame.onload=()=>{let o=this.frame.contentWindow;this.loader=new kt(o,t),this.currModules=t;try{e(o)}catch{}},this.frame.onerror=o=>{try{i(o)}catch{}},this.frame.contentWindow.location.replace(this.source)}))}applyContentProtection(){this.comms||this.comms.resume(),this.comms.send("peripherals_protection",this.contentProtectionConfig),this.keyboardPeripheralsConfig&&this.keyboardPeripheralsConfig.length>0&&(this.conditionBridge?.destroy(),this.conditionBridge=new At(this.keyboardPeripheralsConfig,t=>{t.length>0&&this.comms.send("keyboard_peripherals",t)}),this.conditionBridge.setup()),this.contentProtectionConfig.monitorScrollingExperimental&&this.comms.send("scroll_protection",{}),this.contentProtectionConfig.protectPrinting?.disable&&this.comms.send("print_protection",this.contentProtectionConfig.protectPrinting),this.resizeWatchSelectors.forEach(t=>{this.comms.send("decoration_resize",{action:"watch",selector:t})}),this.pendingUnwatchSelectors.forEach(t=>{this.comms.send("decoration_resize",{action:"unwatch",selector:t})}),this.pendingUnwatchSelectors=[]}addResizeTarget(t){this.resizeWatchSelectors.includes(t)||this.resizeWatchSelectors.push(t),this.pendingUnwatchSelectors=this.pendingUnwatchSelectors.filter(e=>e!==t),this.comms?.ready&&this.comms.send("decoration_resize",{action:"watch",selector:t})}removeResizeTarget(t){this.resizeWatchSelectors=this.resizeWatchSelectors.filter(e=>e!==t),this.comms?.ready?this.comms.send("decoration_resize",{action:"unwatch",selector:t}):this.pendingUnwatchSelectors.includes(t)||this.pendingUnwatchSelectors.push(t)}async destroy(){return this.serialize(async()=>{this.conditionBridge?.destroy(),await this.hideNow(),this.loader?.destroy(),this.frame.remove(),this.destroyed=!0})}async hide(){return this.serialize(()=>this.hideNow())}async hideNow(){if(!this.destroyed){if(this.frame.style.visibility="hidden",this.frame.ariaHidden="true",this.frame.style.opacity="0",this.frame.style.pointerEvents="none",this.hidden=!0,this.frame.blur(),this.frame.parentElement)return this.comms===void 0||!this.comms.ready?void 0:new Promise((t,e)=>{this.comms?.send("unfocus",void 0,i=>{this.comms?.halt(),t()})});this.comms?.halt()}}async show(t){return this.serialize(()=>this.showNow(t))}async showNow(t){if(this.destroyed)throw Error("Trying to show frame when it doesn't exist");if(!this.frame.parentElement)throw Error("Trying to show frame that is not attached to the DOM");return this.comms?this.comms.resume():this.comms=new te(this.frame.contentWindow,this.source),new Promise((e,i)=>{this.comms?.send("activate",void 0,()=>{this.comms?.send("focus",void 0,()=>{this.applyContentProtection(),this.timelineFragmentIds.length>0&&this.comms?.send("timeline_entries",this.timelineFragmentIds);let o=()=>{this.frame.style.removeProperty("visibility"),this.frame.style.removeProperty("opacity"),this.frame.style.removeProperty("pointer-events"),this.frame.ariaHidden=null,this.hidden=!1,j.UA.WebKit&&this.comms?.send("force_webkit_recalc",void 0),e()};t!==void 0?this.comms?.send("go_progression",t,o):o()})})})}setCSSProperties(t){this.destroyed||!this.frame.contentWindow||(this.hidden&&!this.comms&&(this.comms=new te(this.frame.contentWindow,this.source),this.comms.halt()),this.comms?.send("update_properties",t))}get iframe(){if(this.destroyed)throw Error("Trying to use frame when it doesn't exist");return this.frame}get realSize(){if(this.destroyed)throw Error("Trying to use frame client rect when it doesn't exist");return this.frame.getBoundingClientRect()}get isDestroyed(){return this.destroyed}get window(){if(this.destroyed||!this.frame.contentWindow)throw Error("Trying to use frame window when it doesn't exist");return this.frame.contentWindow}get atLeft(){return this.window.scrollX<5}get atRight(){return this.window.scrollX>this.window.document.scrollingElement.scrollWidth-this.window.innerWidth-5}get msg(){return this.comms}get ldr(){return this.loader}};var Vs=10,$s=5,Ki=class{constructor(t,e,i,o,r,s,a,h=[],l){this.pool=new Map,this.blobs=new Map,this.inprogress=new Map,this.pendingUpdates=new Map,this.injector=null,this.updateSequence=0,this.container=t,this.positions=e,this.currentCssProperties=i,this.injector=o??null,this.contentProtectionConfig=r||{},this.keyboardPeripheralsConfig=s||[],this.getFragmentIds=a??(()=>[]),this.resizeWatchSelectors=[...h],this.upgradeInsecureRequests=l??"always"}addResizeTarget(t){this.resizeWatchSelectors.includes(t)||this.resizeWatchSelectors.push(t),this.pool.forEach(e=>e.addResizeTarget(t))}removeResizeTarget(t){this.resizeWatchSelectors=this.resizeWatchSelectors.filter(e=>e!==t),this.pool.forEach(e=>e.removeResizeTarget(t))}async destroy(){let t=this.inprogress.values(),e=t.next(),i=[];for(;e.value;)i.push(e.value),e=t.next();i.length>0&&await Promise.allSettled(i),this.inprogress.clear();let o=this.pool.values(),r=o.next();for(;r.value;)await r.value.destroy(),r=o.next();this.pool.clear(),this.blobs.forEach(s=>s.reset()),this.blobs.clear(),this.injector?.dispose(),this.container.childNodes.forEach(s=>{(s.nodeType===Node.ELEMENT_NODE||s.nodeType===Node.TEXT_NODE)&&s.remove()})}async update(t,e,i,o=!1){for(;this.forcedUpdate;)await this.forcedUpdate;let r=++this.updateSequence,s=this.positions.findIndex(l=>l.locations.position===e.locations.position);if(s<0)throw Error(`Locator not found in position list: ${e.locations.position} > ${this.positions.reduce((l,c)=>c.locations.position||0>l?c.locations.position||0:l,0)}`);let a=this.positions[s].href;this.inprogress.has(a)&&await this.inprogress.get(a);let h=new Promise(async(l,c)=>{let d=[],m=[];this.positions.forEach((f,S)=>{(S>s+Vs||S<s-Vs)&&(d.includes(f.href)||d.push(f.href)),S<s+$s&&S>s-$s&&(m.includes(f.href)||m.push(f.href))}),d.forEach(async f=>{m.includes(f)||this.pool.has(f)&&(await this.pool.get(f)?.destroy(),this.pool.delete(f),this.pendingUpdates.has(f)&&this.pendingUpdates.set(f,{inPool:!1}))}),this.currentBaseURL!==void 0&&t.baseURL!==this.currentBaseURL&&(this.blobs.forEach(f=>f.reset()),this.blobs.clear()),this.currentBaseURL=t.baseURL,o&&(this.blobs.forEach(f=>f.reset()),this.blobs.clear(),this.pendingUpdates.clear());let p=async f=>{if(this.pendingUpdates.has(f)&&this.pendingUpdates.get(f)?.inPool===!1){let y=this.blobs.get(f);y&&(y.reset(),this.blobs.delete(f),this.pendingUpdates.delete(f))}if(this.pool.has(f)){let y=this.pool.get(f);if(!this.blobs.has(f))await y.destroy(),this.pool.delete(f),this.pendingUpdates.delete(f);else{await y.load(i);return}}let S=t.readingOrder.findWithHref(f);if(!S)return;this.blobs.has(f)||this.blobs.set(f,new Ee(t,this.currentBaseURL||"",S,{cssProperties:this.currentCssProperties,injector:this.injector,upgradeInsecureRequests:this.upgradeInsecureRequests}));let g=new wt(await this.blobs.get(f).build(),this.contentProtectionConfig,this.keyboardPeripheralsConfig,this.getFragmentIds(f),this.resizeWatchSelectors);return f!==a&&await g.hide(),this.container.appendChild(g.iframe),await g.load(i),this.pool.set(f,g),g};try{await Promise.all(m.filter(f=>f===a).map(f=>p(f)))}catch(f){c(f);return}if(r!==this.updateSequence){l();return}Promise.all(m.filter(f=>f!==a&&!this.inprogress.has(f)).map(async f=>{let S=p(f);this.inprogress.set(f,S);try{await S}finally{this.inprogress.get(f)===S&&this.inprogress.delete(f)}})).catch(f=>console.warn("Failed preloading frame",f));let u=this.pool.get(a);if(!u){l();return}if(u?.source!==this._currentFrame?.source||o){if(await this._currentFrame?.hide(),r!==this.updateSequence){l();return}let f=this.pool.get(a);if(!f){l();return}if(await f.load(i),r!==this.updateSequence){l();return}let S=this.pool.get(a);if(!S){l();return}if(await S.show(e.locations.progression),this._currentFrame=S,u){let g=this.container.ownerDocument.activeElement;g&&g.tagName==="IFRAME"&&g!==u.iframe&&u.iframe.focus({preventScroll:!0})}}l()});if(this.inprogress.set(a,h),o){let l=h.catch(()=>{});this.forcedUpdate=l,l.then(()=>{this.forcedUpdate===l&&(this.forcedUpdate=void 0)})}try{await h}finally{this.inprogress.delete(a)}}setCSSProperties(t){if(!((e,i)=>{let o=Object.keys(e),r=Object.keys(i);if(o.length!==r.length)return!1;for(let s of o)if(e[s]!==i[s])return!1;return!0})(this.currentCssProperties||{},t)){this.currentCssProperties=t,this.pool.forEach(e=>{e.setCSSProperties(t)});for(let e of this.blobs.keys())this.pendingUpdates.set(e,{inPool:this.pool.has(e)})}}get currentFrames(){return[this._currentFrame]}_frameFor(t){return this.pool.get(t)}get currentBounds(){let t={x:0,y:0,width:0,height:0,top:0,right:0,bottom:0,left:0,toJSON(){return this}};return this.currentFrames.forEach(e=>{if(!e)return;let i=e.realSize;t.x=Math.min(t.x,i.x),t.y=Math.min(t.y,i.y),t.width+=i.width,t.height=Math.max(t.height,i.height),t.top=Math.min(t.top,i.top),t.right=Math.min(t.right,i.right),t.bottom=Math.min(t.bottom,i.bottom),t.left=Math.min(t.left,i.left)}),t}};var Ih=(n=>(n[n.Left=0]="Left",n[n.Center=1]="Center",n[n.Right=2]="Right",n))(Ih||{}),Uh=(n=>(n[n.Top=0]="Top",n[n.Middle=1]="Middle",n[n.Bottom=2]="Bottom",n))(Uh||{}),qi=class{constructor(){this.outerWidth=0,this.outerHeight=0,this.HTML=document.documentElement,this.Head=document.head,this.Body=document.body}refreshOuterPixels(t){j.OS.iOS||(this.outerHeight=window.outerHeight-window.innerHeight,j.OS.Android&&j.UA.Chrome&&window.screen.height>window.innerHeight&&(this.outerHeight=(window.screen.height-window.innerHeight)/1.5),this.outerWidth=window.outerWidth-window.innerWidth)}getBibiEventCoord(t,e=0){let i={X:0,Y:0};return/^touch/.test(t.type)?(i.X=t.touches[e].screenX,i.Y=t.touches[e].screenY):(i.X=t.screenX,i.Y=t.screenY),(t.target.ownerDocument?.documentElement||t.target.documentElement)===this.HTML&&(i.X-=this.HTML.scrollLeft+this.Body.scrollLeft,i.Y-=this.HTML.scrollTop+this.Body.scrollTop),i.X-=this.outerWidth,i.Y-=this.outerHeight,i}getTouchDistance(t){if(t.touches.length!==2)return 0;let e=t.touches[0].screenX-this.outerWidth,i=t.touches[0].screenY-this.outerHeight,o=t.touches[1].screenX-this.outerWidth,r=t.touches[1].screenY-this.outerHeight;return Math.sqrt(Math.pow(o-e,2)+Math.pow(r-i,2))}getTouchCenter(t){if(t.touches.length!==2)return null;let e=this.HTML.scrollLeft+this.Body.scrollLeft,i=this.HTML.scrollTop+this.Body.scrollTop,o=t.touches[0].screenX-this.outerWidth-e,r=t.touches[0].screenY-this.outerHeight-i,s=t.touches[1].screenX-this.outerWidth-e,a=t.touches[1].screenY-this.outerHeight-i;return{X:(o+s)/2,Y:(r+a)/2}}getBibiEvent(t){if(!t)return{Coord:null,Division:null,Ratio:null,Target:null};let e=this.getBibiEventCoord(t),i=.3,o={X:e.X/window.innerWidth,Y:e.Y/window.innerHeight},r,s,a,h;a=r=i,h=s=1-i;let l={X:null,Y:null};return o.X<a?l.X=0:h<o.X?l.X=2:l.X=1,o.Y<r?l.Y=0:s<o.Y?l.Y=2:l.Y=1,{Target:t.target,Coord:e,Ratio:o,Division:l}}};var Ji=class{constructor(){this._DOM={show:!1,pinchTarget:document.createElement("div"),touch1:document.createElement("div"),touch2:document.createElement("div"),center:document.createElement("div"),stats:document.createElement("div")},this._DOM.show=!0,this._DOM.pinchTarget.style.zIndex=this._DOM.stats.style.zIndex=this._DOM.center.style.zIndex=this._DOM.touch1.style.zIndex=this._DOM.touch2.style.zIndex="100000",this._DOM.pinchTarget.style.position=this._DOM.stats.style.position=this._DOM.center.style.position=this._DOM.touch1.style.position=this._DOM.touch2.style.position="absolute",this._DOM.pinchTarget.style.borderRadius=this._DOM.center.style.borderRadius=this._DOM.touch1.style.borderRadius=this._DOM.touch2.style.borderRadius="50%",this._DOM.pinchTarget.style.pointerEvents=this._DOM.stats.style.pointerEvents=this._DOM.center.style.pointerEvents=this._DOM.touch1.style.pointerEvents=this._DOM.touch2.style.pointerEvents="none",this._DOM.pinchTarget.style.display=this._DOM.center.style.display=this._DOM.touch1.style.display=this._DOM.touch2.style.display="none",this._DOM.pinchTarget.style.paddingTop=this._DOM.center.style.paddingTop="10px",this._DOM.pinchTarget.style.width=this._DOM.pinchTarget.style.height=this._DOM.center.style.width=this._DOM.center.style.height="10px",this._DOM.pinchTarget.style.backgroundColor="green",this._DOM.center.style.backgroundColor="red",this._DOM.touch1.style.backgroundColor=this._DOM.touch2.style.backgroundColor="blue",this._DOM.touch1.style.height=this._DOM.touch2.style.height="20px",this._DOM.touch1.style.width=this._DOM.touch2.style.width="20px",this._DOM.touch1.style.paddingTop=this._DOM.touch2.style.paddingTop="20px",this._DOM.touch1.textContent="1",this._DOM.touch2.textContent="2",this._DOM.stats.style.padding="20px",this._DOM.stats.style.backgroundColor="rgba(0,0,0,0.5)",this._DOM.stats.style.color="white",this._DOM.stats.textContent="[stats]",document.body.appendChild(this._DOM.stats),document.body.appendChild(this._DOM.center),document.body.appendChild(this._DOM.touch1),document.body.appendChild(this._DOM.touch2),document.body.appendChild(this._DOM.pinchTarget)}get show(){return this.DOM.show}get DOM(){return this._DOM}};var Xs=6,Pn=1.02,Ys=50,ft=()=>typeof window.CSSTransformValue<"u",Zi=class{constructor(t,e=!1){this.dragState=0,this.minimumMoved=!1,this.pan={startX:0,endX:0,startY:0,overscrollX:0,overscrollY:0,letItGo:!1,preventClick:!1,translateX:0,translateY:0,touchID:0},this.pinch={startDistance:0,startScale:0,target:{X:0,Y:0},touchN:0,startTranslate:{X:0,Y:0}},this._scale=1,this.scaleDebouncer=0,this.frameBounds=null,this.debugger=null,this.btouchstartHandler=this.touchstartHandler.bind(this),this.btouchendHandler=this.touchendHandler.bind(this),this.btouchmoveHandler=this.touchmoveHandler.bind(this),this.bdblclickHandler=this.dblclickHandler.bind(this),this.bmousedownHandler=this.mousedownHandler.bind(this),this.bmouseupHandler=this.mouseupHandler.bind(this),this.bmousemoveHandler=this.mousemoveHandler.bind(this),this.moveFrame=0,this.dragTranslate=null,this.dragTransform=null,this.manager=t,this.coordinator=new qi,this.attachEvents(),e&&(this.debugger=new Ji)}get scale(){return this._scale}set scale(t){isNaN(t)&&(t=1),window.clearTimeout(this.scaleDebouncer),this.scaleDebouncer=window.setTimeout(()=>{this.dragState===0&&this.scale<Pn&&(this.pan.translateX=0,this.pan.translateY=0,this.clearPan(),this.manager.updateBookStyle()),this.manager.listener("zoom",t)},100),this._scale=t}attachEvents(){this.observe(this.manager.spineElement),this.pan={startX:0,startY:0,endX:0,overscrollX:0,overscrollY:0,letItGo:!1,preventClick:!1,translateX:0,translateY:0,touchID:0},this.pinch={startDistance:0,startScale:0,target:{X:0,Y:0},startTranslate:{X:0,Y:0},touchN:0}}clearPan(){this.pan.letItGo=!1,this.pan.touchID=0,this.pan.endX=0,this.pan.overscrollX=0,this.pan.overscrollY=0}clearPinch(){this.pinch={startDistance:0,startScale:this.pinch.startScale,target:{X:0,Y:0},touchN:0,startTranslate:{X:0,Y:0}}}observe(t){t.addEventListener("touchstart",this.btouchstartHandler),t.addEventListener("touchend",this.btouchendHandler),t.addEventListener("touchmove",this.btouchmoveHandler,{passive:!0}),t.addEventListener("dblclick",this.bdblclickHandler,{passive:!0}),t.addEventListener("mousedown",this.bmousedownHandler),t.addEventListener("mouseup",this.bmouseupHandler),t.addEventListener("mousemove",this.bmousemoveHandler)}clickHandler(t){}touchstartHandler(t){if(["TEXTAREA","OPTION","INPUT","SELECT"].indexOf(t.target.nodeName)!==-1)return;switch(t.stopPropagation(),this.frameBounds=this.manager.currentBounds,this.coordinator.refreshOuterPixels(this.frameBounds),t.touches.length){case 3:return;case 2:{t.preventDefault(),this.pinch.startDistance=this.coordinator.getTouchDistance(t);let i=this.startTouch(t);this.pan.startX=i.X,this.pan.startY=i.Y,this.dragState=2,this.manager.updateBookStyle(!0),this.isScaled?(this.pinch.target.X-=this.pan.translateX*(this.pinch.startScale/this.scale),this.pinch.target.Y-=this.pan.translateY*(this.pinch.startScale/this.scale),this.pinch.target={X:0,Y:0},this.pinch.startScale=1/this.scale):(this.pinch.target={X:0,Y:0},this.pinch.startScale=this.scale),this.pinch.startTranslate={X:this.pan.translateX,Y:this.pan.translateY},this.debugger?.show&&(this.debugger.DOM.touch2.style.display="",this.debugger.DOM.center.style.display="",this.debugger.DOM.pinchTarget.style.display="");return}case 1:this.pan.touchID=t.touches[0].identifier,this.debugger?.show&&(this.debugger.DOM.touch1.style.display="");default:this.dragState<1&&(this.dragState=1),this.manager.updateBookStyle(!0)}this.manager.updateSpineStyle(!1);let e=this.startTouch(t);this.pan.startX=e.X,this.pan.startY=e.Y}startTouch(t){let e=this.coordinator.getTouchCenter(t)||this.coordinator.getBibiEventCoord(t);return{X:e.X-this.manager.width/2-this.pan.translateX*this.scale+this.manager.width/2,Y:e.Y-this.manager.height/2-this.pan.translateY*this.scale+this.manager.height/2}}touchendHandler(t){if(t.stopPropagation(),!t.touches||t.touches.length===0)this.pan.endX&&!this.isScaled?(this.pinch.touchN&&(this.pan.endX=this.pan.startX),this.updateAfterDrag()):!this.pinch.touchN&&Math.abs(this.pan.overscrollX)>Ys&&Math.abs(this.pan.overscrollY)<Ys/2&&(this.pan.startX=0,this.pan.endX=-this.pan.overscrollX,this.updateAfterDrag()),this.dragState=0,this.minimumMoved=!1,this.clearPinch(),this.debugger?.show&&(this.debugger.DOM.center.style.display="none",this.debugger.DOM.touch1.style.display="none",this.debugger.DOM.touch2.style.display="none");else if(t.touches.length===1){this.dragState=1,t.touches[0].identifier!==this.pan.touchID&&(this.pan.touchID=t.touches[0].identifier),this.debugger?.show&&(this.debugger.DOM.center.style.display="none",this.debugger.DOM.touch2.style.display="none",this.debugger.DOM.pinchTarget.style.display="none");let e=this.startTouch(t);this.pan.startX=e.X,this.pan.startY=e.Y}window.setTimeout(()=>{this.manager.updateBookStyle(!0),this.dragState===0&&(this.scale<Pn&&(this.pan.translateX=0,this.pan.translateY=0),this.clearPan()),this.manager.updateBookStyle(!0)},50)}touchmoveHandler(t){t.stopPropagation();let e=this.coordinator.getBibiEventCoord(t);Math.abs(this.pan.startY-e.Y)+Math.abs(this.pan.startX-e.X)>5&&(this.minimumMoved||(this.manager.deselect(),this.minimumMoved=!0),this.dragState<1&&(this.dragState=1));let i=this.coordinator?.getTouchDistance(t),o=!1,r=this.scale;if(this.dragState===2&&i){if(this.pinch.touchN++,this.pinch.touchN<4)return;let s=i/this.pinch.startDistance*this.scale;s>=Xs&&(s=Xs),s<=Pn&&(s=1),this.scale=s,this.pinch.startDistance=i,o=!0}if(this.pan.letItGo===!1&&(this.pan.letItGo=Math.abs(this.pan.startY-e.Y)<Math.abs(this.pan.startX-e.X)),this.debugger?.show&&(this.debugger.DOM.touch1.style.top=`${e.Y-10}px`,this.debugger.DOM.touch1.style.left=`${e.X-10}px`,this.debugger.DOM.touch1.innerText=`${e.X.toFixed(2)},${e.Y.toFixed(2)}`),this.dragState>0&&this.isScaled||this.dragState>1){if(this.dragState===1){let h={X:e.X-this.manager.width/2,Y:e.Y-this.manager.height/2};this.pan.translateX=(h.X-(this.pan.startX-this.manager.width/2))*1/this.scale,this.pan.translateY=(h.Y-(this.pan.startY-this.manager.height/2))*1/this.scale}else if(this.dragState===2){let h=this.coordinator.getTouchCenter(t);if(this.debugger?.show){this.debugger.DOM.center.style.top=`${h.Y-5}px`,this.debugger.DOM.center.style.left=`${h.X-5}px`,this.debugger.DOM.center.innerText=`${h.X.toFixed(2)},${h.Y.toFixed(2)}`;let p=this.coordinator.getBibiEventCoord(t,1);this.debugger.DOM.touch2.style.top=`${p.Y-10}px`,this.debugger.DOM.touch2.style.left=`${p.X-10}px`,this.debugger.DOM.touch2.innerText=`${p.X.toFixed(2)},${p.Y.toFixed(2)}`}h.X-=this.manager.width/2,h.Y-=this.manager.height/2;let l=-h.X/r;l+=h.X/this.scale,this.pinch.target.X+=l,h.X+=this.pinch.target.X*this.scale/this.pinch.startScale;let c=-h.Y/r;c+=h.Y/this.scale,this.pinch.target.Y+=c,h.Y+=this.pinch.target.Y*this.scale/this.pinch.startScale;let d=(h.X-(this.pan.startX-this.manager.width/2))*1/this.scale,m=(h.Y-(this.pan.startY-this.manager.height/2))*1/this.scale;this.pan.translateX=d,this.pan.translateY=m,this.debugger?.show&&(this.debugger.DOM.pinchTarget.style.left=`${this.pinch.target.X*this.scale/this.pinch.startScale-5+this.manager.width/2}px`,this.debugger.DOM.pinchTarget.style.top=`${this.pinch.target.Y*this.scale/this.pinch.startScale-5+this.manager.height/2}px`,this.debugger.DOM.pinchTarget.innerText=`${(this.pinch.target.X*this.scale/this.pinch.startScale).toFixed(2)},${(this.pinch.target.Y*this.scale/this.pinch.startScale).toFixed(2)}`)}let s=this.frameBounds.width/6,a=this.frameBounds.height/6;this.pan.translateX<-s&&(this.pan.overscrollX=-(s+this.pan.translateX),this.pan.translateX=-s),this.pan.translateY<-a&&(this.pan.overscrollY=-(a+this.pan.translateY),this.pan.translateY=-a),this.pan.translateX>s&&(this.pan.overscrollX=s-this.pan.translateX,this.pan.translateX=s),this.pan.translateY>a&&(this.pan.overscrollY=a-this.pan.translateY,this.pan.translateY=a),o=!0,this.debugger?.show&&(this.debugger.DOM.stats.innerText=`TX: ${this.pan.translateX.toFixed(2)}
TY: ${this.pan.translateY.toFixed(2)}
Zoom: ${this.scale.toFixed(2)}
Overscroll: ${this.pan.overscrollX.toFixed(2)},${this.pan.overscrollY.toFixed(2)}`)}if(o){this.manager.updateBookStyle();return}if(this.dragState>0&&this.pan.letItGo){this.pan.endX=e.X;let s=this.manager.currentSlide*(this.manager.width/this.manager.perPage),a=this.pan.endX-this.pan.startX,h=this.manager.rtl?s+a:s-a,l=window.devicePixelRatio||1,c=Math.round((this.manager.rtl?1:-1)*h*l)/l;cancelAnimationFrame(this.moveFrame),this.moveFrame=requestAnimationFrame(()=>{requestAnimationFrame(()=>{ft()?(this.dragTransform||(this.dragTranslate=new CSSTranslate(CSS.px(0),CSS.px(0),CSS.px(0)),this.dragTransform=new CSSTransformValue([this.dragTranslate])),this.dragTranslate.x.value=c,this.manager.spineElement.attributeStyleMap.set("transform",this.dragTransform)):this.manager.spineElement.style.transform=`translate3d(${c}px, 0, 0)`})})}}dblclickHandler(t){clearTimeout(this.dtimer),this.pdblclick=!0,this.dtimer=window.setTimeout(()=>this.pdblclick=!1,200),!this.disableDblClick&&this.isScaled&&(this.scale=1)}get isScaled(){return this.scale>1}addTouch(t){t.touches=[{pageX:t.pageX,pageY:t.pageY}]}mousedownHandler(t){this.isScaled&&(this.addTouch(t),this.touchstartHandler(t))}mouseupHandler(t){this.isScaled&&this.touchendHandler(t)}mousemoveHandler(t){this.isScaled&&t.buttons>0&&(t.preventDefault(),this.addTouch(t),this.touchmoveHandler(t))}updateAfterDrag(){let t=(this.manager.rtl?-1:1)*(this.pan.endX-this.pan.startX),e=Math.abs(t);t>0&&e>this.manager.threshold&&this.manager.slength>this.manager.perPage?this.manager.listener("no_less",void 0):t<0&&e>this.manager.threshold&&this.manager.slength>this.manager.perPage&&this.manager.listener("no_more",void 0),this.manager.slideToCurrent(!0,!0)}};var Qi=class{constructor(t,e,i,o={},r=[],s=[]){this.frameIsAppended=!1,this.pendingUnwatchSelectors=[],this.currModules=[],this.viewportSize=void 0,this.serialize=Li(),this.cachedPage=void 0,this.peripherals=t,this.debugHref=i,this.contentProtectionConfig={...o},this.keyboardPeripheralsConfig=[...r],this.resizeWatchSelectors=[...s],this.frame=document.createElement("iframe"),this.frame.sandbox.value="allow-same-origin allow-scripts",this.frame.classList.add("readium-navigator-iframe"),this.frame.classList.add("blank"),this.frame.scrolling="no",this.frame.style.visibility="hidden",this.frame.ariaHidden="true",this.frame.style.display="none",this.frame.style.position="absolute",this.frame.style.pointerEvents="none",this.frame.style.transformOrigin="0 0",this.frame.style.transform="scale(1)",this.frame.style.background="#fff",this.frame.style.touchAction="none",this.frame.dataset.originalHref=i,this.source="about:blank",this.wrapper=document.createElement("div"),this.wrapper.style.position="relative",this.wrapper.style.contain="strict",this.wrapper.style.float=this.wrapper.style.cssFloat=e===x.rtl?"right":"left"}async load(t,e){return this.serialize(()=>this.loadNow(t,e))}async loadNow(t,e){return this.frameIsAppended||(this.wrapper.appendChild(this.frame),this.frameIsAppended=!0),this.source===e&&this.loadPromise&&[...this.currModules].sort().join("|")===[...t].sort().join("|")?this.loadPromise:(this.loaded&&this.source!==e&&this.window.stop(),this.source=e,this.loadPromise=new Promise((i,o)=>{if(this.loader&&this.loaded){let r=this.frame.contentWindow;if([...this.currModules].sort().join("|")===[...t].sort().join("|")){try{i(r),this.loadPromise=void 0}catch{}return}this.comms?.halt(),this.loader.destroy(),this.loader=new kt(r,t),this.currModules=t,this.comms=void 0,this.conditionBridge?.destroy();try{i(r),this.loadPromise=void 0}catch{}return}this.frame.addEventListener("load",()=>{let r=this.frame.contentWindow;this.loader=new kt(r,t),this.currModules=t,this.peripherals.observe(this.wrapper),this.peripherals.observe(r);try{i(r)}catch{}},{once:!0}),this.frame.addEventListener("error",r=>{try{o(r.error),this.loadPromise=void 0}catch{}},{once:!0}),this.frame.style.removeProperty("display"),this.frame.contentWindow.location.replace(this.source)}),this.loadPromise)}loadPageSize(){if(this.viewportSize)return this.viewportSize;let t=this.frame.contentWindow,e=t.document.head.querySelector("meta[name=viewport]");if(e){let i=/(\w+) *= *([^\s,]+)/g,o,r=0,s=0;for(;o=i.exec(e.content);)o[1]==="width"?r=Number.parseFloat(o[2]):o[1]==="height"&&(s=Number.parseFloat(o[2]));if(r>0&&s>0)return this.viewportSize={width:r,height:s},this.viewportSize}return{width:t.document.body.scrollWidth,height:t.document.body.scrollHeight}}update(t){if(!this.loaded)return;let e=this.loadPageSize(),i=Math.min(this.wrapper.clientWidth/e.width,this.wrapper.clientHeight/e.height);ft()?(this.frame.attributeStyleMap.set("width",CSS.px(e.width)),this.frame.attributeStyleMap.set("height",CSS.px(e.height)),this.frame.attributeStyleMap.set("transform",new CSSTransformValue([new CSSScale(i,i)]))):(this.frame.style.height=`${e.height}px`,this.frame.style.width=`${e.width}px`,this.frame.style.transform=`scale(${i})`);let o=this.frame.getBoundingClientRect(),r=this.wrapper.clientHeight-o.height;if(ft())if(this.frame.attributeStyleMap.set("top",CSS.px(r/2)),t===X.left){let s=this.wrapper.clientWidth-o.width;this.frame.attributeStyleMap.set("left",CSS.px(s))}else if(t===X.center){let s=this.wrapper.clientWidth-o.width;this.frame.attributeStyleMap.set("left",CSS.px(s/2))}else this.frame.attributeStyleMap.set("left",CSS.px(0));else if(this.frame.style.top=`${r/2}px`,t===X.left){let s=this.wrapper.clientWidth-o.width;this.frame.style.left=`${s}px`}else if(t===X.center){let s=this.wrapper.clientWidth-o.width;this.frame.style.left=`${s/2}px`}else this.frame.style.left="0px";this.frame.style.removeProperty("visibility"),this.frame.ariaHidden=null,this.frame.style.removeProperty("pointer-events"),this.frame.classList.remove("blank"),this.frame.classList.add("loaded")}async destroy(){return this.serialize(async()=>{this.conditionBridge?.destroy(),await this.unfocusNow(),this.loader?.destroy(),this.wrapper.remove()})}async unload(){return this.serialize(()=>this.unloadNow())}async unloadNow(){if(this.loaded)return this.deselect(),this.frame.style.visibility="hidden",this.frame.ariaHidden="true",this.frame.style.pointerEvents="none",this.frame.classList.add("blank"),this.frame.classList.remove("loaded"),this.comms?.halt(),this.loader?.destroy(),this.comms=void 0,this.conditionBridge?.destroy(),this.frame.blur(),new Promise((t,e)=>{this.frame.addEventListener("load",()=>{try{this.showPromise=void 0,t()}catch{}},{once:!0}),this.frame.addEventListener("error",i=>{try{this.showPromise=void 0,e(i.error)}catch{}},{once:!0}),this.source="about:blank",this.frame.contentWindow.location.replace("about:blank"),this.frame.style.display="none",this.frame.style.width="0px",this.frame.style.height="0px"})}deselect(){this.frame.contentWindow?.getSelection()?.removeAllRanges()}async unfocus(){return this.serialize(()=>this.unfocusNow())}async unfocusNow(){if(this.frame.parentElement)return this.comms===void 0||!this.comms.ready?void 0:(this.frame.blur(),new Promise((t,e)=>{this.comms?.send("unfocus",void 0,i=>{this.comms?.halt(),this.showPromise=void 0,t()})}));this.comms?.halt()}applyContentProtection(){this.comms||this.comms.resume(),this.comms.send("peripherals_protection",this.contentProtectionConfig),this.keyboardPeripheralsConfig&&this.keyboardPeripheralsConfig.length>0&&(this.conditionBridge?.destroy(),this.conditionBridge=new At(this.keyboardPeripheralsConfig,t=>{t.length>0&&this.comms.send("keyboard_peripherals",t)}),this.conditionBridge.setup()),this.contentProtectionConfig.protectPrinting?.disable&&this.comms.send("print_protection",this.contentProtectionConfig.protectPrinting),this.resizeWatchSelectors.forEach(t=>{this.comms.send("decoration_resize",{action:"watch",selector:t})}),this.pendingUnwatchSelectors.forEach(t=>{this.comms.send("decoration_resize",{action:"unwatch",selector:t})}),this.pendingUnwatchSelectors=[]}addResizeTarget(t){this.resizeWatchSelectors.includes(t)||this.resizeWatchSelectors.push(t),this.pendingUnwatchSelectors=this.pendingUnwatchSelectors.filter(e=>e!==t),this.comms?.ready&&this.comms.send("decoration_resize",{action:"watch",selector:t})}removeResizeTarget(t){this.resizeWatchSelectors=this.resizeWatchSelectors.filter(e=>e!==t),this.comms?.ready?this.comms.send("decoration_resize",{action:"unwatch",selector:t}):this.pendingUnwatchSelectors.includes(t)||this.pendingUnwatchSelectors.push(t)}async show(t){return this.serialize(()=>this.showNow(t))}async showNow(t){if(!this.frame.parentElement){console.warn("Trying to show frame that is not attached to the DOM");return}if(!this.loaded){this.showPromise=void 0;return}return this.showPromise?(this.cachedPage!==t&&(this.update(t),this.cachedPage=t),this.showPromise):(this.cachedPage=t,this.comms?this.comms.resume():this.comms=new te(this.frame.contentWindow,this.source),this.showPromise=new Promise((e,i)=>{this.comms.send("focus",void 0,o=>{this.update(this.cachedPage),this.applyContentProtection(),e()})}),this.showPromise)}async activate(){return this.serialize(()=>new Promise((t,e)=>{if(!this.comms?.ready)return t();this.comms?.send("activate",void 0,()=>{t()})}))}get element(){return this.wrapper}get iframe(){return this.frame}get realSize(){return this.frame.getBoundingClientRect()}get loaded(){return this.frame.contentWindow&&this.frame.contentWindow.location.href!=="about:blank"}set width(t){if(ft()){let e=this.wrapper.attributeStyleMap.get("width");if(e instanceof CSSUnitValue&&e.unit==="percent"&&e.value===t)return;this.wrapper.attributeStyleMap.set("width",CSS.percent(t))}else{let e=`${t}%`;if(this.wrapper.style.width===e)return;this.wrapper.style.width=e}}set height(t){if(ft()){let e=this.wrapper.attributeStyleMap.get("height");if(e instanceof CSSUnitValue&&e.unit==="px"&&e.value===t)return;this.wrapper.attributeStyleMap.set("height",CSS.px(t))}else{let e=`${t}px`;if(this.wrapper.style.height===e)return;this.wrapper.style.height=e}}get window(){if(!this.frame.contentWindow)throw Error("Trying to use frame window when it doesn't exist");return this.frame.contentWindow}get atLeft(){return this.window.scrollX<5}get atRight(){return this.window.scrollX>this.window.document.scrollingElement.scrollWidth-this.window.innerWidth-5}get msg(){return this.comms}get ldr(){return this.loader}};var eo=(n=>(n.auto="auto",n.landscape="landscape",n.portrait="portrait",n))(eo||{}),io=(n=>(n.auto="auto",n.both="both",n.none="none",n.landscape="landscape",n))(io||{}),to=class{constructor(t){this.shift=!0,this.spreads=[],this.nLandscape=0,this.index(t),this.testShift(t),console.log(`Indexed ${this.spreads.length} spreads for ${t.readingOrder.items.length} items`)}index(t,e=!1){this.nLandscape=0,t.readingOrder.items.forEach((i,o)=>{e||(t.readingOrder.items[o]=i.addProperties({number:o+1,isImage:i.type?.indexOf("image/")===0}));let r=i.properties?.otherProperties.orientation==="landscape";(!i.properties?.page||e)&&(i.properties=i.properties?.add({page:r?"center":((this.shift?0:1)+o-this.nLandscape)%2?t.metadata.readingProgression===x.rtl?"right":"left":t.metadata.readingProgression===x.rtl?"left":"right"})),(r||i.properties?.otherProperties.addBlank)&&this.nLandscape++}),e&&(this.spreads=[]),this.buildSpreads(t.readingOrder)}testShift(t){let e=!1;this.spreads.forEach((i,o)=>{if(i.length>1)return;let r=i[0],s=r.properties?.otherProperties.orientation;o===0&&(s==="landscape"||s!=="portrait"&&((r.width||0)>(r.height||0)||r.properties?.otherProperties.spread==="both"))&&(this.shift=!1),e&&r.properties?.page===X.center&&this.spreads[o-1][0].addProperties({addBlank:!0}),s==="portrait"&&r.properties?.page!=="center"&&r.properties?.otherProperties.number>1?e=!0:e=!1}),this.shift||this.index(t,!0)}buildSpreads(t){let e=[];t.items.forEach((i,o)=>{!o&&this.shift?this.spreads.push([i]):i.properties?.page===X.center?(e.length>0&&this.spreads.push(e),this.spreads.push([i]),e=[]):e.length>=2?(this.spreads.push(e),e=[i]):e.push(i)}),e.length>0&&this.spreads.push(e)}currentSpread(t,e){return this.spreads[Math.min(Math.floor(t/e),this.spreads.length-1)]}findByLink(t){return this.spreads.find(e=>e.includes(t))||void 0}};var Ks=8,qs=5,Hh=300,Wh=15e3,Bh=250,Js=150,Zs=500,oo=class{constructor(t,e,i,o,r,s,a,h=[],l){if(this.pool=new Map,this.blobs=new Map,this.inprogress=new Map,this.delayedShow=new Map,this.delayedTimeout=new Map,this.previousFrames=[],this.injector=null,this.width=0,this.height=0,this.currentSlide=0,this.spread=!0,this.orientationInternal=-1,this.bookScale=null,this.bookTranslate=null,this.bookTransform=null,this.container=t,this.positions=e,this.pub=i,this.injector=r??null,this.contentProtectionConfig=s||{},this.keyboardPeripheralsConfig=a||[],this.resizeWatchSelectors=[...h],this.upgradeInsecureRequests=l??"always",this.spreadPresentation=i.metadata.otherMetadata?.spread||io.auto,this.pub.metadata.effectiveReadingProgression!==x.rtl&&this.pub.metadata.effectiveReadingProgression!==x.ltr)throw Error("Unsupported reading progression for fixed-layout EPUB");this.spreader=new to(this.pub),this.containerHeightCached=t.clientHeight,this.bookElement=document.createElement("div"),this.bookElement.ariaLabel="Book",this.bookElement.tabIndex=-1,this.updateBookStyle(!0),this.spineElement=document.createElement("div"),this.spineElement.ariaLabel="Spine",this.bookElement.appendChild(this.spineElement),this.container.appendChild(this.bookElement),this.updateSpineStyle(!0),this.peripherals=new Zi(this);let c=document.createDocumentFragment();this.pub.readingOrder.items.forEach(d=>{let m=new Qi(this.peripherals,this.pub.metadata.effectiveReadingProgression,d.href,this.contentProtectionConfig,this.keyboardPeripheralsConfig,this.resizeWatchSelectors);this.pool.set(d.href,m),m.width=100/this.length*(d.properties?.otherProperties.orientation===eo.landscape||d.properties?.otherProperties.addBlank?this.perPage:1),m.height=this.height,c.appendChild(m.wrapper)}),this.spineElement.appendChild(c)}set listener(t){this._listener=t}get listener(){return this._listener}get doNotDisturb(){return this.peripherals.pan.touchID>0}resizeHandler(t=!0,e=!0){this.currentSlide+this.perPage>this.length&&(this.currentSlide=this.length<=this.perPage?0:this.length-1),this.containerHeightCached=this.container.clientHeight,this.orientationInternal=-1,this.updateSpineStyle(!0),t&&(this.currentSlide=this.reAlign(),this.slideToCurrent(!e,e)),clearTimeout(this.resizeTimeout),this.resizeTimeout=window.setTimeout(()=>{let i=100/this.length,o=new Map(this.pub.readingOrder.items.map(r=>[r.href,r]));this.pool.forEach((r,s)=>{let a=o.get(s);a&&requestAnimationFrame(()=>{if(r.width=i*(a.properties?.otherProperties.orientation===eo.landscape||a.properties?.otherProperties.addBlank?this.perPage:1),r.height=this.height,!r.loaded)return;let h=this.spreader.findByLink(a);r.update(this.spreadPosition(h,a))})})},Bh)}updateDimensions(){this.width=this.bookElement.clientWidth,this.height=this.bookElement.clientHeight}get rtl(){return this.pub.metadata.effectiveReadingProgression===x.rtl}get single(){return!this.spread||this.portrait}get perPage(){return this.spread&&!this.portrait?2:1}get threshold(){return 50}get portrait(){return this.spreadPresentation===io.none?!0:(this.orientationInternal===-1&&(this.orientationInternal=this.containerHeightCached>this.container.clientWidth?1:0),this.orientationInternal===1)}updateSpineStyle(t,e=!0){let i=0;if(this.updateDimensions(),this.perPage>1&&(i=this.width/2),ft())this.spineElement.attributeStyleMap.set("transition",new CSSUnparsedValue([t?`all ${e?Js:Zs}ms ease-out`:"all 0ms ease-out"])),this.spineElement.attributeStyleMap.set("margin-right",CSS.px(this.rtl?i:0)),this.spineElement.attributeStyleMap.set("margin-left",CSS.px(this.rtl?0:i)),this.spineElement.attributeStyleMap.set("width",CSS.px(this.width/this.perPage*this.length)),this.transform?this.spineElement.attributeStyleMap.set("transform",new CSSTransformValue([new CSSTranslate(CSS.px(this.transform||0),CSS.px(0),CSS.px(0))])):this.spineElement.attributeStyleMap.delete("transform"),this.spineElement.attributeStyleMap.set("contain",new CSSUnparsedValue(["content"]));else{let o={transition:t?`all ${e?Js:Zs}ms ease-out`:"all 0ms ease-out",marginRight:this.rtl?`${i}px`:"0",marginLeft:this.rtl?"0":`${i}px`,width:`${this.width/this.perPage*this.length}px`,transform:this.transform?`translate3d(${this.transform}px, 0px, 0px)`:"",contain:"content"};Object.assign(this.spineElement.style,o)}}updateBookStyle(t=!1){if(t){let r={overflow:"hidden",direction:this.pub.metadata.effectiveReadingProgression,cursor:"",height:"100%",width:"100%",position:"relative",outline:"none",transition:this.peripherals?.dragState?"none":"transform .15s ease-in-out",touchAction:"none"};Object.assign(this.bookElement.style,r)}let e=this.peripherals?.scale||1,i=this.peripherals?.pan.translateX||0,o=this.peripherals?.pan.translateY||0;ft()?(this.bookTransform||(this.bookScale=new CSSScale(1,1),this.bookTranslate=new CSSTranslate(CSS.px(0),CSS.px(0),CSS.px(0)),this.bookTransform=new CSSTransformValue([this.bookScale,this.bookTranslate])),this.bookScale.x.value=e,this.bookScale.y.value=e,this.bookTranslate.x.value=i,this.bookTranslate.y.value=o,this.bookElement.attributeStyleMap.set("transform",this.bookTransform)):this.bookElement.style.transform=`scale(${e}) translate3d(${i}px, ${o}px, 0px)`}goTo(t){if(this.slength<=this.perPage)return;t=this.reAlign(t);let e=this.currentSlide;this.currentSlide=Math.min(Math.max(t,0),this.length-1),e!==this.currentSlide&&this.slideToCurrent(!1)}onChange(){this.peripherals.scale=1,this.updateBookStyle()}get offset(){return(this.rtl?1:-1)*this.currentSlide*(this.width/this.perPage)}get length(){if(this.single)return this.slength;let t=this.slength+this.nLandscape;return this.shift&&t%2===0?t+1:t}get slength(){return this.pub.readingOrder.items.length||0}get shift(){return this.spreader.shift}get nLandscape(){return this.spreader.nLandscape}setPerPage(t){t===null?this.spread=!0:t===1?this.spread=!1:this.spread=!0,requestAnimationFrame(()=>this.resizeHandler(!0))}slideToCurrent(t,e=!0){this.updateDimensions(),t?requestAnimationFrame(()=>{requestAnimationFrame(()=>{this.transform=this.offset,this.updateSpineStyle(!0,e),this.deselect()})}):(this.transform=this.offset,this.updateSpineStyle(!1),this.deselect())}bounce(t=!1){requestAnimationFrame(()=>{this.transform=this.offset+50*(t?1:-1),this.updateSpineStyle(!0,!0),setTimeout(()=>{this.transform=this.offset,this.updateSpineStyle(!0,!0)},100)})}next(t=1){if(this.slength<=this.perPage)return!1;let e=this.currentSlide;return this.currentSlide=Math.min(this.currentSlide+t,this.length-1),this.perPage>1&&this.currentSlide%2&&this.currentSlide--,this.currentSlide===e&&(this.currentSlide+1,this.length),e!==this.currentSlide?(this.slideToCurrent(!0),this.onChange(),!0):(this.bounce(this.rtl),!1)}prev(t=1){if(this.slength<=this.perPage)return!1;let e=this.currentSlide;return this.currentSlide=Math.max(this.currentSlide-t,0),this.perPage>1&&this.currentSlide%2&&this.currentSlide++,e!==this.currentSlide?(this.slideToCurrent(!0),this.onChange(),!0):(this.bounce(!this.rtl),!1)}get ownerWindow(){return this.container.ownerDocument.defaultView||window}async destroy(){let t=this.inprogress.values(),e=t.next(),i=[];for(;e.value;)i.push(e.value),e=t.next();i.length>0&&await Promise.allSettled(i),this.inprogress.clear();let o=this.pool.values(),r=o.next();for(;r.value;)await r.value.destroy(),r=o.next();this.pool.clear(),this.blobs.forEach(s=>s.reset()),this.blobs.clear(),this.injector?.dispose(),this.container.childNodes.forEach(s=>{(s.nodeType===Node.ELEMENT_NODE||s.nodeType===Node.TEXT_NODE)&&s.remove()})}makeSpread(t){return this.perPage<2?[this.pub.readingOrder.items[t]]:this.spreader.currentSpread(t,this.perPage)}reAlign(t=this.currentSlide){return t%2&&!this.single&&t++,t}spreadPosition(t,e){return this.perPage<2?X.center:t.length<2?X.center:e.href===t[0].href?this.rtl?X.right:X.left:this.rtl?X.left:X.right}async waitForItem(t){if(this.inprogress.has(t)&&await this.inprogress.get(t),this.delayedShow.has(t)){let e=this.delayedTimeout.get(t);e>0?clearTimeout(e):await this.delayedShow.get(t),this.delayedTimeout.set(t,0),this.delayedShow.delete(t)}}async cancelShowing(t){if(this.delayedShow.has(t)){let e=this.delayedTimeout.get(t);e>0&&clearTimeout(e),this.delayedShow.delete(t)}}async update(t,e,i,o=!1){let r=this.pub.readingOrder.items.findIndex(h=>h.href===e.href);if(r<0)throw Error("Href not found in reading order");this.currentSlide!==r&&(this.currentSlide=this.reAlign(r),this.slideToCurrent(!0));let s=this.makeSpread(this.currentSlide);this.perPage>1&&r++;for(let h of s)await this.waitForItem(h.href);let a=new Promise(async(h,l)=>{let c=[],d=[];this.positions.forEach((g,y)=>{(y>r+Ks||y<r-Ks)&&(c.includes(g.href)||c.push(g.href)),y<r+qs&&y>r-qs&&(d.includes(g.href)||d.push(g.href))}),c.forEach(async g=>{d.includes(g)||this.pool.has(g)&&(this.cancelShowing(g),await this.pool.get(g)?.unload(),this.blobs.get(g)?.reset())}),this.currentBaseURL!==void 0&&t.baseURL!==this.currentBaseURL&&(this.blobs.forEach(g=>g.reset()),this.blobs.clear()),this.currentBaseURL=t.baseURL;let m=async g=>{let y=t.readingOrder.findIndexWithHref(g),b=t.readingOrder.items[y];if(b&&(this.blobs.has(g)||this.blobs.set(g,new Ee(t,this.currentBaseURL||"",b,{injector:this.injector,upgradeInsecureRequests:this.upgradeInsecureRequests})),!this.delayedShow.has(g))){let w=new Promise((R,E)=>{let P=!1,F=window.setTimeout(async()=>{this.delayedTimeout.set(g,0);try{let W=this.makeSpread(this.reAlign(y)),O=this.spreadPosition(W,b),ot=this.pool.get(g);await ot.load(i,await this.blobs.get(g).build(!0)),this.peripherals.isScaled||await ot.show(O)}catch(W){console.warn(`Failed preloading ${g}`,W)}this.delayedShow.delete(g),P=!0,R()},Hh);setTimeout(()=>{!P&&this.delayedShow.get(g)===w&&E(`Offscreen load timeout: ${g}`)},Wh),this.delayedTimeout.set(g,F)});this.delayedShow.set(g,w)}};try{await Promise.all(d.map(g=>m(g)))}catch(g){l(g);return}let p=[],u=[],f=[];for(let g of s){let y=this.pool.get(g.href),b=this.blobs.get(g.href);if(b){this.cancelShowing(g.href);try{await y.load(i,await b.build(!0)),await y.show(this.spreadPosition(s,g)),this.previousFrames.push(y),await y.activate(),p.push(y)}catch(w){console.warn(`Failed showing ${g.href}`,w),u.push(w),f.push(g)}}}if(p.length>0){let g=p[0].loadPageSize();for(let y of f){let b=this.pool.get(y.href),w=this.blobs.get(y.href);if(w)try{await b.load(i,await w.buildBlankFrame(g.width,g.height)),await b.show(this.spreadPosition(s,y)),this.previousFrames.push(b),await b.activate(),p.push(b)}catch(R){console.warn(`Failed showing a blank page for ${y.href}`,R)}}}else if(u.length>0){l(u[0]);return}for(;this.previousFrames.length>0;){let g=this.previousFrames.shift();g&&!p.includes(g)&&await g.unfocus()}this.previousFrames=p;let S=this.container.ownerDocument.activeElement;S&&S.tagName==="IFRAME"&&!p.some(g=>g.iframe===S)&&p[0]?.iframe.focus({preventScroll:!0}),h()});for(let h of s)this.inprogress.set(h.href,a);try{await a}finally{for(let h of s)this.inprogress.delete(h.href)}}addResizeTarget(t){this.resizeWatchSelectors.includes(t)||this.resizeWatchSelectors.push(t),this.pool.forEach(e=>e.addResizeTarget(t))}removeResizeTarget(t){this.resizeWatchSelectors=this.resizeWatchSelectors.filter(e=>e!==t),this.pool.forEach(e=>e.removeResizeTarget(t))}get currentFrames(){if(this.perPage<2){let t=this.pub.readingOrder.items[this.currentSlide];return[this.pool.get(t.href)]}return this.spreader.currentSpread(this.currentSlide,this.perPage).map(t=>this.pool.get(t.href))}get currentBounds(){let t={x:0,y:0,width:0,height:0,top:0,right:0,bottom:0,left:0,toJSON(){return this}};return this.currentFrames.forEach(e=>{if(!e)return;let i=e.realSize;t.x=Math.min(t.x,i.x),t.y=Math.min(t.y,i.y),t.width+=i.width,t.height=Math.max(t.height,i.height),t.top=Math.min(t.top,i.top),t.right=Math.min(t.right,i.right),t.bottom=Math.min(t.bottom,i.bottom),t.left=Math.min(t.left,i.left)}),t}get viewport(){let t={readingOrder:[],progressions:new Map,positions:null};return(this.perPage<2?[this.pub.readingOrder.items[this.currentSlide]]:this.spreader.currentSpread(this.currentSlide,this.perPage)).forEach(e=>{t.readingOrder.push(e.href),t.progressions.set(e.href,{start:0,end:1})}),t.positions=this.getCurrentNumbers(),t}getCurrentNumbers(){if(this.perPage<2)return[this.pub.readingOrder.items[this.currentSlide].properties?.otherProperties.number];let t=this.spreader.currentSpread(this.currentSlide,this.perPage);return t.length>1?[t[0].properties?.otherProperties.number,t[t.length-1].properties?.otherProperties.number]:[t[0].properties?.otherProperties.number]}deselect(){this.currentFrames?.forEach(t=>t?.deselect())}};var se=class n{constructor(t={}){this.backgroundColor=et(t.backgroundColor),this.blendFilter=A(t.blendFilter),this.constraint=k(t.constraint),this.columnCount=k(t.columnCount),this.darkenFilter=Ut(t.darkenFilter),this.deprecatedFontSize=A(t.deprecatedFontSize),this.fontFamily=et(t.fontFamily),this.fontSize=Ht(t.fontSize,ie.range),this.fontSizeNormalize=A(t.fontSizeNormalize),this.fontOpticalSizing=A(t.fontOpticalSizing),this.fontWeight=Ht(t.fontWeight,oe.range),this.fontWidth=Ht(t.fontWidth,ne.range),this.hyphens=A(t.hyphens),this.invertFilter=Ut(t.invertFilter),this.invertGaijiFilter=Ut(t.invertGaijiFilter),this.iOSPatch=A(t.iOSPatch),this.iPadOSPatch=A(t.iPadOSPatch),this.letterSpacing=k(t.letterSpacing),this.ligatures=A(t.ligatures),this.lineHeight=k(t.lineHeight),this.linkColor=et(t.linkColor),this.noRuby=A(t.noRuby),this.pageGutter=k(t.pageGutter),this.paragraphIndent=k(t.paragraphIndent),this.paragraphSpacing=k(t.paragraphSpacing),this.scroll=A(t.scroll),this.scrollPaddingTop=k(t.scrollPaddingTop),this.scrollPaddingBottom=k(t.scrollPaddingBottom),this.scrollPaddingLeft=k(t.scrollPaddingLeft),this.scrollPaddingRight=k(t.scrollPaddingRight),this.selectionBackgroundColor=et(t.selectionBackgroundColor),this.selectionTextColor=et(t.selectionTextColor),this.textAlign=Mi(t.textAlign,It),this.textColor=et(t.textColor),this.textNormalization=A(t.textNormalization),this.visitedColor=et(t.visitedColor),this.wordSpacing=k(t.wordSpacing),this.optimalLineLength=k(t.optimalLineLength),this.maximalLineLength=k(t.maximalLineLength),this.minimalLineLength=k(t.minimalLineLength)}static serialize(t){let{...e}=t;return JSON.stringify(e)}static deserialize(t){try{let e=JSON.parse(t);return new n(e)}catch(e){return console.error("Failed to deserialize preferences:",e),null}}merging(t){let e={...this};for(let i of Object.keys(t))t[i]!==void 0&&(i!=="maximalLineLength"||t[i]===null||t[i]>=(t.optimalLineLength??e.optimalLineLength??65))&&(i!=="minimalLineLength"||t[i]===null||t[i]<=(t.optimalLineLength??e.optimalLineLength??65))&&(e[i]=t[i]);return new n(e)}};var no=class{constructor(t){this.backgroundColor=et(t.backgroundColor)||null,this.blendFilter=A(t.blendFilter)??!1,this.constraint=k(t.constraint)||0,this.columnCount=k(t.columnCount)||null,this.darkenFilter=Ut(t.darkenFilter)??!1,this.deprecatedFontSize=A(t.deprecatedFontSize),(this.deprecatedFontSize===!1||this.deprecatedFontSize===null)&&(this.deprecatedFontSize=!CSS.supports("zoom","1")),this.fontFamily=et(t.fontFamily)||null,this.fontSize=Ht(t.fontSize,ie.range)||1,this.fontSizeNormalize=A(t.fontSizeNormalize)??!1,this.fontOpticalSizing=A(t.fontOpticalSizing)??null,this.fontWeight=Ht(t.fontWeight,oe.range)||null,this.fontWidth=Ht(t.fontWidth,ne.range)||null,this.hyphens=A(t.hyphens)??null,this.invertFilter=Ut(t.invertFilter)??!1,this.invertGaijiFilter=Ut(t.invertGaijiFilter)??!1,this.iOSPatch=t.iOSPatch===!1?!1:(mt.OS.iOS||mt.OS.iPadOS)&&mt.iOSRequest==="mobile",this.iPadOSPatch=t.iPadOSPatch===!1?!1:mt.OS.iPadOS&&mt.iOSRequest==="desktop",this.letterSpacing=k(t.letterSpacing)||null,this.ligatures=A(t.ligatures)??null,this.lineHeight=k(t.lineHeight)||null,this.linkColor=et(t.linkColor)||null,this.noRuby=A(t.noRuby)??!1,this.pageGutter=Ai(k(t.pageGutter),20),this.paragraphIndent=k(t.paragraphIndent)??null,this.paragraphSpacing=k(t.paragraphSpacing)??null,this.scroll=A(t.scroll)??!1,this.scrollPaddingTop=k(t.scrollPaddingTop)??null,this.scrollPaddingBottom=k(t.scrollPaddingBottom)??null,this.scrollPaddingLeft=k(t.scrollPaddingLeft)??null,this.scrollPaddingRight=k(t.scrollPaddingRight)??null,this.selectionBackgroundColor=et(t.selectionBackgroundColor)||null,this.selectionTextColor=et(t.selectionTextColor)||null,this.textAlign=Mi(t.textAlign,It)||null,this.textColor=et(t.textColor)||null,this.textNormalization=A(t.textNormalization)??!1,this.visitedColor=et(t.visitedColor)||null,this.wordSpacing=k(t.wordSpacing)||null,this.optimalLineLength=k(t.optimalLineLength)||65,this.maximalLineLength=Ai(Ls(t.maximalLineLength,this.optimalLineLength),80),this.minimalLineLength=Ai(Os(t.minimalLineLength,this.optimalLineLength),40),this.experiments=Ns(t.experiments)||null}};var jh="#FFFFFF",Gh="#121212",Vh="#0000EE",$h="#551A8B",Xh="#b4d8fe",Yh="inherit",ae={backgroundColor:jh,textColor:Gh,linkColor:Vh,visitedColor:$h,selectionBackgroundColor:Xh,selectionTextColor:Yh};var Ke=class{constructor(t,e,i){this.preferences=new se({...t}),this.settings=e,this.metadata=i,this.layout=this.metadata?.effectiveLayout||v.reflowable}clear(){this.preferences=new se({backgroundColor:null,blendFilter:null,columnCount:null,constraint:null,darkenFilter:null,deprecatedFontSize:null,fontFamily:null,fontSize:null,fontSizeNormalize:null,fontOpticalSizing:null,fontWeight:null,fontWidth:null,hyphens:null,invertFilter:null,invertGaijiFilter:null,iOSPatch:null,iPadOSPatch:null,letterSpacing:null,ligatures:null,lineHeight:null,linkColor:null,maximalLineLength:null,minimalLineLength:null,noRuby:null,optimalLineLength:null,pageGutter:null,paragraphIndent:null,paragraphSpacing:null,scroll:null,scrollPaddingTop:null,scrollPaddingBottom:null,scrollPaddingLeft:null,scrollPaddingRight:null,selectionBackgroundColor:null,selectionTextColor:null,textAlign:null,textColor:null,textNormalization:null,visitedColor:null,wordSpacing:null})}updatePreference(t,e){this.preferences[t]=e}get backgroundColor(){return new H({initialValue:this.preferences.backgroundColor,effectiveValue:this.settings.backgroundColor||ae.backgroundColor,isEffective:this.preferences.backgroundColor!==null,onChange:t=>{this.updatePreference("backgroundColor",t??null)}})}get blendFilter(){return new at({initialValue:this.preferences.blendFilter,effectiveValue:this.settings.blendFilter||!1,isEffective:this.preferences.blendFilter!==null,onChange:t=>{this.updatePreference("blendFilter",t??null)}})}get columnCount(){return new H({initialValue:this.preferences.columnCount,effectiveValue:this.settings.columnCount||null,isEffective:this.layout!==v.fixed&&!this.settings.scroll,onChange:t=>{this.updatePreference("columnCount",t??null)}})}get constraint(){return new H({initialValue:this.preferences.constraint,effectiveValue:this.preferences.constraint||0,isEffective:!0,onChange:t=>{this.updatePreference("constraint",t??null)}})}get darkenFilter(){return new q({initialValue:typeof this.preferences.darkenFilter=="boolean"?100:this.preferences.darkenFilter,effectiveValue:typeof this.settings.darkenFilter=="boolean"?100:this.settings.darkenFilter||0,isEffective:this.settings.darkenFilter!==null,onChange:t=>{this.updatePreference("darkenFilter",t??null)},supportedRange:ee.range,step:ee.step})}get deprecatedFontSize(){return new at({initialValue:this.preferences.deprecatedFontSize,effectiveValue:CSS.supports("zoom","1")?this.settings.deprecatedFontSize||!1:!0,isEffective:this.layout!==v.fixed,onChange:t=>{this.updatePreference("deprecatedFontSize",t??null)}})}get fontFamily(){return new H({initialValue:this.preferences.fontFamily,effectiveValue:this.settings.fontFamily||null,isEffective:this.layout!==v.fixed,onChange:t=>{this.updatePreference("fontFamily",t??null)}})}get fontSize(){return new q({initialValue:this.preferences.fontSize,effectiveValue:this.settings.fontSize||1,isEffective:this.layout!==v.fixed,onChange:t=>{this.updatePreference("fontSize",t??null)},supportedRange:ie.range,step:ie.step})}get fontSizeNormalize(){return new at({initialValue:this.preferences.fontSizeNormalize,effectiveValue:this.settings.fontSizeNormalize||!1,isEffective:this.layout!==v.fixed&&this.preferences.fontSizeNormalize!==null,onChange:t=>{this.updatePreference("fontSizeNormalize",t??null)}})}get fontOpticalSizing(){return new at({initialValue:this.preferences.fontOpticalSizing,effectiveValue:this.settings.fontOpticalSizing||!0,isEffective:this.layout!==v.fixed&&this.preferences.fontOpticalSizing!==null,onChange:t=>{this.updatePreference("fontOpticalSizing",t??null)}})}get fontWeight(){return new q({initialValue:this.preferences.fontWeight,effectiveValue:this.settings.fontWeight||400,isEffective:this.layout!==v.fixed&&this.preferences.fontWeight!==null,onChange:t=>{this.updatePreference("fontWeight",t??null)},supportedRange:oe.range,step:oe.step})}get fontWidth(){return new q({initialValue:this.preferences.fontWidth,effectiveValue:this.settings.fontWidth||100,isEffective:this.layout!==v.fixed&&this.preferences.fontWidth!==null,onChange:t=>{this.updatePreference("fontWidth",t??null)},supportedRange:ne.range,step:ne.step})}get hyphens(){return new at({initialValue:this.preferences.hyphens,effectiveValue:this.settings.hyphens||!1,isEffective:this.layout!==v.fixed&&this.metadata?.effectiveReadingProgression===x.ltr&&this.preferences.hyphens!==null,onChange:t=>{this.updatePreference("hyphens",t??null)}})}get invertFilter(){return new q({initialValue:typeof this.preferences.invertFilter=="boolean"?100:this.preferences.invertFilter,effectiveValue:typeof this.settings.invertFilter=="boolean"?100:this.settings.invertFilter||0,isEffective:this.settings.invertFilter!==null,onChange:t=>{this.updatePreference("invertFilter",t??null)},supportedRange:ee.range,step:ee.step})}get invertGaijiFilter(){return new q({initialValue:typeof this.preferences.invertGaijiFilter=="boolean"?100:this.preferences.invertGaijiFilter,effectiveValue:typeof this.settings.invertGaijiFilter=="boolean"?100:this.settings.invertGaijiFilter||0,isEffective:this.preferences.invertGaijiFilter!==null,onChange:t=>{this.updatePreference("invertGaijiFilter",t??null)},supportedRange:ee.range,step:ee.step})}get iOSPatch(){return new at({initialValue:this.preferences.iOSPatch,effectiveValue:this.settings.iOSPatch||!1,isEffective:this.layout!==v.fixed,onChange:t=>{this.updatePreference("iOSPatch",t??null)}})}get iPadOSPatch(){return new at({initialValue:this.preferences.iPadOSPatch,effectiveValue:this.settings.iPadOSPatch||!1,isEffective:this.layout!==v.fixed,onChange:t=>{this.updatePreference("iPadOSPatch",t??null)}})}get letterSpacing(){return new q({initialValue:this.preferences.letterSpacing,effectiveValue:this.settings.letterSpacing||0,isEffective:this.layout!==v.fixed&&this.preferences.letterSpacing!==null,onChange:t=>{this.updatePreference("letterSpacing",t??null)},supportedRange:Sn.range,step:Sn.step})}get ligatures(){return new at({initialValue:this.preferences.ligatures,effectiveValue:this.settings.ligatures||!0,isEffective:(()=>{if(this.preferences.ligatures===null||this.layout===v.fixed)return!1;let t=this.metadata?.languages?.[0]?.toLowerCase();return!(t&&["zh","ja","ko","mn-mong"].some(e=>t.startsWith(e)))})(),onChange:t=>{this.updatePreference("ligatures",t??null)}})}get lineHeight(){return new q({initialValue:this.preferences.lineHeight,effectiveValue:this.settings.lineHeight,isEffective:this.layout!==v.fixed&&this.preferences.lineHeight!==null,onChange:t=>{this.updatePreference("lineHeight",t??null)},supportedRange:yn.range,step:yn.step})}get linkColor(){return new H({initialValue:this.preferences.linkColor,effectiveValue:this.settings.linkColor||ae.linkColor,isEffective:this.layout!==v.fixed&&this.preferences.linkColor!==null,onChange:t=>{this.updatePreference("linkColor",t??null)}})}get maximalLineLength(){return new q({initialValue:this.preferences.maximalLineLength,effectiveValue:this.settings.maximalLineLength,isEffective:this.layout!==v.fixed,onChange:t=>{this.updatePreference("maximalLineLength",t)},supportedRange:re.range,step:re.step})}get minimalLineLength(){return new q({initialValue:this.preferences.minimalLineLength,effectiveValue:this.settings.minimalLineLength,isEffective:this.layout!==v.fixed,onChange:t=>{this.updatePreference("minimalLineLength",t)},supportedRange:re.range,step:re.step})}get noRuby(){return new at({initialValue:this.preferences.noRuby,effectiveValue:this.settings.noRuby||!1,isEffective:this.layout!==v.fixed&&this.metadata?.languages?.includes("ja")||!1,onChange:t=>{this.updatePreference("noRuby",t??null)}})}get optimalLineLength(){return new q({initialValue:this.preferences.optimalLineLength,effectiveValue:this.settings.optimalLineLength,isEffective:this.layout!==v.fixed,onChange:t=>{this.updatePreference("optimalLineLength",t)},supportedRange:re.range,step:re.step})}get pageGutter(){return new H({initialValue:this.preferences.pageGutter,effectiveValue:this.settings.pageGutter,isEffective:this.layout!==v.fixed&&!this.settings.scroll,onChange:t=>{this.updatePreference("pageGutter",t??null)}})}get paragraphIndent(){return new q({initialValue:this.preferences.paragraphIndent,effectiveValue:this.settings.paragraphIndent||0,isEffective:this.layout!==v.fixed&&this.preferences.paragraphIndent!==null,onChange:t=>{this.updatePreference("paragraphIndent",t??null)},supportedRange:_n.range,step:_n.step})}get paragraphSpacing(){return new q({initialValue:this.preferences.paragraphSpacing,effectiveValue:this.settings.paragraphSpacing||0,isEffective:this.layout!==v.fixed&&this.preferences.paragraphSpacing!==null,onChange:t=>{this.updatePreference("paragraphSpacing",t??null)},supportedRange:bn.range,step:bn.step})}get scroll(){return new at({initialValue:this.preferences.scroll,effectiveValue:this.settings.scroll||!1,isEffective:this.layout!==v.fixed,onChange:t=>{this.updatePreference("scroll",t??null)}})}get scrollPaddingTop(){return new H({initialValue:this.preferences.scrollPaddingTop,effectiveValue:this.settings.scrollPaddingTop||0,isEffective:this.layout!==v.fixed&&!!this.settings.scroll&&this.preferences.scrollPaddingTop!==null,onChange:t=>{this.updatePreference("scrollPaddingTop",t??null)}})}get scrollPaddingBottom(){return new H({initialValue:this.preferences.scrollPaddingBottom,effectiveValue:this.settings.scrollPaddingBottom||0,isEffective:this.layout!==v.fixed&&!!this.settings.scroll&&this.preferences.scrollPaddingBottom!==null,onChange:t=>{this.updatePreference("scrollPaddingBottom",t??null)}})}get scrollPaddingLeft(){return new H({initialValue:this.preferences.scrollPaddingLeft,effectiveValue:this.settings.scrollPaddingLeft||0,isEffective:this.layout!==v.fixed&&!!this.settings.scroll&&this.preferences.scrollPaddingLeft!==null,onChange:t=>{this.updatePreference("scrollPaddingLeft",t??null)}})}get scrollPaddingRight(){return new H({initialValue:this.preferences.scrollPaddingRight,effectiveValue:this.settings.scrollPaddingRight||0,isEffective:this.layout!==v.fixed&&!!this.settings.scroll&&this.preferences.scrollPaddingRight!==null,onChange:t=>{this.updatePreference("scrollPaddingRight",t??null)}})}get selectionBackgroundColor(){return new H({initialValue:this.preferences.selectionBackgroundColor,effectiveValue:this.settings.selectionBackgroundColor||ae.selectionBackgroundColor,isEffective:this.layout!==v.fixed&&this.preferences.selectionBackgroundColor!==null,onChange:t=>{this.updatePreference("selectionBackgroundColor",t??null)}})}get selectionTextColor(){return new H({initialValue:this.preferences.selectionTextColor,effectiveValue:this.settings.selectionTextColor||ae.selectionTextColor,isEffective:this.layout!==v.fixed&&this.preferences.selectionTextColor!==null,onChange:t=>{this.updatePreference("selectionTextColor",t??null)}})}get textAlign(){return new Di({initialValue:this.preferences.textAlign,effectiveValue:this.settings.textAlign||It.start,isEffective:this.layout!==v.fixed&&this.preferences.textAlign!==null,onChange:t=>{this.updatePreference("textAlign",t??null)},supportedValues:Object.values(It)})}get textColor(){return new H({initialValue:this.preferences.textColor,effectiveValue:this.settings.textColor||ae.textColor,isEffective:this.layout!==v.fixed&&this.preferences.textColor!==null,onChange:t=>{this.updatePreference("textColor",t??null)}})}get textNormalization(){return new at({initialValue:this.preferences.textNormalization,effectiveValue:this.settings.textNormalization||!1,isEffective:this.layout!==v.fixed,onChange:t=>{this.updatePreference("textNormalization",t??null)}})}get visitedColor(){return new H({initialValue:this.preferences.visitedColor,effectiveValue:this.settings.visitedColor||ae.visitedColor,isEffective:this.layout!==v.fixed&&this.preferences.visitedColor!==null,onChange:t=>{this.updatePreference("visitedColor",t??null)}})}get wordSpacing(){return new q({initialValue:this.preferences.wordSpacing,effectiveValue:this.settings.wordSpacing||0,isEffective:this.layout!==v.fixed&&this.preferences.wordSpacing!==null,onChange:t=>{this.updatePreference("wordSpacing",t??null)},supportedRange:vn.range,step:vn.step})}};function le(n){let t=getComputedStyle(n),e=parseFloat(t.paddingLeft||"0"),i=parseFloat(t.paddingRight||"0");return n.clientWidth-e-i}function Qs(n){let t=getComputedStyle(n),e=parseFloat(t.paddingTop||"0"),i=parseFloat(t.paddingBottom||"0");return n.clientHeight-e-i}var Pe=class extends Xe{constructor(t){super(),this.a11yNormalize=t.a11yNormalize??null,this.backgroundColor=t.backgroundColor??null,this.blendFilter=t.blendFilter??null,this.bodyHyphens=t.bodyHyphens??null,this.colCount=t.colCount??null,this.darkenFilter=t.darkenFilter??null,this.deprecatedFontSize=t.deprecatedFontSize??null,this.fontFamily=t.fontFamily??null,this.fontOpticalSizing=t.fontOpticalSizing??null,this.fontSize=t.fontSize??null,this.fontSizeNormalize=t.fontSizeNormalize??null,this.fontWeight=t.fontWeight??null,this.fontWidth=t.fontWidth??null,this.invertFilter=t.invertFilter??null,this.invertGaijiFilter=t.invertGaijiFilter??null,this.iOSPatch=t.iOSPatch??null,this.iPadOSPatch=t.iPadOSPatch??null,this.letterSpacing=t.letterSpacing??null,this.ligatures=t.ligatures??null,this.lineHeight=t.lineHeight??null,this.lineLength=t.lineLength??null,this.linkColor=t.linkColor??null,this.noRuby=t.noRuby??null,this.paraIndent=t.paraIndent??null,this.paraSpacing=t.paraSpacing??null,this.selectionBackgroundColor=t.selectionBackgroundColor??null,this.selectionTextColor=t.selectionTextColor??null,this.textAlign=t.textAlign??null,this.textColor=t.textColor??null,this.view=t.view??null,this.visitedColor=t.visitedColor??null,this.wordSpacing=t.wordSpacing??null}toCSSProperties(){let t={};return this.a11yNormalize&&(t["--USER__a11yNormalize"]=this.toFlag("a11y")),this.backgroundColor&&(t["--USER__backgroundColor"]=this.backgroundColor),this.blendFilter&&(t["--USER__blendFilter"]=this.toFlag("blend")),this.bodyHyphens&&(t["--USER__bodyHyphens"]=this.bodyHyphens),this.colCount&&(t["--USER__colCount"]=this.toUnitless(this.colCount)),this.darkenFilter===!0?t["--USER__darkenFilter"]=this.toFlag("darken"):typeof this.darkenFilter=="number"&&(t["--USER__darkenFilter"]=this.toPercentage(this.darkenFilter)),this.deprecatedFontSize&&(t["--USER__fontSizeImplementation"]=this.toFlag("deprecatedFontSize")),this.fontFamily&&(t["--USER__fontFamily"]=this.fontFamily),this.fontOpticalSizing!=null&&(t["--USER__fontOpticalSizing"]=this.fontOpticalSizing),this.fontSize!=null&&(t["--USER__fontSize"]=this.toPercentage(this.fontSize,!0)),this.fontSizeNormalize&&(t["--USER__fontSizeNormalize"]=this.toFlag("normalize")),this.fontWeight!=null&&(t["--USER__fontWeight"]=this.toUnitless(this.fontWeight)),this.fontWidth!=null&&(t["--USER__fontWidth"]=typeof this.fontWidth=="string"?this.fontWidth:this.toUnitless(this.fontWidth)),this.invertFilter===!0?t["--USER__invertFilter"]=this.toFlag("invert"):typeof this.invertFilter=="number"&&(t["--USER__invertFilter"]=this.toPercentage(this.invertFilter)),this.invertGaijiFilter===!0?t["--USER__invertGaiji"]=this.toFlag("invertGaiji"):typeof this.invertGaijiFilter=="number"&&(t["--USER__invertGaiji"]=this.toPercentage(this.invertGaijiFilter)),this.iOSPatch&&(t["--USER__iOSPatch"]=this.toFlag("iOSPatch")),this.iPadOSPatch&&(t["--USER__iPadOSPatch"]=this.toFlag("iPadOSPatch")),this.letterSpacing!=null&&(t["--USER__letterSpacing"]=this.toRem(this.letterSpacing)),this.ligatures&&(t["--USER__ligatures"]=this.ligatures),this.lineHeight!=null&&(t["--USER__lineHeight"]=this.toUnitless(this.lineHeight)),this.lineLength!=null&&(t["--USER__lineLength"]=this.toPx(this.lineLength)),this.linkColor&&(t["--USER__linkColor"]=this.linkColor),this.noRuby&&(t["--USER__noRuby"]=this.toFlag("noRuby")),this.paraIndent!=null&&(t["--USER__paraIndent"]=this.toRem(this.paraIndent)),this.paraSpacing!=null&&(t["--USER__paraSpacing"]=this.toRem(this.paraSpacing)),this.selectionBackgroundColor&&(t["--USER__selectionBackgroundColor"]=this.selectionBackgroundColor),this.selectionTextColor&&(t["--USER__selectionTextColor"]=this.selectionTextColor),this.textAlign&&(t["--USER__textAlign"]=this.textAlign),this.textColor&&(t["--USER__textColor"]=this.textColor),this.view&&(t["--USER__view"]=this.toFlag(this.view)),this.visitedColor&&(t["--USER__visitedColor"]=this.visitedColor),this.wordSpacing!=null&&(t["--USER__wordSpacing"]=this.toRem(this.wordSpacing)),t}},ro=class extends Xe{constructor(t){super(),this.backgroundColor=t.backgroundColor??null,this.baseFontFamily=t.baseFontFamily??null,this.baseFontSize=t.baseFontSize??null,this.baseLineHeight=t.baseLineHeight??null,this.boxSizingMedia=t.boxSizingMedia??null,this.boxSizingTable=t.boxSizingTable??null,this.colWidth=t.colWidth??null,this.colCount=t.colCount??null,this.colGap=t.colGap??null,this.codeFontFamily=t.codeFontFamily??null,this.compFontFamily=t.compFontFamily??null,this.defaultLineLength=t.defaultLineLength??null,this.flowSpacing=t.flowSpacing??null,this.humanistTf=t.humanistTf??null,this.linkColor=t.linkColor??null,this.maxMediaWidth=t.maxMediaWidth??null,this.maxMediaHeight=t.maxMediaHeight??null,this.modernTf=t.modernTf??null,this.monospaceTf=t.monospaceTf??null,this.noOverflow=t.noOverflow??null,this.noVerticalPagination=t.noVerticalPagination??null,this.oldStyleTf=t.oldStyleTf??null,this.pageGutter=t.pageGutter??null,this.paraIndent=t.paraIndent??null,this.paraSpacing=t.paraSpacing??null,this.primaryColor=t.primaryColor??null,this.scrollPaddingBottom=t.scrollPaddingBottom??null,this.scrollPaddingLeft=t.scrollPaddingLeft??null,this.scrollPaddingRight=t.scrollPaddingRight??null,this.scrollPaddingTop=t.scrollPaddingTop??null,this.sansSerifJa=t.sansSerifJa??null,this.sansSerifJaV=t.sansSerifJaV??null,this.sansTf=t.sansTf??null,this.secondaryColor=t.secondaryColor??null,this.selectionBackgroundColor=t.selectionBackgroundColor??null,this.selectionTextColor=t.selectionTextColor??null,this.serifJa=t.serifJa??null,this.serifJaV=t.serifJaV??null,this.textColor=t.textColor??null,this.typeScale=t.typeScale??null,this.visitedColor=t.visitedColor??null,this.experiments=t.experiments??null}toCSSProperties(){let t={};return this.backgroundColor&&(t["--RS__backgroundColor"]=this.backgroundColor),this.baseFontFamily&&(t["--RS__baseFontFamily"]=this.baseFontFamily),this.baseFontSize!=null&&(t["--RS__baseFontSize"]=this.toRem(this.baseFontSize)),this.baseLineHeight!=null&&(t["--RS__baseLineHeight"]=this.toUnitless(this.baseLineHeight)),this.boxSizingMedia&&(t["--RS__boxSizingMedia"]=this.boxSizingMedia),this.boxSizingTable&&(t["--RS__boxSizingTable"]=this.boxSizingTable),this.colWidth!=null&&(t["--RS__colWidth"]=this.colWidth),this.colCount!=null&&(t["--RS__colCount"]=this.toUnitless(this.colCount)),this.colGap!=null&&(t["--RS__colGap"]=this.toPx(this.colGap)),this.codeFontFamily&&(t["--RS__codeFontFamily"]=this.codeFontFamily),this.compFontFamily&&(t["--RS__compFontFamily"]=this.compFontFamily),this.defaultLineLength!=null&&(t["--RS__defaultLineLength"]=this.toPx(this.defaultLineLength)),this.flowSpacing!=null&&(t["--RS__flowSpacing"]=this.toRem(this.flowSpacing)),this.humanistTf&&(t["--RS__humanistTf"]=this.humanistTf),this.linkColor&&(t["--RS__linkColor"]=this.linkColor),this.maxMediaWidth&&(t["--RS__maxMediaWidth"]=this.toVw(this.maxMediaWidth)),this.maxMediaHeight&&(t["--RS__maxMediaHeight"]=this.toVh(this.maxMediaHeight)),this.modernTf&&(t["--RS__modernTf"]=this.modernTf),this.monospaceTf&&(t["--RS__monospaceTf"]=this.monospaceTf),this.noOverflow&&(t["--RS__disableOverflow"]=this.toFlag("noOverflow")),this.noVerticalPagination&&(t["--RS__disablePagination"]=this.toFlag("noVerticalPagination")),this.oldStyleTf&&(t["--RS__oldStyleTf"]=this.oldStyleTf),this.pageGutter!=null&&(t["--RS__pageGutter"]=this.toPx(this.pageGutter)),this.paraIndent!=null&&(t["--RS__paraIndent"]=this.toRem(this.paraIndent)),this.paraSpacing!=null&&(t["--RS__paraSpacing"]=this.toRem(this.paraSpacing)),this.primaryColor&&(t["--RS__primaryColor"]=this.primaryColor),this.sansSerifJa&&(t["--RS__sans-serif-ja"]=this.sansSerifJa),this.sansSerifJaV&&(t["--RS__sans-serif-ja-v"]=this.sansSerifJaV),this.sansTf&&(t["--RS__sansTf"]=this.sansTf),this.scrollPaddingBottom!=null&&(t["--RS__scrollPaddingBottom"]=this.toPx(this.scrollPaddingBottom)),this.scrollPaddingLeft!=null&&(t["--RS__scrollPaddingLeft"]=this.toPx(this.scrollPaddingLeft)),this.scrollPaddingRight!=null&&(t["--RS__scrollPaddingRight"]=this.toPx(this.scrollPaddingRight)),this.scrollPaddingTop!=null&&(t["--RS__scrollPaddingTop"]=this.toPx(this.scrollPaddingTop)),this.secondaryColor&&(t["--RS__secondaryColor"]=this.secondaryColor),this.selectionBackgroundColor&&(t["--RS__selectionBackgroundColor"]=this.selectionBackgroundColor),this.selectionTextColor&&(t["--RS__selectionTextColor"]=this.selectionTextColor),this.serifJa&&(t["--RS__serif-ja"]=this.serifJa),this.serifJaV&&(t["--RS__serif-ja-v"]=this.serifJaV),this.textColor&&(t["--RS__textColor"]=this.textColor),this.typeScale&&(t["--RS__typeScale"]=this.toUnitless(this.typeScale)),this.visitedColor&&(t["--RS__visitedColor"]=this.visitedColor),this.experiments&&this.experiments.forEach(e=>{t["--RS__"+e]=Ni[e].value}),t}};var so=class{constructor(t){this.rsProperties=t.rsProperties,this.userProperties=t.userProperties,this.lineLengths=t.lineLengths,this.container=t.container,this.containerParent=t.container.parentElement||document.documentElement,this.constraint=t.constraint,this.isCJKVertical=t.isCJKVertical??!1,this.cachedColCount=t.userProperties.colCount,this.effectiveContainerWidth=le(this.containerParent)}update(t){this.cachedColCount=t.columnCount,t.constraint!==this.constraint&&(this.constraint=t.constraint),t.pageGutter!==this.rsProperties.pageGutter&&(this.rsProperties.pageGutter=t.pageGutter),t.scrollPaddingBottom!==this.rsProperties.scrollPaddingBottom&&(this.rsProperties.scrollPaddingBottom=t.scrollPaddingBottom),t.scrollPaddingLeft!==this.rsProperties.scrollPaddingLeft&&(this.rsProperties.scrollPaddingLeft=t.scrollPaddingLeft),t.scrollPaddingRight!==this.rsProperties.scrollPaddingRight&&(this.rsProperties.scrollPaddingRight=t.scrollPaddingRight),t.scrollPaddingTop!==this.rsProperties.scrollPaddingTop&&(this.rsProperties.scrollPaddingTop=t.scrollPaddingTop),t.experiments!==this.rsProperties.experiments&&(this.rsProperties.experiments=t.experiments),this.lineLengths.update({fontFace:t.fontFamily,letterSpacing:t.letterSpacing,padding:t.scroll?(t.scrollPaddingLeft||0)+(t.scrollPaddingRight||0):(t.pageGutter||0)*2,wordSpacing:t.wordSpacing,optimalChars:t.optimalLineLength,minChars:t.minimalLineLength,maxChars:t.maximalLineLength});let e=this.updateLayout(t.fontSize,t.deprecatedFontSize||t.iOSPatch,t.scroll,t.columnCount);e?.effectiveContainerWidth&&(this.effectiveContainerWidth=e?.effectiveContainerWidth);let i={a11yNormalize:t.textNormalization,backgroundColor:t.backgroundColor,blendFilter:t.blendFilter,bodyHyphens:typeof t.hyphens!="boolean"?null:t.hyphens?"auto":"none",colCount:e?.colCount,darkenFilter:t.darkenFilter,deprecatedFontSize:t.deprecatedFontSize,fontFamily:t.fontFamily,fontOpticalSizing:typeof t.fontOpticalSizing!="boolean"?null:t.fontOpticalSizing?"auto":"none",fontSize:t.fontSize,fontSizeNormalize:t.fontSizeNormalize,fontWeight:t.fontWeight,fontWidth:t.fontWidth,invertFilter:t.invertFilter,invertGaijiFilter:t.invertGaijiFilter,iOSPatch:t.iOSPatch,iPadOSPatch:t.iPadOSPatch,letterSpacing:t.letterSpacing,ligatures:typeof t.ligatures!="boolean"?null:t.ligatures?"common-ligatures":"none",lineHeight:t.lineHeight,lineLength:e?.effectiveLineLength,linkColor:t.linkColor,noRuby:t.noRuby,paraIndent:t.paragraphIndent,paraSpacing:t.paragraphSpacing,selectionBackgroundColor:t.selectionBackgroundColor,selectionTextColor:t.selectionTextColor,textAlign:t.textAlign,textColor:t.textColor,view:typeof t.scroll!="boolean"?null:t.scroll?"scroll":"paged",visitedColor:t.visitedColor,wordSpacing:t.wordSpacing};this.userProperties=new Pe(i)}updateLayout(t,e,i,o){return this.isCJKVertical?this.computeCJKVerticalLength(t,e):i??this.userProperties.view==="scroll"?this.computeScrollLength(t,e):this.paginate(t,e,o)}getCompensatedMetrics(t,e){let i=t||this.userProperties.fontSize||1,o=i<1?1/i:e?i:1;return{zoomFactor:i,zoomCompensation:o,optimal:Math.round(this.lineLengths.optimalLineLength)*i,minimal:this.lineLengths.minimalLineLength!==null?Math.round(this.lineLengths.minimalLineLength*i):null,maximal:this.lineLengths.maximalLineLength!==null?Math.round(this.lineLengths.maximalLineLength*i):null}}paginate(t,e,i){let o=Math.round(le(this.containerParent)-this.constraint),r=this.getCompensatedMetrics(t,e),{zoomCompensation:s,optimal:a,minimal:h,maximal:l}=r,c=()=>o>=a&&l!==null?Math.min(Math.round(l*s),o):o,d=1,m=o;if(i===void 0)return{colCount:void 0,effectiveContainerWidth:m,effectiveLineLength:Math.round(m/d*s)};if(i===null)if(o>=a&&l!==null){d=Math.floor(o/a);let p=Math.round(d*(l*s));m=Math.min(p,o)}else m=c();else if(i>1){let p=Math.round(i*(h!==null?h:a));if(o>=p)if(d=i,l===null)m=o;else{let u=Math.round(d*(l*s));m=Math.min(u,o)}else if(h!==null&&o<Math.round(i*h))if(d=Math.floor(o/h),d<=1)d=1,m=c();else{let u=Math.round(d*(a*s));m=Math.min(u,o)}else{d=i;let u=Math.round(d*(a*s));m=Math.min(u,o)}}else d=1,m=c();return{colCount:d,effectiveContainerWidth:m,effectiveLineLength:Math.round(m/d/(t&&t>=1?t:1)*s)}}computeCJKVerticalLength(t,e){let i=Math.round(le(this.containerParent)-this.constraint),o=Math.round(Qs(this.containerParent)),r=this.getCompensatedMetrics(t,e),s=r.maximal!==null?Math.min(Math.round(r.maximal*r.zoomCompensation),o):o;return{colCount:void 0,effectiveContainerWidth:i,effectiveLineLength:s}}computeScrollLength(t,e){let i=Math.round(le(this.containerParent)-this.constraint),o=this.getCompensatedMetrics(t&&(t<1||e)?t:1,e),r=o.zoomCompensation,s=o.optimal,a=o.maximal,h,l=i,c=Math.round(s*r);if(a===null)c=i;else{let d=Math.min(Math.round(a*r),i);c=e?d:Math.round(d*r)}return{colCount:h,effectiveContainerWidth:l,effectiveLineLength:c}}setContainerWidth(){this.container.style.width=`${this.effectiveContainerWidth}px`}resizeHandler(){let t=this.updateLayout(this.userProperties.fontSize,this.userProperties.deprecatedFontSize||this.userProperties.iOSPatch,this.userProperties.view==="scroll",this.cachedColCount);this.userProperties.colCount=t.colCount,this.userProperties.lineLength=t.effectiveLineLength,this.effectiveContainerWidth=t.effectiveContainerWidth,this.container.style.width=`${this.effectiveContainerWidth}px`}};var Kh="modulepreload",qh=function(n){return"/"+n},ta={},lt=function(n,t,e){let i=Promise.resolve();if(t&&t.length>0){let r=function(h){return Promise.all(h.map(l=>Promise.resolve(l).then(c=>({status:"fulfilled",value:c}),c=>({status:"rejected",reason:c}))))};document.getElementsByTagName("link");let s=document.querySelector("meta[property=csp-nonce]"),a=s?.nonce||s?.getAttribute("nonce");i=r(t.map(h=>{if(h=qh(h),h in ta)return;ta[h]=!0;let l=h.endsWith(".css"),c=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${c}`))return;let d=document.createElement("link");if(d.rel=l?"stylesheet":Kh,l||(d.as="script"),d.crossOrigin="",d.href=h,a&&d.setAttribute("nonce",a),document.head.appendChild(d),l)return new Promise((m,p)=>{d.addEventListener("load",m),d.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(r){let s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=r,window.dispatchEvent(s),!s.defaultPrevented)throw r}return i.then(r=>{for(let s of r||[])s.status==="rejected"&&o(s.reason);return n().catch(o)})};var ea=`// Note: we aren't blocking some of the events right now to try and be as nonintrusive as possible.
// For a more comprehensive implementation, see https://github.com/hackademix/noscript/blob/3a83c0e4a506f175e38b0342dad50cdca3eae836/src/content/syncFetchPolicy.js#L142
// The snippet of code at the beginning of this source is an attempt at defence against JS using persistent storage
(function() {
    const noop = () => {}, emptyObj = {}, emptyPromise = () => Promise.resolve(void 0), fakeStorage = {
        getItem: noop, 
        setItem: noop, 
        removeItem: noop, 
        clear: noop, 
        key: noop, 
        length: 0
    };
    
    ["localStorage", "sessionStorage"].forEach((e) => Object.defineProperty(window, e, {
        get: () => fakeStorage,
        configurable: !0
    }));
    
    Object.defineProperty(document, "cookie", {
        get: () => "",
        set: noop,
        configurable: !0
    });
    
    Object.defineProperty(window, "indexedDB", {
        get: () => {},
        configurable: !0
    });
    
    Object.defineProperty(window, "caches", {
        get: () => emptyObj,
        configurable: !0
    });
    
    Object.defineProperty(navigator, "storage", {
        get: () => ({
            persist: emptyPromise,
            persisted: emptyPromise,
            estimate: () => Promise.resolve({quota: 0, usage: 0})
        }),
        configurable: !0
    });
    
    Object.defineProperty(navigator, "serviceWorker", {
        get: () => ({
            register: emptyPromise,
            getRegistration: emptyPromise,
            ready: emptyPromise()
        }),
        configurable: !0
    });

    window._readium_blockedEvents = [];
    window._readium_blockEvents = true;
    window._readium_eventBlocker = (e) => {
        if(!window._readium_blockEvents) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        _readium_blockedEvents.push([
            1, e, e.currentTarget || e.target
        ]);
    };
    window.addEventListener("DOMContentLoaded", window._readium_eventBlocker, true);
    window.addEventListener("load", window._readium_eventBlocker, true);
})();
`;async function xa(n,t){let e=n.effectiveLayout===v.fixed,i=t.filter(a=>a.mediaType.isHTML).map(a=>a.href),o=i.length>0?i:[/\.xhtml$/,/\.html$/],r=[{id:"css-selector-generator",as:"script",target:"head",blob:new Blob([Ui(Is)],{type:"text/javascript"})},{id:"execution-prevention",as:"script",target:"head",blob:new Blob([Ui(ea)],{type:"text/javascript"}),condition:a=>!!(a.querySelector("script")||a.querySelector("body[onload]:not(body[onload=''])"))}],s=[{id:"onload-proxy",as:"script",target:"head",blob:new Blob([Ui(Us)],{type:"text/javascript"}),condition:a=>!!(a.querySelector("script")||a.querySelector("body[onload]:not(body[onload=''])"))}];if(!e){let a=Dt(n),h,l,c;switch(a){case"rtl":{let[d,m,p]=await Promise.all([lt(()=>Promise.resolve().then(()=>(oa(),ia)),[]),lt(()=>Promise.resolve().then(()=>(ra(),na)),[]),lt(()=>Promise.resolve().then(()=>(aa(),sa)),[])]);h=d.default,l=m.default,c=p.default;break}case"cjk-horizontal":{let[d,m,p]=await Promise.all([lt(()=>Promise.resolve().then(()=>(ha(),la)),[]),lt(()=>Promise.resolve().then(()=>(da(),ca)),[]),lt(()=>Promise.resolve().then(()=>(ua(),ma)),[])]);h=d.default,l=m.default,c=p.default;break}case"cjk-vertical":case"mongolian-vertical":{let[d,m,p]=await Promise.all([lt(()=>Promise.resolve().then(()=>(ga(),pa)),[]),lt(()=>Promise.resolve().then(()=>(Sa(),fa)),[]),lt(()=>Promise.resolve().then(()=>(_a(),ya)),[])]);h=d.default,l=m.default,c=p.default;break}default:{let[d,m,p]=await Promise.all([lt(()=>Promise.resolve().then(()=>(va(),ba)),[]),lt(()=>Promise.resolve().then(()=>(Ra(),wa)),[]),lt(()=>Promise.resolve().then(()=>(Ea(),Ca)),[])]);h=d.default,l=m.default,c=p.default;break}}if(r.unshift({id:"readium-css-before",as:"link",target:"head",blob:new Blob([Ye(h)],{type:"text/css"}),rel:"stylesheet"}),s.unshift({id:"readium-css-default",as:"link",target:"head",blob:new Blob([Ye(l)],{type:"text/css"}),rel:"stylesheet",condition:d=>!(d.querySelector("link[rel='stylesheet']")||d.querySelector("style")||d.querySelector("[style]:not([style=''])"))},{id:"readium-css-after",as:"link",target:"head",blob:new Blob([Ye(c)],{type:"text/css"}),rel:"stylesheet"}),(a==="cjk-horizontal"||a==="cjk-vertical")&&(n.description==="ebpaj-guide-1.0"||n.otherMetadata?.["ebpaj:guide-version"]!==void 0)){let{default:d}=await lt(async()=>{let{default:m}=await Promise.resolve().then(()=>(Fa(),Pa));return{default:m}},[]);s.push({id:"readium-css-ebpaj",as:"link",target:"head",blob:new Blob([Ye(d)],{type:"text/css"}),rel:"stylesheet"})}}return[{resources:o,prepend:r,append:s}]}var qe=class{constructor(t,e){this.backgroundColor=t.backgroundColor||e.backgroundColor||null,this.blendFilter=typeof t.blendFilter=="boolean"?t.blendFilter:e.blendFilter??null,this.columnCount=t.columnCount!==void 0?t.columnCount:e.columnCount!==void 0?e.columnCount:null,this.constraint=t.constraint||e.constraint,this.darkenFilter=typeof t.darkenFilter=="boolean"?t.darkenFilter:e.darkenFilter??null,this.deprecatedFontSize=typeof t.deprecatedFontSize=="boolean"?t.deprecatedFontSize:e.deprecatedFontSize??null,this.fontFamily=t.fontFamily||e.fontFamily||null,this.fontSize=t.fontSize!==void 0?t.fontSize:e.fontSize!==void 0?e.fontSize:null,this.fontSizeNormalize=typeof t.fontSizeNormalize=="boolean"?t.fontSizeNormalize:e.fontSizeNormalize??null,this.fontOpticalSizing=typeof t.fontOpticalSizing=="boolean"?t.fontOpticalSizing:e.fontOpticalSizing??null,this.fontWeight=t.fontWeight!==void 0?t.fontWeight:e.fontWeight!==void 0?e.fontWeight:null,this.fontWidth=t.fontWidth!==void 0?t.fontWidth:e.fontWidth!==void 0?e.fontWidth:null,this.hyphens=typeof t.hyphens=="boolean"?t.hyphens:e.hyphens??null,this.invertFilter=typeof t.invertFilter=="boolean"?t.invertFilter:e.invertFilter??null,this.invertGaijiFilter=typeof t.invertGaijiFilter=="boolean"?t.invertGaijiFilter:e.invertGaijiFilter??null,this.iOSPatch=this.deprecatedFontSize||t.iOSPatch===!1?!1:t.iOSPatch===!0?(mt.OS.iOS||mt.OS.iPadOS)&&mt.iOSRequest==="mobile":e.iOSPatch,this.iPadOSPatch=this.deprecatedFontSize||t.iPadOSPatch===!1?!1:t.iPadOSPatch===!0?mt.OS.iPadOS&&mt.iOSRequest==="desktop":e.iPadOSPatch,this.letterSpacing=t.letterSpacing!==void 0?t.letterSpacing:e.letterSpacing!==void 0?e.letterSpacing:null,this.ligatures=typeof t.ligatures=="boolean"?t.ligatures:e.ligatures??null,this.lineHeight=t.lineHeight!==void 0?t.lineHeight:e.lineHeight!==void 0?e.lineHeight:null,this.linkColor=t.linkColor||e.linkColor||null,this.maximalLineLength=t.maximalLineLength===null?null:t.maximalLineLength||e.maximalLineLength||null,this.minimalLineLength=t.minimalLineLength===null?null:t.minimalLineLength||e.minimalLineLength||null,this.noRuby=typeof t.noRuby=="boolean"?t.noRuby:e.noRuby??null,this.optimalLineLength=t.optimalLineLength||e.optimalLineLength,this.pageGutter=t.pageGutter!==void 0?t.pageGutter:e.pageGutter!==void 0?e.pageGutter:null,this.paragraphIndent=t.paragraphIndent!==void 0?t.paragraphIndent:e.paragraphIndent!==void 0?e.paragraphIndent:null,this.paragraphSpacing=t.paragraphSpacing!==void 0?t.paragraphSpacing:e.paragraphSpacing!==void 0?e.paragraphSpacing:null,this.scroll=typeof t.scroll=="boolean"?t.scroll:e.scroll??null,this.scrollPaddingTop=t.scrollPaddingTop!==void 0?t.scrollPaddingTop:e.scrollPaddingTop!==void 0?e.scrollPaddingTop:null,this.scrollPaddingBottom=t.scrollPaddingBottom!==void 0?t.scrollPaddingBottom:e.scrollPaddingBottom!==void 0?e.scrollPaddingBottom:null,this.scrollPaddingLeft=t.scrollPaddingLeft!==void 0?t.scrollPaddingLeft:e.scrollPaddingLeft!==void 0?e.scrollPaddingLeft:null,this.scrollPaddingRight=t.scrollPaddingRight!==void 0?t.scrollPaddingRight:e.scrollPaddingRight!==void 0?e.scrollPaddingRight:null,this.selectionBackgroundColor=t.selectionBackgroundColor||e.selectionBackgroundColor||null,this.selectionTextColor=t.selectionTextColor||e.selectionTextColor||null,this.textAlign=t.textAlign||e.textAlign||null,this.textColor=t.textColor||e.textColor||null,this.textNormalization=typeof t.textNormalization=="boolean"?t.textNormalization:e.textNormalization??null,this.visitedColor=t.visitedColor||e.visitedColor||null,this.wordSpacing=t.wordSpacing!==void 0?t.wordSpacing:e.wordSpacing!==void 0?e.wordSpacing:null,this.experiments=e.experiments||null}};var cc="'Iowan Old Style', Sitka, 'Sitka Text', Palatino, 'Book Antiqua', 'URW Palladio L', P052, serif",ka={oldStyleTf:cc};var dc=16,Ta=ka.oldStyleTf,ao=class n{constructor(t){this._optimalLineLength=null,this._canvas=document.createElement("canvas"),this._optimalChars=t.optimalChars,this._minChars=t.minChars,this._maxChars=t.maxChars,this._baseFontSize=t.baseFontSize||dc,this._fontFace=t.fontFace||Ta,this._sample=t.sample||null,this._padding=t.padding??0,this._letterSpacing=t.letterSpacing?Math.round(t.letterSpacing*this._baseFontSize):0,this._wordSpacing=t.wordSpacing?Math.round(t.wordSpacing*this._baseFontSize):0,this._isCJK=t.isCJK||!1,this._getRelative=t.getRelative||!1,this._minDivider=this._minChars&&this._minChars<this._optimalChars?this._optimalChars/this._minChars:this._minChars===null?null:1,this._maxMultiplier=this._maxChars&&this._maxChars>this._optimalChars?this._maxChars/this._optimalChars:this._maxChars===null?null:1,this._approximatedWordSpaces=n.approximateWordSpaces(this._optimalChars,this._sample)}updateMultipliers(){this._minDivider=this._minChars&&this._minChars<this._optimalChars?this._optimalChars/this._minChars:this._minChars===null?null:1,this._maxMultiplier=this._maxChars&&this._maxChars>this._optimalChars?this._maxChars/this._optimalChars:this._maxChars===null?null:1}update(t){t.optimalChars&&(this._optimalChars=t.optimalChars),t.minChars!==void 0&&(this._minChars=t.minChars),t.maxChars!==void 0&&(this._maxChars=t.maxChars),t.baseFontSize&&(this._baseFontSize=t.baseFontSize),t.fontFace!==void 0&&(this._fontFace=t.fontFace||Ta),t.letterSpacing&&(this._letterSpacing=t.letterSpacing),t.wordSpacing&&(this._wordSpacing=t.wordSpacing),t.isCJK!=null&&(this._isCJK=t.isCJK),t.padding!==void 0&&(this._padding=t.padding??0),t.getRelative&&(this._getRelative=t.getRelative),t.sample&&(this._sample=t.sample,this._approximatedWordSpaces=n.approximateWordSpaces(this._optimalChars,this._sample)),this.updateMultipliers(),this._optimalLineLength=this.getOptimalLineLength()}get baseFontSize(){return this._baseFontSize}get minimalLineLength(){return this._optimalLineLength||(this._optimalLineLength=this.getOptimalLineLength()),this._minDivider!==null?Math.round(this._optimalLineLength/this._minDivider+this._padding)/(this._getRelative?this._baseFontSize:1):null}get maximalLineLength(){return this._optimalLineLength||(this._optimalLineLength=this.getOptimalLineLength()),this._maxMultiplier!==null?Math.round(this._optimalLineLength*this._maxMultiplier+this._padding)/(this._getRelative?this._baseFontSize:1):null}get optimalLineLength(){return this._optimalLineLength||(this._optimalLineLength=this.getOptimalLineLength()),Math.round(this._optimalLineLength+this._padding)/(this._getRelative?this._baseFontSize:1)}get all(){return this._optimalLineLength||(this._optimalLineLength=this.getOptimalLineLength()),{min:this.minimalLineLength,max:this.maximalLineLength,optimal:this.optimalLineLength,baseFontSize:this._baseFontSize}}static approximateWordSpaces(t,e){let i=0;if(e&&e.length>=t){let o=e.match(/([\s]+)/gi);i=(o?o.length:0)*(t/e.length)}return i}getLineLengthFallback(){let t=this._letterSpacing*(this._optimalChars-1),e=this._wordSpacing*this._approximatedWordSpaces;return this._optimalChars*(this._baseFontSize*.5)+t+e}getOptimalLineLength(){if(this._fontFace){if(typeof this._fontFace=="string")return this.measureText(this._fontFace);{let t=new FontFace(this._fontFace.name,`url(${this._fontFace.url})`);t.load().then(()=>(document.fonts.add(t),this.measureText(t.family)),e=>{})}}return this.getLineLengthFallback()}measureText(t){let e=this._canvas.getContext("2d");if(e&&t){let i=this._isCJK?"\u6C34".repeat(this._optimalChars):"0".repeat(this._optimalChars);if(e.font=`${this._baseFontSize}px ${t}`,this._sample&&this._sample.length>=this._optimalChars&&(i=this._sample.slice(0,this._optimalChars)),Object.hasOwn(e,"letterSpacing")&&Object.hasOwn(e,"wordSpacing"))return e.letterSpacing=this._letterSpacing.toString()+"px",e.wordSpacing=this._wordSpacing.toString()+"px",e.measureText(i).width;{let o=this._letterSpacing*(this._optimalChars-1),r=this._wordSpacing*n.approximateWordSpaces(this._optimalChars,this._sample);return e.measureText(i).width+o+r}}else return this.getLineLengthFallback()}};var mc=1e3,uc="https://navigator.invalid/",pc=n=>({frameLoaded:n.frameLoaded||(()=>{}),positionChanged:n.positionChanged||(()=>{}),viewportChanged:n.viewportChanged||(()=>{}),timelineItemChanged:n.timelineItemChanged||(()=>{}),tap:n.tap||(()=>!1),click:n.click||(()=>!1),zoom:n.zoom||(()=>{}),miscPointer:n.miscPointer||(()=>{}),scroll:n.scroll||(()=>{}),customEvent:n.customEvent||(()=>{}),handleLocator:n.handleLocator||(()=>!1),textSelected:n.textSelected||(()=>{}),contentProtection:n.contentProtection||(()=>{}),contextMenu:n.contextMenu||(()=>{}),peripheral:n.peripheral||(()=>{})});function gc(n,t){return n.length===t.length&&n.every((e,i)=>e===t[i])}var Je=class n extends Oi{constructor(t,e,i,o=[],r=void 0,s={preferences:{},defaults:{}}){super(),this._destroyed=!1,this._visibleFragmentIds=[],this._notifiedVisibleFragmentIds=[],this._timelineAugmented=!1,this._preferencesEditor=null,this._injector=null,this._isNavigating=!1,this._navigatorProtector=null,this._keyboardPeripheralsManager=null,this._suspiciousActivityListener=null,this._keyboardPeripheralListener=null,this._decorations=new Map,this._decorationObservers=new Map,this._decorationHoveredDecorations=new Map,this._decorationActivationState=new Map,this._decorationHoverState=new Map,this._decorationActivationConsumed=!1,this._navigationLocked=!1,this._pointedPieceRequests=new Map,this._pointedPieceRequestId=0,this.reflowViewport={readingOrder:[],progressions:new Map,positions:null},this.pub=e,this.container=t,this.listeners=pc(i),this.currentLocation=r,o.length&&(this.positions=o),this._preferences=new se(s.preferences),this._defaults=new no(s.defaults),this._settings=new qe(this._preferences,this._defaults);let a=Dt(e.metadata),h=a==="cjk-horizontal",l=a==="cjk-vertical",c=l||a==="mongolian-vertical",d=h||l;this._css=new so({rsProperties:new ro({noVerticalPagination:c||void 0}),userProperties:new Pe({}),lineLengths:new ao({optimalChars:this._settings.optimalLineLength,minChars:this._settings.minimalLineLength,maxChars:this._settings.maximalLineLength,padding:this._settings.scroll?(this._settings.scrollPaddingLeft||0)+(this._settings.scrollPaddingRight||0):(this._settings.pageGutter||0)*2,fontFace:this._settings.fontFamily,letterSpacing:this._settings.letterSpacing,wordSpacing:this._settings.wordSpacing,isCJK:d}),container:t,constraint:this._settings.constraint,isCJKVertical:c}),this._layout=n.determineLayout(e,!!this._settings.scroll),this.currentProgression=e.metadata.effectiveReadingProgression,this._injectablesConfig=s.injectables||{rules:[],allowedDomains:[]},this._readiumRulesPromise=xa(e.metadata,e.readingOrder.items),this._contentProtection=s.contentProtection||{},this._decoratorConfig=s.decoratorConfig||{},this._decorationResizeSelectors=new Set(this._decoratorConfig.resizeWatchSelectors??[]),this._upgradeInsecureRequests=s.upgradeInsecureRequests??"always",this._keyboardPeripherals=this.mergeKeyboardPeripherals(this._contentProtection,s.keyboardPeripherals||[]),(this._contentProtection.disableContextMenu||this._contentProtection.checkAutomation||this._contentProtection.checkIFrameEmbedding||this._contentProtection.monitorDevTools||this._contentProtection.protectPrinting?.disable)&&(this._navigatorProtector=new Vi(this._contentProtection),this._suspiciousActivityListener=m=>{let{type:p,...u}=m.detail;p==="context_menu"?this.listeners.contextMenu(u):this.listeners.contentProtection(p,u)},window.addEventListener($i,this._suspiciousActivityListener)),this._keyboardPeripherals.length>0&&(this._keyboardPeripheralsManager=new Xi({keyboardPeripherals:this._keyboardPeripherals}),this._keyboardPeripheralListener=m=>{let p=m.detail;this.listeners.peripheral(p)},window.addEventListener(Yi,this._keyboardPeripheralListener)),this.resizeObserver=new ResizeObserver(()=>this.ownerWindow.requestAnimationFrame(async()=>await this.resizeHandler())),this.resizeObserver.observe(this.container.parentElement||document.documentElement)}static determineLayout(t,e){let i=t.metadata.effectiveLayout;if(i===v.fixed)return v.fixed;if(t.metadata.otherMetadata&&"http://openmangaformat.org/schema/1.0#version"in t.metadata.otherMetadata)return v.fixed;if(t.metadata?.conformsTo?.includes(rt.DIVINA))return v.fixed;if(i===v.scrolled)return v.scrolled;let o=Dt(t.metadata);return o==="cjk-vertical"||o==="mongolian-vertical"?v.scrolled:i===v.reflowable&&e?v.scrolled:v.reflowable}async load(){if(this.positions?.length||(this.positions=await this.pub.positionsFromManifest()),!this._injector){let t=await this._readiumRulesPromise;this._injector=new Ii({rules:[...t,...this._injectablesConfig.rules],allowedDomains:this._injectablesConfig.allowedDomains})}if(!this._destroyed){if(this._layout===v.fixed)this.framePool=new oo(this.container,this.positions,this.pub,this._layout,this._injector,this._contentProtection,this._keyboardPeripherals,[...this._decorationResizeSelectors],this._upgradeInsecureRequests),this.framePool.listener=(t,e)=>{this.eventListener(t,e)};else{if(await this.updateCSS(!1),this._destroyed)return;let t=this.compileCSSProperties(this._css);this.framePool=new Ki(this.container,this.positions,t,this._injector,this._contentProtection,this._keyboardPeripherals,e=>this.pub.timeline.segmentsForHref(e).flatMap(i=>i.references).map(i=>{let o=i.indexOf("#");return o>=0?Et(i.slice(o+1)):""}).filter(Boolean),[...this._decorationResizeSelectors],this._upgradeInsecureRequests)}if(this.currentLocation===void 0?this.currentLocation=this.positions[0]:this.currentLocation=this.completeLocator(this.currentLocation),await this.resizeHandler(),!this._destroyed)return new Promise(t=>{if(this._destroyed)return t(!1);this.go(this.currentLocation,!1,t)})}}get settings(){if(this._layout===v.fixed)return Object.freeze({...this._settings});{let t=this._css.userProperties.colCount||this._css.rsProperties.colCount||this._settings.columnCount;return Object.freeze({...this._settings,columnCount:t})}}get preferencesEditor(){return this._preferencesEditor===null&&(this._preferencesEditor=new Ke(this._preferences,this.settings,this.pub.metadata)),this._preferencesEditor}async submitPreferences(t){this._preferences=this._preferences.merging(t),await this.applyPreferences()}async applyPreferences(){let t=this._settings;this._settings=new qe(this._preferences,this._defaults),this._preferencesEditor!==null&&(this._preferencesEditor=new Ke(this._preferences,this.settings,this.pub.metadata)),this._layout===v.fixed?this.handleFXLPrefs(t,this._settings):await this.updateCSS(!0)}handleFXLPrefs(t,e){t.columnCount!==e.columnCount&&(this.framePool.setPerPage(e.columnCount),this.ownerWindow.requestAnimationFrame(()=>this.notifyViewportChange(this.listeners.viewportChanged)))}async updateCSS(t){this._css.update(this._settings),t&&await this.commitCSS(this._css)}compileCSSProperties(t){let e={};for(let[i,o]of Object.entries(t.rsProperties.toCSSProperties()))e[i]=o;for(let[i,o]of Object.entries(t.userProperties.toCSSProperties()))e[i]=o;return e}async commitCSS(t){if(!this.framePool)return;let e=this.compileCSSProperties(t);this.framePool.setCSSProperties(e),this._css.userProperties.view==="paged"&&this._layout===v.scrolled?await this.setLayout(v.reflowable):this._css.userProperties.view==="scroll"&&this._layout===v.reflowable&&await this.setLayout(v.scrolled),this._css.setContainerWidth()}async resizeHandler(){let t=this.container.parentElement||document.documentElement;if(this._layout===v.fixed){let e=le(t)-this._settings.constraint;if(ft()?this.container.attributeStyleMap.set("width",CSS.px(e)):this.container.style.width=`${e}px`,!this.framePool)return;this.framePool.resizeHandler(),this.notifyViewportChange(this.listeners.viewportChanged)}else{let e=this._css.userProperties.colCount,i=this._css.userProperties.lineLength;this._css.resizeHandler(),(this._css.userProperties.view!=="scroll"&&e!==this._css.userProperties.colCount||i!==this._css.userProperties.lineLength)&&await this.commitCSS(this._css)}}get layout(){return this._layout}get ownerWindow(){return this.container.ownerDocument.defaultView||window}get _cframes(){return(this.framePool?.currentFrames??[]).filter(t=>!(t instanceof wt&&t.isDestroyed))}get pool(){return this.framePool}eventListener(t,e,i){switch(t){case"_pong":if(this.listeners.frameLoaded(this._cframes[0].iframe.contentWindow),this.listeners.positionChanged(this.currentLocation),this._notifyTimelineChange(this.currentLocation),i){let l=this._cframes.filter(d=>!!d).indexOf(i),c=l>=0?this.viewport.readingOrder[l]:void 0;c&&this._reapplyDecorationsToFrame(i,c)}else this._reapplyDecorationsToCurrentFrames();this._watchTextLayoutInCurrentFrame(!0),this._sendNavigationLock();break;case"text_layout":i&&i===this._textLayoutFrame&&this.currentLocation.href.split("#")[0]===this._textLayoutWatch?.href&&this._textLayoutWatch.cb(e);break;case"pointed_piece":{let{id:l,index:c}=e;this._pointedPieceRequests.get(l)?.(c);break}case"first_visible_locator":let o=I.deserialize(e);if(!o)break;this.currentLocation=new I({href:this.currentLocation.href,type:this.currentLocation.type,title:this.currentLocation.title,locations:o?.locations,text:o?.text}),this.listeners.positionChanged(this.currentLocation),this._notifyTimelineChange(this.currentLocation);break;case"text_selected":{let l=e;if(i){let c=this._cframes.filter(m=>!!m).indexOf(i),d=c>=0?this.viewport.readingOrder[c]:void 0;if(d){let m=this.pub.readingOrder.findWithHref(d);l.locator=new I({href:d,type:m.type||"application/xhtml+xml",text:new ut({highlight:l.text})})}}this.listeners.textSelected(l);break}case"decoration_activated":{this._handleDecorationActivated(e)&&(this._decorationActivationConsumed=!0);break}case"decoration_pointer_enter":this._handleDecorationPointerEnter(e);break;case"decoration_pointer_leave":this._handleDecorationPointerLeave(e);break;case"click":case"tap":if(this._decorationActivationConsumed){this._decorationActivationConsumed=!1;break}let r=e;if(r.interactiveElement){let l=new DOMParser().parseFromString(r.interactiveElement,"text/html").body.children[0];if(l.nodeType===l.ELEMENT_NODE&&l.nodeName==="A"&&l.hasAttribute("href")){let c=l.attributes.getNamedItem("href")?.value;if(c.startsWith("#"))this._navigationLocked||this.go(this.currentLocation.copyWithLocations({fragments:[new URL(c,uc).hash.slice(1)]}),!1,()=>{});else if(c.startsWith("http://")||c.startsWith("https://")||c.startsWith("mailto:")||c.startsWith("tel:"))this.listeners.handleLocator(new it({href:c}).locator);else if(!this._navigationLocked)try{this.goLink(new it({href:fn.join(fn.dirname(this.currentLocation.href),c)}),!1,()=>{})}catch(d){console.warn(`Couldn't go to link for ${c}: ${d}`),this.listeners.handleLocator(new it({href:c}).locator)}}else console.log("Clicked on",l)}else{if(this._layout===v.fixed&&this.framePool.doNotDisturb&&(r.doNotDisturb=!0),r.x+=this._spreadOffsetX(r.targetFrameSrc),t==="click"?this.listeners.click(r):this.listeners.tap(r))break;let l=(this._cframes.length===2?this._cframes[0].window.innerWidth+this._cframes[1].window.innerWidth:this._cframes[0].window.innerWidth)*window.devicePixelRatio/4;if(r.x>=l&&r.x<=l*3&&this.listeners.miscPointer(1),this._navigationLocked)break;r.x<l?this.goLeft(!1,()=>{}):r.x>l*3&&this.goRight(!1,()=>{})}break;case"tap_more":this.listeners.miscPointer(e);break;case"no_more":this._navigationLocked||this.changeResource(1);break;case"no_less":this._navigationLocked||this.changeResource(-1);break;case"swipe":break;case"scroll":this.listeners.scroll(e);break;case"zoom":this.listeners.zoom(e);break;case"progress":{let l=i instanceof wt?this.framePool._frameFor(this.currentLocation.href.split("#")[0]):void 0;if(i instanceof wt&&i!==l)break;this.syncLocation(e);break}case"content_protection":let s=e;this.listeners.contentProtection(s.type,s);break;case"context_menu":this.listeners.contextMenu(e);break;case"keyboard_peripherals":let a=e,h={...a,interactiveElement:void 0};a.interactiveElement&&(h.interactiveElement=new DOMParser().parseFromString(a.interactiveElement,"text/html").body.children[0]),this.listeners.peripheral(h);break;case"log":console.log(this._cframes[0]?.source?.split("/")[3],...e);break;default:this.listeners.customEvent(t,e);break}}determineModules(){let t=Array.from(Ce.keys());if(this._layout===v.fixed)return t.filter(o=>sn.includes(o));t=t.filter(o=>an.includes(o));let e=Dt(this.pub.metadata);if(e==="cjk-vertical"||e==="mongolian-vertical")return t.filter(o=>o!=="column_snapper"&&o!=="scroll_snapper");let i=t;return this._layout===v.scrolled?t=i.filter(o=>o!=="column_snapper"&&o!=="cjk_vertical_snapper"):t=i.filter(o=>o!=="scroll_snapper"&&o!=="cjk_vertical_snapper"),t}attachListener(){let t=this._cframes.filter(e=>!!e);if(t.length===0)throw Error("no cframe to attach listener to");t.forEach(e=>{e.msg&&(e.msg.listener=(i,o)=>{this.eventListener(i,o,e)})}),this._reapplyDecorationsToCurrentFrames(),this._watchTextLayoutInCurrentFrame(),this._sendNavigationLock()}async apply(){if(await this.framePool.update(this.pub,this.currentLocator,this.determineModules()),this.attachListener(),this.pub.readingOrder.findIndexWithHref(this.currentLocation.href)<0)throw Error("Link for "+this.currentLocation.href+" not found!");this.notifyViewportChange(this.listeners.viewportChanged)}supportsDecorationStyle(t){return un(t,this._decoratorConfig.decorationTemplates)}registerDecorationObserver(t,e){this._decorationObservers.has(t)||this._decorationObservers.set(t,new Set),this._decorationObservers.get(t).add(e),e.onDecorationActivated&&(this._decorationActivationState.set(t,!0),this._sendDecorationActivationToFrames(t,!0)),(e.onDecorationPointerEnter||e.onDecorationPointerLeave)&&(this._decorationHoverState.set(t,!0),this._sendDecorationHoverToFrames(t,!0))}unregisterDecorationObserver(t){this._decorationObservers.forEach((e,i)=>{if(!e.has(t))return;e.delete(t);let o=[...e].some(s=>s.onDecorationActivated);this._decorationActivationState.has(i)&&!o&&(this._decorationActivationState.delete(i),this._sendDecorationActivationToFrames(i,!1));let r=[...e].some(s=>s.onDecorationPointerEnter||s.onDecorationPointerLeave);this._decorationHoverState.has(i)&&!r&&(this._decorationHoverState.delete(i),this._sendDecorationHoverToFrames(i,!1))})}_sendDecorationActivationToFrames(t,e){this._cframes.filter(i=>!!i).forEach(i=>{i.msg&&i.msg.send("decoration_activatable",{group:t,activatable:e})})}_sendDecorationHoverToFrames(t,e){this._cframes.filter(i=>!!i).forEach(i=>{i.msg&&i.msg.send("decoration_hoverable",{group:t,hoverable:e})})}addDecorationResizeTarget(t){this._decorationResizeSelectors.add(t),this.framePool?.addResizeTarget(t)}removeDecorationResizeTarget(t){this._decorationResizeSelectors.delete(t),this.framePool?.removeResizeTarget(t)}applyDecorations(t,e){let i=this._decorations.get(e)??[],o=new Map(i.map(d=>[d.id,d])),r=new Map(t.map(d=>[d.id,d])),s=[],a=[],h=[];for(let[d,m]of o)r.has(d)?pn(m,r.get(d))||h.push(r.get(d)):s.push(d);for(let[d,m]of r)o.has(d)||a.push(m);this._decorations.set(e,t),this._sendDecorationOps(e,s,a,h,i);let l=this._decorationActivationState.get(e);l!==void 0&&this._sendDecorationActivationToFrames(e,l);let c=this._decorationHoverState.get(e);c!==void 0&&this._sendDecorationHoverToFrames(e,c)}_sendDecorationOps(t,e,i,o,r){let s=this._cframes.filter(l=>!!l),a=new Map(r.map(l=>[l.id,l])),h=this.viewport.readingOrder;s.forEach((l,c)=>{if(!l.msg)return;let d=h[c];if(d){for(let m of e){let p=a.get(m);!p||p.locator.href!==d||l.msg.send("decorate",{group:t,action:"remove",decoration:{id:m}})}for(let m of i)m.locator.href===d&&l.msg.send("decorate",{group:t,action:"add",decoration:$e(m,this._decoratorConfig.decorationTemplates)});for(let m of o)a.get(m.id)?.locator.href===d&&m.locator.href!==d&&l.msg.send("decorate",{group:t,action:"remove",decoration:{id:m.id}}),m.locator.href===d&&l.msg.send("decorate",{group:t,action:"update",decoration:$e(m,this._decoratorConfig.decorationTemplates)})}})}_reapplyDecorationsToFrame(t,e){if(t.msg){for(let[i,o]of this._decorations){let r=o.filter(s=>s.locator.href===e);t.msg.send("decorate",{group:i,action:"clear"});for(let s of r)t.msg.send("decorate",{group:i,action:"add",decoration:$e(s,this._decoratorConfig.decorationTemplates)})}for(let[i,o]of this._decorationActivationState)t.msg.send("decoration_activatable",{group:i,activatable:o});for(let[i,o]of this._decorationHoverState)t.msg.send("decoration_hoverable",{group:i,hoverable:o})}}_reapplyDecorationsToCurrentFrames(){let t=this._cframes.filter(i=>!!i),e=this.viewport.readingOrder;t.forEach((i,o)=>{let r=e[o];r&&this._reapplyDecorationsToFrame(i,r)})}watchTextLayout(t,e){let i={href:t[0]?.href.split("#")[0]??"",pieces:t.map(o=>[o.text?.serialize(),yt(o.locations)]),cb:e};return this._textLayoutWatch=i,this._watchTextLayoutInCurrentFrame(!0),()=>{this._textLayoutWatch===i&&(this._textLayoutWatch=void 0,this._watchTextLayoutInCurrentFrame())}}lockNavigation(t){this._navigationLocked=t,this._sendNavigationLock()}_sendNavigationLock(){this._cframes.forEach(t=>{t instanceof wt&&t.msg?.send("lock_navigation",this._navigationLocked)})}_spreadOffsetX(t){if(this._layout!==v.fixed||this.currentProgression!==x.rtl&&this.currentProgression!==x.ltr)return 0;let e=this.framePool.currentFrames;if(e.length<2)return 0;let i=this.currentProgression===x.rtl;return t!==e[i?0:1]?.source?0:(e[i?1:0]?.iframe.contentWindow?.innerWidth??0)*window.devicePixelRatio}async findPointedPiece(t,e,i,o){let r=this._cframes.filter(m=>!!m),s=r.findIndex(m=>m.source===t.targetFrameSrc),a=s>=0?this.viewport.readingOrder[s]:void 0;if(!a||!t.cssSelector)return;let h=e.filter(m=>m.href.split("#")[0]===a);if(h.length===0)return;let l=`${++this._pointedPieceRequestId}`,c,d=await new Promise(m=>{this._pointedPieceRequests.set(l,m),c=setTimeout(()=>m(-1),mc);let p={id:l,cssSelector:t.cssSelector,x:t.x-this._spreadOffsetX(t.targetFrameSrc),y:t.y,pieces:h.map(u=>[u.text?.serialize(),yt(u.locations)]),rules:i,current:o?.href.split("#")[0]===a?[o.text?.serialize(),yt(o.locations)]:void 0};r[s].msg?.send("pointed_piece",p,()=>m(-1))||m(-1)});return clearTimeout(c),this._pointedPieceRequests.delete(l),h[d]}_watchTextLayoutInCurrentFrame(t=!1){let e=this._cframes[0],i=this._textLayoutWatch,o=i&&e instanceof wt&&this.currentLocation?.href.split("#")[0]===i.href?e:void 0;if(o===this._textLayoutFrame&&!t)return;let r=this._textLayoutFrame;r&&r!==o&&!r.isDestroyed&&r.msg?.send("watch_text_layout",[]),this._textLayoutFrame=o,o&&i&&o.msg?.send("watch_text_layout",i.pieces)}_handleDecorationActivated(t){let e=this._decorationObservers.get(t.group);if(!e||e.size===0)return!1;let i=(this._decorations.get(t.group)??[]).find(s=>s.id===t.decorationId);if(!i)return!1;let o={decoration:i,group:t.group,rect:t.rect,point:t.point},r=!1;for(let s of e)s.onDecorationActivated?.(o)&&(r=!0);return r}_handleDecorationPointerEnter(t){let e=this._decorationObservers.get(t.group);if(!e||e.size===0)return;let i=(this._decorations.get(t.group)??[]).find(r=>r.id===t.decorationId);if(!i)return;this._decorationHoveredDecorations.set(t.group,i);let o={decoration:i,group:t.group,rect:t.rect,point:t.point};for(let r of e)r.onDecorationPointerEnter?.(o)}_handleDecorationPointerLeave(t){let e=this._decorationObservers.get(t.group);if(!e||e.size===0)return;let i=(this._decorations.get(t.group)??[]).find(r=>r.id===t.decorationId)??this._decorationHoveredDecorations.get(t.group);if(this._decorationHoveredDecorations.delete(t.group),!i)return;let o={decoration:i,group:t.group,rect:t.rect,point:t.point};for(let r of e)r.onDecorationPointerLeave?.(o)}async destroy(){this._destroyed=!0,this._suspiciousActivityListener&&window.removeEventListener($i,this._suspiciousActivityListener),this._keyboardPeripheralListener&&window.removeEventListener(Yi,this._keyboardPeripheralListener),this._navigatorProtector?.destroy(),this._keyboardPeripheralsManager?.destroy(),await this.framePool?.destroy(),this._decorations.clear(),this._decorationObservers.clear(),this._decorationHoveredDecorations.clear(),this._decorationActivationState.clear(),this._decorationHoverState.clear(),this._decorationResizeSelectors.clear()}async changeResource(t){if(t===0)return!1;if(this._layout===v.fixed){let o=this.framePool,r=o.viewport.positions[0];if(t===1){if(!o.next(o.perPage))return!1}else if(t===-1){if(!o.prev(o.perPage))return!1}else throw Error("Invalid relative value for FXL");let s=o.viewport.positions[0];if(r>s){for(let a=this.positions.length-1;a>=0;a--)if(this.positions[a].href===this.pub.readingOrder.items[s-1].href){this.currentLocation=this.positions[a].copyWithLocations({progression:.999999999999});break}}else if(r<s){for(let a=0;a<this.positions.length;a++)if(this.positions[a].href===this.pub.readingOrder.items[s-1].href){this.currentLocation=this.positions[a];break}}return await this.apply(),this.listeners.positionChanged(this.currentLocation),this._notifyTimelineChange(this.currentLocation),!0}let e=this.pub.readingOrder.findIndexWithHref(this.currentLocation.href),i=Math.max(0,Math.min(this.pub.readingOrder.items.length-1,e+t));if(i===e)return this._cframes[0]?.msg?.send("shake",void 0,async o=>{}),!1;if(e>i){for(let o=this.positions.length-1;o>=0;o--)if(this.positions[o].href===this.pub.readingOrder.items[i].href){this.currentLocation=this.positions[o].copyWithLocations({progression:.999999999999});break}}else for(let o=0;o<this.positions.length;o++)if(this.positions[o].href===this.pub.readingOrder.items[i].href){this.currentLocation=this.positions[o];break}return await this.apply(),!0}findLastPositionInProgressionRange(t,e){let i=t.findLastIndex(o=>{let r=o.locations.progression;return!!(r&&r>e.start&&r<=e.end)});return i!==-1?t[i]:void 0}findNearestPositions(t){let e=this.positions.filter(s=>s.href===this.currentLocation.href),i=this.currentLocation,o,r=e.findLastIndex(s=>(s.locations.progression??0)<=t.start);if(r!==-1){i=e[r];let s=e.slice(r+1);o=this.findLastPositionInProgressionRange(s,t)}return{first:i,last:o}}updateViewport(t){this.reflowViewport.readingOrder=[],this.reflowViewport.progressions.clear(),this.reflowViewport.positions=null,this.currentLocation&&(this.reflowViewport.readingOrder.push(this.currentLocation.href),this.reflowViewport.progressions.set(this.currentLocation.href,t),this.currentLocation.locations?.position!==void 0&&(this.reflowViewport.positions=[this.currentLocation.locations.position],this.lastLocationInView?.locations?.position!==void 0&&this.reflowViewport.positions.push(this.lastLocationInView.locations.position)))}async syncLocation(t){let e=t,i=this.findNearestPositions(e);this.currentLocation=i.first.copyWithLocations({progression:e.start}),this.lastLocationInView=i.last,this.updateViewport(e),this.notifyViewportChange(this.listeners.viewportChanged),this.listeners.positionChanged(this.currentLocation);let o=e.fragmentId?this.currentLocation.copyWithLocations({fragments:[encodeURIComponent(e.fragmentId)]}):this.currentLocation;this._visibleFragmentIds=e.visibleFragmentIds??[],this._notifyTimelineChange(o);let r=this._cframes;await this.framePool.update(this.pub,this.currentLocation,this.determineModules()),this._cframes.some((s,a)=>s&&s!==r[a])&&this.attachListener()}goBackward(t,e){if(this._isNavigating){e(!1);return}this._isNavigating=!0,this._layout===v.fixed?this.changeResource(-1).then(i=>{this._isNavigating=!1,e(i)}).catch(i=>{console.error(i),this._isNavigating=!1,e(!1)}):this._cframes[0]?.msg?.send("go_prev",void 0,async i=>{if(i)this._isNavigating=!1,e(!0);else{let o=await this.changeResource(-1);this._isNavigating=!1,e(o)}})}goForward(t,e){if(this._isNavigating){e(!1);return}this._isNavigating=!0,this._layout===v.fixed?this.changeResource(1).then(i=>{this._isNavigating=!1,e(i)}).catch(i=>{console.error(i),this._isNavigating=!1,e(!1)}):this._cframes[0]?.msg?.send("go_next",void 0,async i=>{if(i)this._isNavigating=!1,e(!0);else{let o=await this.changeResource(1);this._isNavigating=!1,e(o)}})}get currentLocator(){return this.currentLocation}get viewport(){return this._layout===v.fixed?this.framePool?this.framePool.viewport:{readingOrder:[],progressions:new Map,positions:null}:this.reflowViewport}get isScrollStart(){let t=this.viewport.readingOrder[0];return this.viewport.progressions.get(t)?.start===0}get isScrollEnd(){let t=this.viewport.readingOrder[this.viewport.readingOrder.length-1];return this.viewport.progressions.get(t)?.end===1}get canGoBackward(){let t=this.pub.readingOrder.items[0]?.href;return!(this.viewport.progressions.has(t)&&this.viewport.progressions.get(t)?.start===0)}get canGoForward(){let t=this.pub.readingOrder.items[this.pub.readingOrder.items.length-1]?.href;return!(this.viewport.progressions.has(t)&&this.viewport.progressions.get(t)?.end===1)}get readingProgression(){return this.currentProgression}async setLayout(t){this._layout!==t&&(this._layout=t,await this.framePool.update(this.pub,this.currentLocator,this.determineModules(),!0),this.attachListener())}get publication(){return this.pub}get timeline(){let t=this.pub.timeline;if(!this._timelineAugmented&&this.positions?.length){let e=this.positions,i=new Set;t.augment((o,r)=>{if(o.children?.length)return{};let s=r.href.indexOf("#"),a=s>=0?r.href.slice(0,s):r.href,h=s>=0?r.href.slice(s+1):void 0,l=e.filter(m=>m.href===a);if(!l.length)return{};let c=h?l.find(m=>m.locations.fragments?.[0]===h):void 0,d;return c?d=c:i.has(a)?d=void 0:(i.add(a),d=l.reduce((m,p)=>(p.locations.position??1/0)<(m.locations.position??1/0)?p:m)),d?{position:d.locations.position,scroll:c?.locations.progression}:{}}),this._timelineAugmented=!0}return this._wrappedTimeline||(this._wrappedTimeline=new Proxy(t,{get:(e,i)=>{if(i!=="navigableFrom"){let o=Reflect.get(e,i,e);return typeof o=="function"?o.bind(e):o}return o=>{let r=this._visibleFragmentIds,s=(r.length?e.locate(this.currentLocation.copyWithLocations({fragments:[encodeURIComponent(r[0])]})):void 0)??o,a=(r.length?e.locate(this.currentLocation.copyWithLocations({fragments:[encodeURIComponent(r[r.length-1])]})):void 0)??o;if(this.isScrollStart){let c=e.ancestors(s).find(d=>d.references.includes(this.currentLocation.href));c&&(s=c)}let h=e.navigableFrom(s).previous,l=e.navigableFrom(a).next;return{previous:h,next:l}}}})),this._wrappedTimeline}async loadLocator(t,e){let i=!1,o=yt(t.locations);if(t.text?.highlight?i=await new Promise((a,h)=>{this._cframes[0].msg.send("go_text",o?[t.text?.serialize(),o]:t.text?.serialize(),l=>a(l))}):o&&(i=await new Promise((a,h)=>{this._cframes[0].msg.send("go_text",["",o],l=>a(l))})),i){e(i);return}let r=Le(t.locations);if(r&&(i=await new Promise((a,h)=>{this._cframes[0].msg.send("go_id",r,l=>a(l))})),i){e(i);return}let s=t.locations?.progression;s&&s>0?i=await new Promise((a,h)=>{this._cframes[0].msg.send("go_progression",s,l=>a(l))}):i=!0,e(i)}completeLocator(t){if(!t.href){let e=!1;if(typeof t.locations.position=="number"){let i=this.positions.find(o=>o.locations.position===t.locations.position);i&&(t=i.copyWithLocations(t.locations),e=!0)}if(!e&&typeof t.locations?.totalProgression=="number"){let i=t.locations.totalProgression,o=0,r=1/0;for(let s=0;s<this.positions.length;s++){let a=this.positions[s].locations.totalProgression??s/this.positions.length,h=Math.abs(a-i);h<r&&(r=h,o=s)}t=this.positions[o].copyWithLocations(t.locations)}}return t}go(t,e,i){t=this.completeLocator(t);let o=t.href.split("#")[0],r=this.pub.readingOrder.findWithHref(o);if(!r)return i(this.listeners.handleLocator(t));if(this._isNavigating){i(!1);return}this._isNavigating=!0,this.currentLocation=this.positions.find(s=>s.href===r.href),this.apply().then(()=>this.loadLocator(t,s=>{this._isNavigating=!1,i(s)})).then(()=>{this.attachListener()}).catch(s=>{console.error(s),this._isNavigating=!1,i(!1)})}goLink(t,e,i){return this.go(t.locator,e,i)}_notifyTimelineChange(t){let e=this.timeline.locate(t),i=!gc(this._visibleFragmentIds,this._notifiedVisibleFragmentIds);(e!==this._currentTimelineItem||i)&&(this._currentTimelineItem=e,this._notifiedVisibleFragmentIds=this._visibleFragmentIds,this.listeners.timelineItemChanged(e))}};async function fc(n,t,e){e=e||{};let i=null;if(e.cssUrl)try{let S=await fetch(e.cssUrl,{credentials:"same-origin"});S.ok&&(i=await S.text())}catch{}let o=await fetch(t,{credentials:"same-origin"});if(!o.ok)throw new Error("manifest "+o.status);let r=await o.json(),s=t.slice(0,t.lastIndexOf("/")+1).split("?")[0];r.links=(r.links||[]).concat([{rel:"self",href:t}]);let a=Me.deserialize(r);if(!a)throw new Error("invalid manifest");let h=new De({manifest:a,fetcher:new xe(void 0,s)}),l=null;function c(){if(l)return l;try{let S=getComputedStyle(document.documentElement).getPropertyValue("--reader-font-size"),g=parseInt(S,10);if(g>=10&&g<=40)return g}catch{}return 18}function d(S){if(!(!i||!S))try{let g=S.contentDocument;if(!g||!g.head)return;let y=g.querySelector('style[data-neko="1"]');y||(y=g.createElement("style"),y.setAttribute("data-neko","1"),g.head.appendChild(y)),y.textContent=i+`
body{font-size:`+c()+"px !important;}"}catch{}}function m(){if(!i)return;n.querySelectorAll("iframe").forEach(function(g){d(g),g.__nekoBound||(g.__nekoBound=!0,g.addEventListener("load",function(){d(g)}))})}let p={positionChanged:function(S){if(m(),!!e.onPosition)try{e.onPosition({href:S.href,progression:S.locations?S.locations.progression:void 0,totalProgression:S.locations?S.locations.totalProgression:void 0})}catch{}},viewportChanged:function(){m()},frameLoaded:function(){m()}},u=h.readingOrder.items.map(function(S){return h.manifest.locatorFromLink(S)}).filter(function(S){return!!S}),f=new Je(n,h,p,u,u[0],{preferences:{scroll:!0,backgroundColor:e.background||null,textColor:e.text||null},defaults:{}});return await f.load(),m(),window.MutationObserver&&new MutationObserver(function(){m()}).observe(n,{childList:!0,subtree:!0}),window.__nekoReadiumNav=f,window.NekoReadium.setFontSize=function(S){let g=parseInt(S,10);g>=10&&g<=40&&(l=g,m())},f}window.NekoReadium={mount:fc,version:"2.19.0"};})();
