// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createLabPlayer } from '../src/components/labEngine';
import { createQuestionCard } from '../src/components/questionCard';
import { CHAPTERS } from '../src/data/chapters';
import { TRACE_CREW } from '../src/data/characters';
import { getLabSimById, LAB_SIMULATIONS } from '../src/data/lab-sims';
import { LAB_VARIANTS } from '../src/data/lab-variants';
import { LESSON_EXPERIMENTS } from '../src/data/lessonExperiments';
import { getQuestionsByChapter, QUESTIONS } from '../src/data/questions';
import { loadAllStudios } from '../src/data/studios';
import { CH05_LESSONS } from '../src/data/textbook/ch05';
import { loadLessonsForChapter } from '../src/data/textbook';
import { renderChapterReaderPage } from '../src/pages/chapterReader';
import { renderLessonPage } from '../src/pages/lessonPage';
import { renderProjectsPage } from '../src/pages/projects';
import { renderStudioDetailPage, renderStudiosIndexPage } from '../src/pages/studioPage';
import { inlineProse, proseBlocks } from '../src/utils/prose';

/** Code and SVG are excluded: code may contain backticks, and SVG may contain the ** operator. */
function rawMarkerFindings(root: HTMLElement, label: string): string[] {
  const findings: string[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const text = node.textContent ?? '';
    const parent = node.parentElement;
    if ((text.includes('**') || text.includes('`')) && !parent?.closest('pre, code, .lab-code, svg')) {
      findings.push(`${label}: ${JSON.stringify(text.slice(0, 240))}`);
    }
    node = walker.nextNode();
  }
  return findings;
}

function missingFragmentFindings(root: HTMLElement, label: string): string[] {
  const findings: string[] = [];
  const ids = new Set(Array.from(root.querySelectorAll<HTMLElement>('[id]'), (element) => element.id));
  for (const link of root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    const href = link.getAttribute('href') ?? '';
    let target = '';
    try {
      target = decodeURIComponent(href.slice(1));
    } catch {
      findings.push(`${label}: invalid fragment ${href}`);
      continue;
    }
    if (!target || !ids.has(target)) findings.push(`${label}: missing ${href} (${link.textContent ?? ''})`);
  }
  return findings;
}

describe('Curriculum publication checks', () => {
  it('renders safe inline prose, lists, and template-literal notation without HTML injection', () => {
    const host = document.createElement('div');
    host.append(inlineProse('**bold** and `code` and *emphasis* <img src=x onerror=alert(1)>'));
    expect(host.querySelector('strong')?.textContent).toBe('bold');
    expect(host.querySelector('code')?.textContent).toBe('code');
    expect(host.querySelector('em')?.textContent).toBe('emphasis');
    expect(host.querySelector('img')).toBeNull();
    expect(host.textContent).toContain('<img src=x onerror=alert(1)>');
    expect(host.textContent).not.toContain('**bold**');

    const list = proseBlocks('- **first**\n- `second`');
    expect(list.querySelectorAll('li')).toHaveLength(2);
    expect(list.querySelector('strong')?.textContent).toBe('first');
    expect(list.querySelector('code')?.textContent).toBe('second');

    const template = document.createElement('div');
    template.append(inlineProse('`` `Hello ${name}` ``'));
    expect(template.querySelector('code')?.textContent).toBe('`Hello ${name}`');

    const tagged = document.createElement('div');
    tagged.append(inlineProse(CH05_LESSONS[0]!.whatItIs));
    expect(Array.from(tagged.querySelectorAll('code'), (code) => code.textContent)).toContain('tag`Hello`');
    expect(tagged.textContent).toContain('templates (tag`Hello`)');
  });

  it('keeps raw markers and broken fragments out of the complete curriculum render', async () => {
    const findings: string[] = [];
    let lessonCount = 0;
    for (const chapter of CHAPTERS) {
      const lessons = await loadLessonsForChapter(chapter.id);
      const questions = getQuestionsByChapter(chapter.id);
      for (const lesson of lessons) {
        const linkedQuestions = questions.filter((question) => lesson.linkedQuestionIds.includes(question.id));
        const view = renderLessonPage(lesson, lessons, linkedQuestions, lesson.id);
        findings.push(...rawMarkerFindings(view, lesson.id));
        findings.push(...missingFragmentFindings(view, lesson.id));
        lessonCount += 1;
      }
      const chapterView = renderChapterReaderPage(chapter.slug, questions, lessons);
      findings.push(...rawMarkerFindings(chapterView, chapter.id));
      findings.push(...missingFragmentFindings(chapterView, chapter.id));
    }
    for (const question of QUESTIONS) {
      findings.push(...rawMarkerFindings(createQuestionCard(question), question.id));
    }
    expect(lessonCount).toBe(94);
    expect(findings).toEqual([]);
  }, 120_000);

  it('renders project and studio notation as safe prose in every interactive state', async () => {
    const findings: string[] = [];
    const projectView = renderProjectsPage();
    findings.push(...rawMarkerFindings(projectView, 'projects'));
    expect(projectView.querySelector('#P01 .callout-amber code')?.textContent).toContain('hidden');
    findings.push(...rawMarkerFindings(renderStudiosIndexPage(), 'studios-index'));

    for (const studio of await loadAllStudios()) {
      const view = renderStudioDetailPage(studio, studio.slug);
      findings.push(...rawMarkerFindings(view, studio.slug));
      findings.push(...missingFragmentFindings(view, studio.slug));
      for (const button of Array.from(view.querySelectorAll<HTMLButtonElement>('.hotspot-btn'))) {
        button.click();
        findings.push(...rawMarkerFindings(view, `${studio.slug} hotspot`));
      }
      const nextStage = view.querySelector<HTMLButtonElement>('.studio-stage-bar .btn-primary');
      for (let index = 0; index < studio.stages.length - 1 && nextStage; index += 1) {
        nextStage.click();
        findings.push(...rawMarkerFindings(view, `${studio.slug} stage ${index + 2}`));
      }
    }
    expect(findings).toEqual([]);
  }, 120_000);

  it('validates every authored lab variation and keeps experiment switching inert', () => {
    const labIds = new Set(LAB_SIMULATIONS.map((simulation) => simulation.id));
    const castIds = new Set(TRACE_CREW.map((member) => member.id));
    const variantIds = new Set<string>();
    let variantCount = 0;
    let frameCount = 0;

    for (const [simulationId, variants] of Object.entries(LAB_VARIANTS)) {
      expect(labIds.has(simulationId)).toBe(true);
      const base = getLabSimById(simulationId)!;
      for (const variant of variants) {
        variantCount += 1;
        expect(variantIds.has(variant.id)).toBe(false);
        variantIds.add(variant.id);
        expect(variant.label.length).toBeGreaterThan(0);
        expect(variant.description.length).toBeGreaterThan(0);
        expect(variant.frames.length).toBeGreaterThan(0);
        const code = variant.code ?? base.code;
        const lineCount = code.split('\n').length;
        for (const frame of variant.frames) {
          frameCount += 1;
          expect(frame.label.length).toBeGreaterThan(0);
          expect(frame.explanation.length).toBeGreaterThan(0);
          if (frame.activeLine) expect(frame.activeLine).toBeGreaterThanOrEqual(1);
          if (frame.activeLine) expect(frame.activeLine).toBeLessThanOrEqual(lineCount);
          if (frame.speaker) expect(castIds.has(frame.speaker)).toBe(true);
        }
      }
    }
    expect(variantCount).toBe(11);
    expect(frameCount).toBe(32);
    for (const ids of Object.values(LESSON_EXPERIMENTS)) {
      for (const id of ids) expect(labIds.has(id)).toBe(true);
    }

    const simulation = getLabSimById('LAB-VAR-MEM')!;
    const variant = simulation.variants![0]!;
    const player = createLabPlayer(simulation);
    const select = player.querySelector<HTMLSelectElement>('.lab-variant-select')!;
    select.value = variant.id;
    select.dispatchEvent(new Event('change'));
    expect(player.querySelector('.lab-code')?.textContent).toContain('sameCart.items');
    expect(player.querySelector('[data-inert-code="true"]')).not.toBeNull();
    expect(player.querySelector('textarea')).toBeNull();
    expect(player.textContent).toContain(`1 / ${variant.frames.length}`);
  });
});
