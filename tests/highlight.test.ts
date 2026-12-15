// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { renderHighlightedCode, tokenizeCode } from '../src/utils/highlight';

describe('Deterministic Inert Syntax Highlighter', () => {
  it('tokenizes JavaScript keywords, strings, comments, numbers, and private fields', () => {
    const tokens = tokenizeCode('class A { #x = 42; // hi\n return "ok"; }', 'js');
    expect(tokens.some((t) => t.kind === 'keyword' && t.text === 'class')).toBe(true);
    expect(tokens.some((t) => t.kind === 'property' && t.text === '#x')).toBe(true);
    expect(tokens.some((t) => t.kind === 'number' && t.text === '42')).toBe(true);
    expect(tokens.some((t) => t.kind === 'comment' && t.text === '// hi')).toBe(true);
    expect(tokens.some((t) => t.kind === 'string' && t.text === '"ok"')).toBe(true);
  });

  it('renders potential XSS payloads strictly as inert text spans — zero executable HTML elements', () => {
    const payload = '<img src=x onerror="alert(1)"><script>evil()</script>';
    const el = renderHighlightedCode(payload, 'html');
    expect(el.textContent).toBe(payload);
    expect(el.querySelectorAll('img, script')).toHaveLength(0);
    for (const child of el.children) {
      expect(child.tagName).toBe('SPAN');
    }
  });

  it('preserves full text identically across JSON and CSS tokenization', () => {
    const json = '{"ok": true, "count": 10}';
    expect(renderHighlightedCode(json, 'json').textContent).toBe(json);

    const css = '@media (prefers-reduced-motion: reduce) { .a { color: #fff; } }';
    expect(renderHighlightedCode(css, 'css').textContent).toBe(css);
  });
});
