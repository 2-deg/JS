import { h } from './dom';

/**
 * Render the small amount of authoring notation used by the curriculum without
 * interpreting HTML. Code stays inert text; bold, emphasis, inline code, and
 * simple lists become real DOM nodes.
 */

function findDelimiter(text: string, delimiter: string, start: number): number {
  let index = start;
  while (index < text.length) {
    const found = text.indexOf(delimiter, index);
    if (found < 0) return -1;
    let slashes = 0;
    for (let i = found - 1; i >= 0 && text[i] === '\\'; i -= 1) slashes += 1;
    if (slashes % 2 === 0) return found;
    index = found + delimiter.length;
  }
  return -1;
}

function appendInline(parent: DocumentFragment, text: string): void {
  let plainStart = 0;
  let index = 0;

  const flushPlain = (end: number) => {
    if (end > plainStart) parent.appendChild(document.createTextNode(text.slice(plainStart, end)));
  };

  while (index < text.length) {
    let markerLength = 0;
    let kind: 'bold' | 'code' | 'emphasis' | null = null;

    if (text.startsWith('**', index)) {
      markerLength = 2;
      kind = 'bold';
    } else if (text[index] === '`') {
      let run = 1;
      while (text[index + run] === '`') run += 1;
      markerLength = run;
      kind = 'code';
    } else if (text[index] === '*' && text[index + 1] !== '*') {
      markerLength = 1;
      kind = 'emphasis';
    }

    if (!kind) {
      index += 1;
      continue;
    }

    const delimiter = kind === 'code' ? '`'.repeat(markerLength) : text.slice(index, index + markerLength);
    const contentStart = index + markerLength;
    const contentEnd = findDelimiter(text, delimiter, contentStart);
    if (contentEnd < 0 || (kind === 'emphasis' && text.slice(contentStart, contentEnd).trim() === '')) {
      index += markerLength;
      continue;
    }

    // A single asterisk in ordinary prose (for example, 2 * 3) is not emphasis.
    if (kind === 'emphasis' && /\s/.test(text[contentStart] ?? '') && /\s/.test(text[contentEnd - 1] ?? '')) {
      index += markerLength;
      continue;
    }

    flushPlain(index);
    const content = text.slice(contentStart, contentEnd);
    if (kind === 'code') {
      const code = h('code', null, content.trim());
      parent.appendChild(code);
    } else {
      const element = kind === 'bold' ? h('strong') : h('em');
      const nested = document.createDocumentFragment();
      appendInline(nested, content);
      element.appendChild(nested);
      parent.appendChild(element);
    }
    index = contentEnd + delimiter.length;
    plainStart = index;
  }

  flushPlain(text.length);
}

export function inlineProse(text: string): DocumentFragment {
  const fragment = document.createDocumentFragment();
  appendInline(fragment, text.replace(/\r/g, '').replace(/\n/g, ' '));
  return fragment;
}

/** Plain text for SVG labels, where HTML formatting elements cannot be nested. */
export function plainProse(text: string): string {
  return inlineProse(text).textContent ?? text;
}

export function proseParagraph(text: string, className = 'lesson-prose'): HTMLParagraphElement {
  return h('p', { className }, inlineProse(text));
}

export function proseList(items: string[], ordered = false): HTMLOListElement | HTMLUListElement {
  const tag = ordered ? 'ol' : 'ul';
  return h(tag, { className: 'clean-list prose-list' }, ...items.map((item) => h('li', null, inlineProse(item))));
}

/** Render paragraphs and newline-delimited bullet/number lists. */
export function proseBlocks(text: string, className = 'lesson-prose'): HTMLDivElement {
  const lines = text.replace(/\r/g, '').split('\n');
  const children: Array<Node> = [];
  let paragraph: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    children.push(proseParagraph(paragraph.join('\n'), className));
    paragraph = [];
  };
  const flushList = () => {
    if (!list) return;
    children.push(proseList(list.items, list.ordered));
    list = null;
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
  };

  for (const line of lines) {
    if (line.trim() === '') {
      flushAll();
      continue;
    }
    const bullet = /^\s*[-*]\s+(.+)$/.exec(line);
    const numbered = /^\s*\d+[.)]\s+(.+)$/.exec(line);
    if (bullet || numbered) {
      flushParagraph();
      const ordered = Boolean(numbered);
      if (!list || list.ordered !== ordered) {
        flushList();
        list = { ordered, items: [] };
      }
      list.items.push((bullet ?? numbered)![1]!);
      continue;
    }
    flushList();
    paragraph.push(line);
  }
  flushAll();

  return h('div', { className: `prose-blocks ${className}` }, ...children);
}
