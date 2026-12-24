import { Separator } from '@mate-ui/react';

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm">
      <p className="type-display text-lg">Mate</p>
      <p className="text-sm text-muted-foreground">A React design system.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>Theming</span>
      </div>
    </div>
  );
}
