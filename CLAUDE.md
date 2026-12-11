# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

balta color themes for Visual Studio Code: **balta Dark** and **balta Light**, in one extension. Colors come from the balta design system (`/Users/balta/Developer/design/design.md`).

## Commands

- `npm run build`: regenerates `themes/*.json` and fails if any syntax color is below 4.5:1 contrast on the editor or sidebar background.
- `npm run icon`: renders `images/icon.svg` to `images/icon.png` (needs `rsvg-convert`).
- `npm run package` / `npm run publish`: build, then `vsce package` / `vsce publish`.
- F5 opens an Extension Development Host on `samples/` to preview the themes.

No dependencies to install; the build uses Node only.

## Architecture

- `src/palette.mjs`: single source of truth. Design-system scales, semantic tokens per theme (`light`, `dark`) and syntax roles (`syntax.light`, `syntax.dark`).
- `src/theme.mjs`: `buildTheme()` maps tokens to VS Code workbench `colors`, TextMate `tokenColors` and `semanticTokenColors`. Both themes share this mapping.
- `scripts/build.mjs`: writes the two theme files and checks contrast.
- `themes/`: generated output, committed because `package.json` points at it. Never edit by hand.

## Rules

- Change colors in `src/palette.mjs`, then run `npm run build`.
- Keep syntax colors at 4.5:1 or more on both backgrounds (design-system rule). Light theme magenta, teal, amber and lime are darker derivatives of the chart series for that reason.
- Brand name is always lowercase: "balta".
