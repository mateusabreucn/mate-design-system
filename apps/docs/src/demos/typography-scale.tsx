import { Heading } from '@mate-ui/react';

const sizes = ['display', 'h1', 'h2', 'h3', 'h4'] as const;

export default function TypographyScaleDemo() {
  return (
    <div className="flex w-full flex-col gap-5">
      {sizes.map((size) => (
        <div key={size} className="flex items-baseline gap-6">
          <span className="w-16 shrink-0 font-mono text-xs text-muted-foreground">{size}</span>
          {/* `level` picks the element, `size` picks the look. */}
          <Heading level={2} size={size} className="truncate">
            Monthly report
          </Heading>
        </div>
      ))}
    </div>
  );
}
