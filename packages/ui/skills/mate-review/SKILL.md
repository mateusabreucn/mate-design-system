---
name: mate-review
description: Use when reviewing or finishing a screen built with Mate, to check consistency, accessibility and safety before calling it done.
---

# Reviewing a Mate screen

Read the changed files and report each problem with its file and line. Fix only what was asked.

## Consistency

- Hand-written buttons, inputs, menus or modals where a component exists.
- Hex colors, `gray-*` or other palette classes instead of tokens.
- More than one primary button in a view.
- Text that only decorates. Every label should help someone act.

## Accessibility

- Every control has a name; icon-only buttons have `aria-label`.
- Every input is inside a `Field` or has a label.
- Images that carry meaning have `alt` text.
- Works with keyboard only, at 200% zoom and at 360px width.
- State is not shown by color alone.

## Safety

- No `dangerouslySetInnerHTML` with data from users or a server.
- Links built from data accept only `http:`, `https:` and `mailto:`.
- `FileUpload` limits (type, size) are repeated on the server.
- Secrets are not stored in `localStorage` or shipped in the bundle. `PasswordInput` only hides characters.
- Permissions are checked on the server; hiding a button is not access control.
