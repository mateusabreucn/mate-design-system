import * as React from 'react';
import { Link } from 'react-router';

/** Inline marks: `code`, **strong** and [text](/path). Output is React elements, never HTML. */
function inline(text: string): React.ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    if (part.startsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    const link = /^\[([^\]]+)\]\(((?:\/|https:\/\/)[^)]+)\)$/.exec(part);
    // Other sites, and paths with an extension, are not pages of this app.
    if (link && (link[2]!.startsWith('https:') || link[2]!.includes('.'))) {
      return (
        <a key={index} href={link[2]}>
          {link[1]}
        </a>
      );
    }
    if (link) {
      return (
        <Link key={index} to={link[2]!}>
          {link[1]}
        </Link>
      );
    }
    return part;
  });
}

interface ProseProps {
  /**
   * Blocks split by a blank line: "## title", "### title", "- item" lists,
   * "{{slot}}" for a component, anything else is a paragraph.
   */
  children: string;
  slots?: Record<string, React.ReactNode>;
}

/** Guide text with live components in between, so three languages share the same examples. */
export function Prose({ children, slots = {} }: ProseProps) {
  return children
    .trim()
    .split(/\n\s*\n/)
    .map((raw, index) => {
      const block = raw.trim();
      const slot = /^\{\{(\w+)\}\}$/.exec(block);
      if (slot) return <React.Fragment key={index}>{slots[slot[1]!]}</React.Fragment>;
      if (block.startsWith('### ')) return <h3 key={index}>{inline(block.slice(4))}</h3>;
      if (block.startsWith('## ')) return <h2 key={index}>{inline(block.slice(3))}</h2>;
      if (block.startsWith('- ')) {
        return (
          <ul key={index}>
            {block.split(/\n\s*- |^- /).filter(Boolean).map((item) => (
              <li key={item}>{inline(item.replace(/\s*\n\s*/g, ' '))}</li>
            ))}
          </ul>
        );
      }
      return <p key={index}>{inline(block.replace(/\s*\n\s*/g, ' '))}</p>;
    });
}
