// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createCodeBlock } from '../src/components/codeBlock';
import { tokenizeCodeByLines } from '../src/utils/highlight';
import { QUESTIONS } from '../src/data/questions';
import { SOURCES } from '../src/data/sources';
import { loadAllStudios, STUDIO_SUMMARIES } from '../src/data/studios';
import { loadLessonsForChapter, registerTextbookChapters } from '../src/data/textbook';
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

  it('validates all published textbook lessons (unique IDs, line annotation bounds, linked Qs & sources)', async () => {
    const qIds = new Set(QUESTIONS.map((q) => q.id));
    const sIds = new Set(SOURCES.map((s) => s.id));
    const lessonIds = new Set<string>();
    const chapters = registerTextbookChapters();
    expect(chapters.length).toBeGreaterThan(0);

    for (const chId of chapters) {
      const lessons = await loadLessonsForChapter(chId);
      expect(lessons.length).toBeGreaterThan(0);
      for (const lesson of lessons) {
        expect(lessonIds.has(lesson.id), `Duplicate ${lesson.id}`).toBe(false);
        lessonIds.add(lesson.id);
        expect(lesson.chapterId).toBe(chId);
        for (const qid of lesson.linkedQuestionIds) {
          expect(qIds.has(qid), `${lesson.id} unknown Q ${qid}`).toBe(true);
        }
        for (const sid of lesson.sources) {
          expect(sIds.has(sid), `${lesson.id} unknown source ${sid}`).toBe(true);
        }
        for (const ex of lesson.examples) {
          const maxLine = ex.code.split('\n').length;
          for (const ann of ex.annotations ?? []) {
            expect(ann.line, `${ex.id} line out of range`).toBeGreaterThanOrEqual(1);
            expect(ann.line, `${ex.id} line out of range`).toBeLessThanOrEqual(maxLine);
          }
        }
      }
    }
  });

  it('validates all published Engineering Studios (unique IDs, valid lesson/source refs & annotation bounds)', async () => {
    const sIds = new Set(SOURCES.map((s) => s.id));
    const lessonIds = new Set<string>();
    for (const chId of registerTextbookChapters()) {
      for (const l of await loadLessonsForChapter(chId)) lessonIds.add(l.id);
    }
    const studios = await loadAllStudios();
    expect(studios.length).toBe(STUDIO_SUMMARIES.length);
    const ids = new Set<string>();
    for (const st of studios) {
      expect(ids.has(st.id), `Duplicate studio ${st.id}`).toBe(false);
      ids.add(st.id);
      for (const lid of st.relatedLessons) expect(lessonIds.has(lid), `${st.id} unknown lesson ${lid}`).toBe(true);
      for (const sid of st.sources) expect(sIds.has(sid), `${st.id} unknown source ${sid}`).toBe(true);
      for (const ex of st.examples) {
        const maxLine = ex.code.split('\n').length;
        for (const ann of ex.annotations ?? []) {
          expect(ann.line).toBeGreaterThanOrEqual(1);
          expect(ann.line).toBeLessThanOrEqual(maxLine);
        }
      }
    }
  });
});
