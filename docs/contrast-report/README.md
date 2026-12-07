# Token contrast

Run `pnpm contrast:report` to regenerate [contrast.md](contrast.md) and
[contrast.json](contrast.json) from the light and dark theme tokens. The generator
records a SHA-256 fingerprint of the stylesheet, contrast calculation, and pairing
matrix. The booking palette and report share the same contrast calculation.

`pnpm contrast:check` measures the pairs without writing files. It fails if any pair
falls below its target or the generated files are stale. `pnpm contrast:check:strict`
also fails for pairs that pass by less than 0.25:1. The matrix includes decorative
borders with no threshold. It covers design tokens used together and complements
browser checks of rendered pages and intentionally broken examples.
