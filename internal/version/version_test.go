package version

import (
	"strings"
	"testing"
)

func TestFull(t *testing.T) {
	got := Full()

	if !strings.Contains(got, Version) {
		t.Fatalf("Full() = %q, want it to contain Version %q", got, Version)
	}
	if !strings.Contains(got, "go1.") {
		t.Fatalf("Full() = %q, want it to embed the Go runtime version", got)
	}
}
