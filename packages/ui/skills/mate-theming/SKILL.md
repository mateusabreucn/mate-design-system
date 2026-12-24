---
name: mate-theming
description: Use when changing the look of a project that uses Mate, such as brand color, dark mode, corners, density, contrast or typeface.
---

# Theming Mate

Change tokens, not components. Everything is a CSS variable or an attribute on `<html>`.

| Want | Do |
| --- | --- |
| Named color | `data-brand="neutral | green | blue | plum | clay | ochre"` |
| Your own color | `data-brand="custom" style="--brand: #0b6e80"` |
| Color only on accents | add `data-tint="none"` |
| Gray shade | `data-base="neutral | zinc | stone"` |
| Contrast | `data-contrast="less | standard | more"`; no attribute follows the system |
| Density | `data-density="compact | default | comfortable"` |
| Corners | `--radius: 0.5rem` |
| Border width | `--line: 2px` |
| Typeface | `--typeface-sans`, `--typeface-display`, `--typeface-mono` |
| Light or dark | class `light` or `dark`, or `ThemeProvider` with `useTheme()` |

Put overrides after the Mate import, on `:root`. When `ThemeProvider` is used, pass `defaultBase` and
`defaultBrand` to it instead of writing those attributes by hand.

If you set `data-contrast="less"` as the project default, leave the attribute off for people whose system asks for
more contrast (`matchMedia('(prefers-contrast: more)')`).

A color of your own still has to be readable: check buttons and links in light and dark after changing it.
Never put text a user typed into a `style` attribute or stylesheet without checking it is a color
(`/^#[0-9a-f]{6}$/i`).
