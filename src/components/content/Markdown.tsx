import type { ReactNode } from 'react';

/**
 * Minimal, dependency-free markdown renderer for blog post bodies. Supports:
 *   - `## Heading` / `### Heading` / `#### Heading`
 *   - Unordered lists (`- item`)
 *   - Paragraphs separated by blank lines
 *   - `[label](url)` inline links
 *   - `**bold**` and `*italic*`
 *
 * Intentionally tiny — pages with richer needs (tables, images, code) can be
 * upgraded later. Fixture content is sanitised at the source.
 */

type InlineNode = { kind: 'text' | 'link' | 'bold' | 'italic'; value: string; href?: string };

function parseInline(text: string): InlineNode[] {
  const out: InlineNode[] = [];
  const pattern =
    /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      out.push({ kind: 'text', value: text.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined && match[2] !== undefined) {
      out.push({ kind: 'link', value: match[1], href: match[2] });
    } else if (match[3] !== undefined) {
      out.push({ kind: 'bold', value: match[3] });
    } else if (match[4] !== undefined) {
      out.push({ kind: 'italic', value: match[4] });
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    out.push({ kind: 'text', value: text.slice(lastIndex) });
  }
  return out;
}

function renderInline(text: string, baseKey: string): ReactNode {
  const nodes = parseInline(text);
  return nodes.map((node, i) => {
    const k = `${baseKey}-${i}`;
    if (node.kind === 'link') {
      return (
        <a
          key={k}
          href={node.href}
          className="text-brand underline-offset-2 hover:underline"
        >
          {node.value}
        </a>
      );
    }
    if (node.kind === 'bold') return <strong key={k}>{node.value}</strong>;
    if (node.kind === 'italic') return <em key={k}>{node.value}</em>;
    return <span key={k}>{node.value}</span>;
  });
}

export function Markdown({ children }: { children: string }) {
  const blocks = children.split(/\n\n+/);
  return (
    <div className="prose-content space-y-4 text-cedar/90 leading-relaxed">
      {blocks.map((block, i) => {
        const trimmed = block.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={i} className="mt-8 text-2xl text-cedar">
              {renderInline(trimmed.slice(3), `h2-${i}`)}
            </h2>
          );
        }
        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={i} className="mt-6 text-xl text-cedar">
              {renderInline(trimmed.slice(4), `h3-${i}`)}
            </h3>
          );
        }
        if (trimmed.startsWith('#### ')) {
          return (
            <h4 key={i} className="mt-4 text-lg text-cedar">
              {renderInline(trimmed.slice(5), `h4-${i}`)}
            </h4>
          );
        }
        if (trimmed.split('\n').every((l) => l.trim().startsWith('- '))) {
          const items = trimmed.split('\n').map((l) => l.replace(/^\s*-\s+/, ''));
          return (
            <ul key={i} className="ms-5 list-disc space-y-1">
              {items.map((item, j) => (
                <li key={j}>{renderInline(item, `li-${i}-${j}`)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i}>{renderInline(trimmed, `p-${i}`)}</p>
        );
      })}
    </div>
  );
}
