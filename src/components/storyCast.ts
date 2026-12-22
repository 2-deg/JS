import { CAST_BY_ID } from '../data/characters';
import type { CastId, ChapterStoryboard, ComicPanel } from '../types/schema';
import { h, svgEl } from '../utils/dom';
import { inlineProse } from '../utils/prose';

function drawCharacterGlyph(id: CastId, mood: ComicPanel['mood']): SVGElement {
  const g = svgEl('g', { class: `crew-glyph crew-${id}` });
  // Base head/body silhouette per recurring Trace Crew character
  switch (id) {
    case 'pip':
      g.append(
        svgEl('circle', { cx: 36, cy: 25, r: 13, class: 'crew-stroke crew-fill-paper' }),
        // Spectacles
        svgEl('circle', { cx: 31, cy: 24, r: 4, class: 'crew-stroke' }),
        svgEl('circle', { cx: 41, cy: 24, r: 4, class: 'crew-stroke' }),
        svgEl('line', { x1: 35, y1: 24, x2: 37, y2: 24, class: 'crew-stroke' }),
        // Stick body + scarf
        svgEl('path', { d: 'M36 38 L36 62 M22 48 L36 43 L50 47 M26 76 L36 62 L46 76', class: 'crew-stroke' }),
        // Notebook
        svgEl('rect', { x: 47, y: 40, width: 12, height: 15, rx: 2, class: 'crew-stroke crew-fill-accent' })
      );
      break;
    case 'vee':
      g.append(
        svgEl('rect', { x: 18, y: 14, width: 36, height: 34, rx: 8, class: 'crew-stroke crew-fill-accent' }),
        svgEl('circle', { cx: 29, cy: 28, r: 3.2, class: 'crew-dot' }),
        svgEl('circle', { cx: 43, cy: 28, r: 3.2, class: 'crew-dot' }),
        svgEl('path', { d: 'M36 14 L36 6 M30 6 L42 6', class: 'crew-stroke' }),
        svgEl('path', { d: 'M24 48 L22 72 M48 48 L50 72 M14 54 L18 36 M58 54 L54 36', class: 'crew-stroke' })
      );
      break;
    case 'browsera':
      g.append(
        svgEl('rect', { x: 14, y: 16, width: 44, height: 34, rx: 5, class: 'crew-stroke crew-fill-paper' }),
        svgEl('line', { x1: 14, y1: 26, x2: 58, y2: 26, class: 'crew-stroke' }),
        svgEl('circle', { cx: 21, cy: 21, r: 2, class: 'crew-dot' }),
        svgEl('circle', { cx: 28, cy: 21, r: 2, class: 'crew-dot' }),
        svgEl('rect', { x: 22, y: 32, width: 28, height: 11, rx: 2, class: 'crew-stroke crew-fill-teal' }),
        svgEl('path', { d: 'M24 50 L24 72 M48 50 L48 72', class: 'crew-stroke' })
      );
      break;
    case 'stack':
      g.append(
        svgEl('rect', { x: 18, y: 56, width: 36, height: 8, rx: 3, class: 'crew-stroke crew-fill-paper' }),
        svgEl('rect', { x: 16, y: 45, width: 40, height: 8, rx: 3, class: 'crew-stroke crew-fill-accent' }),
        svgEl('rect', { x: 20, y: 34, width: 32, height: 8, rx: 3, class: 'crew-stroke crew-fill-amber' }),
        svgEl('rect', { x: 24, y: 22, width: 24, height: 8, rx: 3, class: 'crew-stroke crew-fill-teal' }),
        svgEl('path', { d: 'M36 9 L36 18 M31 14 L36 19 L41 14', class: 'crew-stroke' })
      );
      break;
    case 'heap':
      g.append(
        svgEl('rect', { x: 16, y: 16, width: 40, height: 50, rx: 4, class: 'crew-stroke crew-fill-paper' }),
        svgEl('line', { x1: 16, y1: 33, x2: 56, y2: 33, class: 'crew-stroke' }),
        svgEl('line', { x1: 16, y1: 50, x2: 56, y2: 50, class: 'crew-stroke' }),
        svgEl('rect', { x: 30, y: 22, width: 12, height: 4, rx: 1, class: 'crew-stroke crew-fill-accent' }),
        svgEl('rect', { x: 30, y: 39, width: 12, height: 4, rx: 1, class: 'crew-stroke crew-fill-amber' }),
        svgEl('rect', { x: 30, y: 56, width: 12, height: 4, rx: 1, class: 'crew-stroke crew-fill-teal' })
      );
      break;
    case 'looper':
      g.append(
        svgEl('path', { d: 'M36 16 A20 20 0 1 1 17 42', class: 'crew-stroke' }),
        svgEl('path', { d: 'M12 40 L17 45 L23 39', class: 'crew-stroke' }),
        svgEl('circle', { cx: 36, cy: 36, r: 9, class: 'crew-stroke crew-fill-amber' }),
        svgEl('path', { d: 'M28 60 L36 52 L44 60 L36 66 Z', class: 'crew-stroke crew-fill-accent' })
      );
      break;
    case 'courier':
      g.append(
        svgEl('polygon', { points: '12,38 58,20 42,56 33,41', class: 'crew-stroke crew-fill-teal' }),
        svgEl('path', { d: 'M14 54 L28 46 M22 64 L36 54', class: 'crew-stroke' })
      );
      break;
    case 'vault':
      g.append(
        svgEl('path', { d: 'M24 68 L28 24 L44 24 L48 68 Z', class: 'crew-stroke crew-fill-paper' }),
        svgEl('rect', { x: 26, y: 14, width: 20, height: 10, rx: 2, class: 'crew-stroke crew-fill-amber' }),
        svgEl('path', { d: 'M14 19 L23 19 M49 19 L58 19 M18 68 L54 68', class: 'crew-stroke' })
      );
      break;
    case 'sweeper':
      g.append(
        svgEl('circle', { cx: 36, cy: 24, r: 10, class: 'crew-stroke crew-fill-teal' }),
        svgEl('path', { d: 'M36 34 L36 60 M24 44 L48 44', class: 'crew-stroke' }),
        svgEl('path', { d: 'M46 28 L56 64 M48 64 L62 60 L58 72 L45 72 Z', class: 'crew-stroke crew-fill-amber' })
      );
      break;
    case 'arbor':
      g.append(
        svgEl('path', { d: 'M36 68 L36 34 M36 46 L22 34 M36 42 L50 30', class: 'crew-stroke' }),
        svgEl('circle', { cx: 36, cy: 22, r: 10, class: 'crew-stroke crew-fill-teal' }),
        svgEl('circle', { cx: 20, cy: 30, r: 7, class: 'crew-stroke crew-fill-accent' }),
        svgEl('circle', { cx: 52, cy: 26, r: 7, class: 'crew-stroke crew-fill-amber' })
      );
      break;
  }

  // Expressive mood cue badge
  if (mood === 'warn') {
    g.append(svgEl('text', { x: 56, y: 16, class: 'crew-mood' }, '!'));
  } else if (mood === 'curious') {
    g.append(svgEl('text', { x: 55, y: 16, class: 'crew-mood' }, '?'));
  } else if (mood === 'aha' || mood === 'celebrate') {
    g.append(svgEl('text', { x: 54, y: 16, class: 'crew-mood' }, '★'));
  }
  return g;
}

export function renderCastAvatar(id: CastId, mood: ComicPanel['mood'] = 'calm', size = 64): SVGElement {
  const char = CAST_BY_ID[id];
  const svg = svgEl(
    'svg',
    {
      viewBox: '0 0 72 80',
      width: size,
      height: Math.round((size * 80) / 72),
      role: 'img',
      class: 'crew-avatar',
    },
    svgEl('title', null, `${char.name} — ${char.role}`),
    drawCharacterGlyph(id, mood)
  );
  return svg;
}

export function createComicStrip(board: ChapterStoryboard): HTMLElement {
  return h(
    'section',
    { className: 'comic-strip', 'aria-label': `Visual story: ${board.title}` },
    h(
      'div',
      { className: 'comic-head' },
      h('span', { className: 'eyebrow' }, `Visual Storyboard · ${board.chapterId}`),
      h('h3', null, inlineProse(board.title))
    ),
    h(
      'div',
      { className: 'comic-grid' },
      ...board.panels.map((panel, i) => {
        const actor = CAST_BY_ID[panel.speaker];
        return h(
          'article',
          { className: 'comic-panel' },
          h(
            'div',
            { className: 'comic-panel-top' },
            h('span', { className: 'badge' }, `${i + 1}`),
            h('span', { className: 'comic-speaker' }, `${actor.name} · ${actor.role}`)
          ),
          h(
            'div',
            { className: 'comic-scene' },
            renderCastAvatar(panel.speaker, panel.mood, 64),
          h('blockquote', { className: 'speech-bubble' }, inlineProse(panel.speech))
        ),
        h('p', { className: 'comic-caption' }, inlineProse(panel.caption))
        );
      })
    ),
    h(
      'p',
      { className: 'comic-boundary' },
      h('strong', null, 'Where this story stops: '),
      inlineProse(board.boundaryNote)
    )
  );
}
