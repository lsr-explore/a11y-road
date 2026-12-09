# Token contrast

Run `pnpm contrast:report` to regenerate [contrast.md](contrast.md) and
[contrast.json](contrast.json) from the light and dark theme tokens. The generator
records a SHA-256 fingerprint of the stylesheet, config, generator, and shared
contrast helper. The booking palette and report share the same contrast calculation.

Edit [contrast.config.mjs](../../scripts/reports/contrast.config.mjs) to change the
stylesheet, theme selectors, token pairs, minimum ratios, or warning margin. File
paths in the config and input paths in the report are relative to the config file.

`pnpm contrast:check` measures the pairs without writing files. It fails if any pair
falls below its target or the generated files are stale. `pnpm contrast:check:strict`
also fails for pairs that pass by less than 0.25:1. The matrix includes decorative
borders marked **unbarred**. These rows show the ratio without a minimum
contrast target for the decorative pairing. It covers design tokens used together and complements
browser checks of rendered pages and intentionally broken examples.

## How to calculate colour contrast

Convert each colour’s sRGB channels to relative luminance, a measure of brightness
from 0 (black) to 1 (white). Add 0.05 to each luminance, then divide the lighter
value by the darker value. The resulting ratio runs from 1:1 for equal luminance
to 21:1 for black and white. Colours with different hues can still have similar
luminance, so use the calculated ratio to assess contrast.

[How to calculate colour contrast, Accessibility Developer Guide](https://www.accessibility-developer-guide.com/knowledge/colours-and-contrast/how-to-calculate/)
