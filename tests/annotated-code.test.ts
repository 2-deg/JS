// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createCodeBlock } from '../src/components/codeBlock';
import { tokenizeCodeByLines } from '../src/utils/highlight';
import { parseRoute } from '../src/utils/router';

describe('TRACE 2.0 AnnotatedCodeBlock & Routing (Phase 2)', () => {
  it('tokenizeCodeByLines preserves multi-line text verbatim across newline splits', () => {
    const sample = `/* line 1\n   line 2 */\nconst x = 1;\nconsole.log(x);`;
    const lines = tokenizeCodeByLines(sample, 'js');
    expect(lines).toHaveLength(4);
    const rebuilt = lines.map((l) => l.map((t) => t.text).join('')).join('\n');
    expect(rebuilt).toBe(sample);
    expect(lines[1]!.every((t) => t.kind === 'comment')).toBe(true);
  });

  it('renders interactive line-by-line annotations inertly with accessible state toggles', () => {
    const block = createCodeBlock({
      code: 'let count = 0;\ncount += 1;\nconsole.log(count);',
      language: 'js',
      label: 'Counter step',
      role: 'minimal',
      verification: 'verified_node_v22',
      expectedOutput: '1',
      annotations: [
        { line: 1, note: 'Declares mutable binding count initialized to 0.', stateDelta: 'count: 0' },
        { line: 2, note: 'Reassigns count by adding 1.', stateDelta: 'count: 1' },
        { line: 3, note: 'Prints final value 1 to stdout.' },
      ],
      stateTable: {
        caption: 'Counter trace',
        headers: ['After line', 'count'],
        rows: [
          ['1', '0'],
          ['2', '1'],
        ],
      },
    });

    expect(block.getAttribute('data-inert-code')).toBe('true');
    expect(block.getAttribute('data-annotated')).toBe('true');
    expect(block.textContent).toContain('Declares mutable binding count initialized to 0.');
    expect(block.textContent).toContain('Expected output:');

    const line2Btn = block.querySelector('button[aria-label="Explain line 2"]') as HTMLButtonElement;
    expect(line2Btn).not.toBeNull();
    line2Btn.click();
    expect(line2Btn.getAttribute('aria-pressed')).toBe('true');
    expect(block.textContent).toContain('Reassigns count by adding 1.');
    expect(block.textContent).toContain('count: 1');

    const nextBtn = block.querySelector('button[aria-label="Next annotated line"]') as HTMLButtonElement;
    nextBtn.click();
    expect(block.textContent).toContain('Prints final value 1 to stdout.');

    const allBtn = [...block.querySelectorAll('button')].find((b) => b.textContent?.includes('All line notes'))!;
    allBtn.click();
    expect(allBtn.getAttribute('aria-pressed')).toBe('true');
    expect(block.querySelector('.code-ann-list')?.hasAttribute('hidden')).toBe(false);
  });

  it('keeps unannotated snippets compact without interactive line controls', () => {
    const block = createCodeBlock({ code: 'const a = 1;', language: 'js', caption: 'Simple example.' });
    expect(block.getAttribute('data-inert-code')).toBe('true');
    expect(block.getAttribute('data-annotated')).toBeNull();
    expect(block.textContent).toContain('Simple example.');
  });

  it('parses TRACE 2.0 /lessons/:id, /studios, and /studios/:slug routes', () => {
    expect(parseRoute('/lessons/les-02-05')).toEqual({ name: 'lesson', id: 'LES-02-05' });
    expect(parseRoute('/studios')).toEqual({ name: 'studios' });
    expect(parseRoute('/studios/youtube')).toEqual({ name: 'studio', slug: 'youtube' });
  });
});
