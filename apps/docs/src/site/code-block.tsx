import { CopyButton, cn } from '@mate-ui/react';
import * as React from 'react';
import { highlight } from 'sugar-high';

interface CodeBlockProps {
  code: string;
  /** Shown above the code, usually a file name. */
  title?: string;
  /** Skip highlighting for shell commands and plain text. */
  plain?: boolean;
  /** No frame and no copy button, for code inside a panel that has both. */
  bare?: boolean;
  className?: string;
}

export function CodeBlock({ code, title, plain = false, bare = false, className }: CodeBlockProps) {
  const source = code.trim();
  // The input is source code from this repository, and sugar-high escapes it
  // before wrapping tokens in spans. Nothing here comes from a visitor.
  const html = React.useMemo(() => (plain ? null : highlight(source)), [plain, source]);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-surface',
        bare ? 'border-t border-border' : 'rounded-lg',
        className,
      )}
    >
      {title && <div className="px-4 pt-3 text-[0.8125rem] font-medium">{title}</div>}
      <pre
        tabIndex={0}
        className="focus-ring max-h-[32rem] overflow-auto p-4 pr-14 font-mono text-[0.8125rem] leading-6 -outline-offset-2"
      >
        {html === null ? <code>{source}</code> : <code dangerouslySetInnerHTML={{ __html: html }} />}
      </pre>
      {!bare && (
        <CopyButton value={source} size="icon-sm" className="absolute top-2 right-2 bg-surface" />
      )}
    </div>
  );
}
