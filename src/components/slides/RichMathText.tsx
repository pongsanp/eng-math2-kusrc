import type { ReactNode } from 'react';
import { KaTeX } from '../KaTeX';

interface RichMathTextProps {
  text: string;
  className?: string;
}

function findMatchingDelim(
  src: string,
  start: number,
  delim: '**' | '*',
): number {
  let inMath = false;
  let i = start;
  while (i < src.length) {
    const ch = src[i];
    if (ch === '\n') return -1;
    if (ch === '\\' && i + 1 < src.length) {
      i += 2;
      continue;
    }
    if (ch === '$') {
      inMath = !inMath;
      i += 1;
      continue;
    }
    if (!inMath && src.startsWith(delim, i)) {
      if (delim === '*' && i > start && src[i - 1] === ' ') {
        i += 1;
        continue;
      }
      return i;
    }
    i += 1;
  }
  return -1;
}

function renderMathOnly(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-m${idx}`;
    if (part.startsWith('$') && part.endsWith('$') && part.length >= 2) {
      return <KaTeX key={key} math={part.slice(1, -1)} />;
    }
    return <span key={key}>{part}</span>;
  });
}

function renderItalicAndMath(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let buf = '';
  let inMath = false;
  let i = 0;
  let idx = 0;

  while (i < text.length) {
    const ch = text[i];
    if (ch === '$') {
      inMath = !inMath;
      buf += ch;
      i += 1;
      continue;
    }
    if (!inMath && ch === '*' && i + 1 < text.length && text[i + 1] !== ' ' && text[i + 1] !== '*') {
      const closeIdx = findMatchingDelim(text, i + 1, '*');
      if (closeIdx > i + 1) {
        if (buf) {
          nodes.push(...renderMathOnly(buf, `${keyPrefix}-p${idx++}`));
          buf = '';
        }
        nodes.push(
          <em key={`${keyPrefix}-em${idx++}`} className="italic text-slate-600">
            {renderMathOnly(text.slice(i + 1, closeIdx), `${keyPrefix}-emi${idx}`)}
          </em>,
        );
        i = closeIdx + 1;
        continue;
      }
    }
    buf += ch;
    i += 1;
  }
  if (buf) {
    nodes.push(...renderMathOnly(buf, `${keyPrefix}-p${idx++}`));
  }
  return nodes;
}

/**
 * Renders plain text with inline $...$ LaTeX segments via KaTeX,
 * supporting **bold** and *italic* even when wrapping inline math.
 */
export function RichMathText({ text, className = '' }: RichMathTextProps) {
  const src = text.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  const nodes: ReactNode[] = [];
  let buf = '';
  let inMath = false;
  let i = 0;
  let idx = 0;

  while (i < src.length) {
    const ch = src[i];
    if (ch === '$') {
      inMath = !inMath;
      buf += ch;
      i += 1;
      continue;
    }
    if (!inMath && src.startsWith('**', i)) {
      const closeIdx = findMatchingDelim(src, i + 2, '**');
      if (closeIdx > i + 2) {
        if (buf) {
          nodes.push(...renderItalicAndMath(buf, `r-${idx++}`));
          buf = '';
        }
        nodes.push(
          <strong key={`b-${idx++}`} className="font-bold text-slate-900">
            {renderItalicAndMath(src.slice(i + 2, closeIdx), `bi-${idx}`)}
          </strong>,
        );
        i = closeIdx + 2;
        continue;
      }
    }
    buf += ch;
    i += 1;
  }
  if (buf) {
    nodes.push(...renderItalicAndMath(buf, `r-${idx++}`));
  }

  return <span className={className}>{nodes}</span>;
}
