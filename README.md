# SATONA

Physical backup for BIP39 recovery phrases.

SATONA converts each BIP39 word into its 11-bit binary index and marks it permanently on a solid brass plate using an automatic center punch. The seed phrase never appears in plain text.

**Live site:** https://satona.fr/

## What is in this repo

Static site published from the repository root.

- English pages at the root
- French: `/fr/`
- German: `/de/`
- Italian: `/it/`
- Spanish: `/es/`
- Academy: `/academy/`

## Key files

- `assets/images/seedrectobip39.ai.svg` — interactive plate (do not change identifiers)
- `assets/pdf/bip39binary.pdf` — offline BIP39 list
- `llms.txt` — short description for AI agents

## Editing safely

1. Update all language versions when changing copy.
2. Keep asset paths relative (`assets/` or `../assets/`).
3. Never add full-phrase submission. One word at a time only.
4. Do not modify SVG identifiers used by `plate-preview.js`.

See `MEDIA-REQUIRED.md` and `CONTENT-TODO.md` before adding product claims or media.
