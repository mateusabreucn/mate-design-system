---
name: mate-components
description: Use when building or changing interface in a project that uses Mate (shadcn registry namespace @mate), such as picking a component, writing a form, a dialog, a table or a screen.
---

# Using Mate components

Pick an existing component before writing markup of your own. `reference.md`, beside this file, lists all of them.

## Order of work

1. Look in `components/ui/` for what is already installed.
2. If it is missing, find it in `reference.md` and add it: `npx shadcn@latest add @mate/<name>`.
3. Read the installed file before using it. It is the source of truth for props, and the project may have edited it.

## Conventions

- Import from the component's own file: `import { Button } from '@/components/ui/button';`
- Variants and sizes are props (`variant`, `size`). Do not rebuild them with classes.
- To render a link or another element, use `render`: `<Button render={<a href="/new" />}>New</Button>`.
  This is Base UI, not Radix: there is no `asChild`.
- A field is `Field` around the control, with `label`, so the name and the error are announced.
- `Button loading={saving}` keeps the width and ignores clicks while work runs.
- One primary button per view.
- Icon-only buttons need `aria-label`.
- Colors come from tokens (`bg-background`, `text-muted-foreground`, `border-border`), never hex or `text-gray-500`.
- Full screens exist as blocks: `@mate/block-<name>`. Start from one when it is close.

## Form example

```tsx
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

<form onSubmit={save} className="flex max-w-sm flex-col gap-5">
  <Field name="email">
    <FieldLabel>Email</FieldLabel>
    <Input type="email" required />
    <FieldError />
  </Field>
  <Button type="submit" loading={saving}>Send invite</Button>
</form>;
```

Validation in the browser helps the person; it does not protect anything. Check every value again on the server.
