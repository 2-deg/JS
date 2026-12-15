import { createComicStrip, renderCastAvatar } from '../components/storyCast';
import { CHAPTER_STORYBOARDS, TRACE_CREW } from '../data/characters';
import { h } from '../utils/dom';

export function renderStoryPage(): HTMLElement {
  const boards = Object.values(CHAPTER_STORYBOARDS);

  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h('span', { className: 'eyebrow' }, 'Visual Storytelling Universe'),
        h('h1', null, 'Meet the Trace Crew'),
        h(
          'p',
          { className: 'lead' },
          'Ten recurring hand-drawn characters represent every major layer of JavaScript and the browser — paired with 18 chapter storyboards that explicitly mark where each metaphor stops being technically exact.'
        )
      )
    ),
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container stack-lg' },
        h(
          'div',
          { className: 'crew-grid' },
          ...TRACE_CREW.map((c) =>
            h(
              'article',
              { className: 'sheet stack-sm crew-card' },
              h(
                'div',
                { className: 'crew-card-head' },
                renderCastAvatar(c.id, 'aha', 68),
                h(
                  'div',
                  { className: 'stack-xs' },
                  h('span', { className: 'badge badge-core' }, `Introduced ${c.introducedIn}`),
                  h('h2', { className: 'crew-name' }, c.name),
                  h('span', { className: 'manifesto-desc' }, c.role)
                )
              ),
              h('p', { className: 'crew-quote' }, `“${c.tagline}”`),
              h('p', null, h('strong', null, 'Role: '), c.personality),
              h('p', null, h('strong', null, 'Metaphor: '), c.metaphor),
              h('p', { className: 'callout callout-amber crew-limit' }, h('strong', null, 'Metaphor stops here: '), c.analogyLimit),
              h('a', { href: `/chapters/${c.introducedIn.toLowerCase()}`, className: 'btn btn-sm' }, `See ${c.name} in ${c.introducedIn} →`)
            )
          )
        ),
        h(
          'section',
          { className: 'stack-md section-border section-tight' },
          h('h2', null, `All ${boards.length} Chapter Comic Storyboards`),
          ...boards.map((board) =>
            h(
              'div',
              { className: 'stack-xs' },
              createComicStrip(board),
              h('div', null, h('a', { href: `/chapters/${board.chapterId.toLowerCase()}`, className: 'btn btn-sm' }, `Open full ${board.chapterId} lesson →`))
            )
          )
        )
      )
    )
  );
}
