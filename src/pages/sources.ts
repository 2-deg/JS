import { BOOK_AUDIT, DISAGREEMENTS, RESEARCH_META, SOURCES, STANDARDS_AUDIT, UNVERIFIED_LEADS } from '../data/sources';
import { h } from '../utils/dom';

export function renderSourcesPage(): HTMLElement {
  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h('span', { className: 'eyebrow' }, `Research Audit · ${RESEARCH_META.documentId}`),
        h('h1', null, 'Sources, Standards & Audit'),
        h(
          'p',
          { className: 'lead' },
          `Primary standard: ${RESEARCH_META.primaryStandard}. Research baseline dated ${RESEARCH_META.researchDate}. Verification distinguishes empirically executed Node.js snippets from spec-reasoned predictions.`
        )
      )
    ),
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container stack-lg' },
        // Verification Ledger Callout
        h(
          'div',
          { className: 'grid-2' },
          h(
            'div',
            { className: 'callout callout-teal' },
            h('span', { className: 'callout-title' }, 'Empirically Verified Snippets'),
            h('p', null, RESEARCH_META.verificationEnv)
          ),
          h(
            'div',
            { className: 'callout callout-amber' },
            h('span', { className: 'callout-title' }, 'Server Runtime Baseline'),
            h('p', null, RESEARCH_META.nodeLtsNote)
          )
        ),
        // ES2025 / ES2026 / Stage 4 / Stage 3 Audit
        h(
          'section',
          { className: 'stack-sm' },
          h('h2', null, 'ECMAScript 2025 / 2026 & TC39 Proposals Audit'),
          h(
            'div',
            { className: 'table-wrap' },
            h(
              'table',
              { className: 'data-table' },
              h('caption', null, 'Status as of December 2026'),
              h('thead', null, h('tr', null, h('th', null, 'Feature'), h('th', null, 'Status'), h('th', null, 'Edition'), h('th', null, 'Chapter'), h('th', null, 'Notes'))),
              h(
                'tbody',
                null,
                ...STANDARDS_AUDIT.map((row) =>
                  h(
                    'tr',
                    null,
                    h('td', null, h('strong', null, row.feature)),
                    h('td', null, h('span', { className: row.status === 'Standardized' ? 'badge badge-verified' : 'badge badge-spec' }, row.status)),
                    h('td', null, row.edition),
                    h('td', null, h('a', { href: `/chapters/${row.chapterId.toLowerCase()}`, className: 'badge badge-core' }, row.chapterId)),
                    h('td', null, row.notes)
                  )
                )
              )
            )
          )
        ),
        // Classic Book Audit
        h(
          'section',
          { className: 'stack-sm' },
          h('h2', null, 'Classic Book Edition Audit'),
          h(
            'div',
            { className: 'table-wrap' },
            h(
              'table',
              { className: 'data-table' },
              h('caption', null, 'Enduring concepts vs outdated advice retired in this curriculum'),
              h('thead', null, h('tr', null, h('th', null, 'Title & Edition'), h('th', null, 'Author'), h('th', null, 'Enduring Value'), h('th', null, 'Retired / Supplemented Advice'))),
              h(
                'tbody',
                null,
                ...BOOK_AUDIT.map((b) =>
                  h(
                    'tr',
                    null,
                    h('td', null, h('strong', null, `${b.title} (${b.edition}, ${b.year})`)),
                    h('td', null, b.author),
                    h('td', null, b.enduringValue),
                    h('td', null, b.retiredAdvice)
                  )
                )
              )
            )
          )
        ),
        // Disagreements & Resolutions
        h(
          'section',
          { className: 'stack-sm' },
          h('h2', null, 'Documented Source Disagreements & Resolutions'),
          ...DISAGREEMENTS.map((d) =>
            h('div', { className: 'sheet stack-sm' }, h('h3', null, d.topic), h('p', null, h('strong', null, 'Positions: '), d.positions), h('p', null, h('strong', null, 'Curriculum resolution: '), d.resolution))
          )
        ),
        // Deduplicated Bibliography
        h(
          'section',
          { className: 'stack-sm' },
          h('h2', null, `Deduplicated Bibliography (${SOURCES.length} Sources)`),
          h(
            'div',
            { className: 'table-wrap' },
            h(
              'table',
              { className: 'data-table' },
              h('thead', null, h('tr', null, h('th', null, 'ID'), h('th', null, 'Source'), h('th', null, 'Category'), h('th', null, 'Notes'))),
              h(
                'tbody',
                null,
                ...SOURCES.map((s) =>
                  h(
                    'tr',
                    { id: s.id },
                    h('td', null, h('code', null, s.id)),
                    h(
                      'td',
                      null,
                      s.url
                        ? h('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, h('strong', null, s.title))
                        : h('strong', null, s.title),
                      h('div', { className: 'manifesto-desc' }, s.authors)
                    ),
                    h('td', null, h('span', { className: 'badge' }, s.category)),
                    h('td', null, s.notes)
                  )
                )
              )
            )
          )
        ),
        // Unverified Leads
        h(
          'section',
          { className: 'callout callout-amber' },
          h('span', { className: 'callout-title' }, 'Unverified Leads (Not Claimed as Read in Full)'),
          h('ul', null, ...UNVERIFIED_LEADS.map((lead) => h('li', null, lead)))
        )
      )
    )
  );
}
