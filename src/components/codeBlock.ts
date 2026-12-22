import type { CodeLanguage, LineAnnotation, VerificationStatus } from '../types/schema';
import { h } from '../utils/dom';
import { renderHighlightedCode, tokenizeCodeByLines } from '../utils/highlight';
import { inlineProse } from '../utils/prose';

const VERIFICATION_LABELS: Record<VerificationStatus, { text: string; isVerified: boolean }> = {
  verified_node_v18_20_4: { text: 'Verified Node v18', isVerified: true },
  verified_node_v22: { text: 'Verified Node v22', isVerified: true },
  spec_reasoned_browser: { text: 'Spec-Reasoned Browser', isVerified: false },
  spec_reasoned_es2025: { text: 'Spec-Reasoned ES2025', isVerified: false },
  spec_reasoned_es2026: { text: 'Spec-Reasoned ES2026', isVerified: false },
  spec_reasoned_stage4: { text: 'Stage 4 Emerging', isVerified: false },
  spec_reasoned_stage3: { text: 'Stage 3 Proposal', isVerified: false },
  illustrative_pattern: { text: 'Illustrative Pattern', isVerified: false },
};

export interface CodeBlockOptions {
  code: string;
  language: CodeLanguage;
  label?: string;
  role?: 'minimal' | 'realistic' | 'alternative' | 'failure' | 'reference' | 'fix';
  runtimeLabel?: string;
  verification?: VerificationStatus;
  caption?: string;
  annotations?: LineAnnotation[];
  expectedOutput?: string;
  stateTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

function appendTokens(target: HTMLElement, tokens: Array<{ kind: string; text: string }>): void {
  if (tokens.length === 0) {
    target.appendChild(document.createTextNode(' '));
    return;
  }
  for (const tok of tokens) {
    if (tok.kind === 'plain') {
      target.appendChild(document.createTextNode(tok.text));
    } else {
      const span = document.createElement('span');
      span.className = `tok-${tok.kind}`;
      span.textContent = tok.text;
      target.appendChild(span);
    }
  }
}

export function createCodeBlock(opts: CodeBlockOptions): HTMLElement {
  const statusRegion = h('span', { className: 'sr-only', 'aria-live': 'polite' });
  const copyBtn = h(
    'button',
    {
      type: 'button',
      className: 'code-copy-btn',
      'aria-label': opts.label ? `Copy code: ${opts.label}` : 'Copy code snippet',
      onClick: async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(opts.code);
            copyBtn.textContent = 'Copied';
            statusRegion.textContent = 'Code copied to clipboard.';
          } else {
            copyBtn.textContent = 'Select manually';
            statusRegion.textContent = 'Clipboard API unavailable; select code manually.';
          }
        } catch {
          copyBtn.textContent = 'Copy unavailable';
          statusRegion.textContent = 'Clipboard permission denied.';
        }
        window.setTimeout(() => {
          copyBtn.textContent = 'Copy';
          statusRegion.textContent = '';
        }, 1800);
      },
    },
    'Copy'
  );

  const leftItems: HTMLElement[] = [];
  if (opts.label) {
    const roleClass =
      opts.role === 'failure'
        ? 'code-role code-role-failure'
        : opts.role === 'fix'
          ? 'code-role code-role-fix'
          : 'code-role';
    leftItems.push(h('span', { className: roleClass }, inlineProse(opts.label)));
  }
  leftItems.push(h('span', { className: 'code-badge-dark' }, opts.language.toUpperCase()));
  if (opts.runtimeLabel) {
    leftItems.push(h('span', { className: 'code-badge-dark' }, opts.runtimeLabel));
  }
  if (opts.verification) {
    const meta = VERIFICATION_LABELS[opts.verification];
    leftItems.push(
      h(
        'span',
        { className: `code-badge-dark ${meta.isVerified ? 'code-badge-verified' : 'code-badge-spec'}` },
        meta.text
      )
    );
  }

  const header = h(
    'div',
    { className: 'code-header' },
    h('div', { className: 'code-header-left' }, ...leftItems),
    h('div', { className: 'row-wrap' }, h('span', { className: 'code-badge-dark' }, 'Inert'), copyBtn, statusRegion)
  );

  const annotations = opts.annotations && opts.annotations.length > 0
    ? [...opts.annotations].sort((a, b) => a.line - b.line)
    : [];

  // Legacy compact inert snippet (no line annotations)
  if (annotations.length === 0) {
    const pre = h('pre', { className: 'code-pre', tabindex: 0 }, renderHighlightedCode(opts.code, opts.language));
    return h(
      'div',
      { className: 'code-block', 'data-inert-code': 'true' },
      header,
      pre,
      opts.expectedOutput
        ? h('div', { className: 'code-output' }, h('span', { className: 'code-output-label' }, 'Expected output: '), h('code', null, opts.expectedOutput))
        : null,
      opts.caption ? h('div', { className: 'code-caption' }, inlineProse(opts.caption)) : null
    );
  }

  // Interactive line-by-line annotated viewer (100% inert DOM text — zero execution)
  const annByLine = new Map<number, LineAnnotation>();
  for (const ann of annotations) annByLine.set(ann.line, ann);
  const tokenizedLines = tokenizeCodeByLines(opts.code, opts.language);

  let activeIdx = 0;
  let showAll = false;
  const lineBtns = new Map<number, HTMLButtonElement>();
  const lineRows = new Map<number, HTMLElement>();

  const detailHost = h('div', { className: 'code-ann-panel', 'aria-live': 'polite' });
  const allNotesHost = h('div', { className: 'code-ann-list', hidden: true });
  const showAllBtn = h(
    'button',
    {
      type: 'button',
      className: 'code-ann-ctrl',
      'aria-pressed': 'false',
      onClick: () => {
        showAll = !showAll;
        showAllBtn.setAttribute('aria-pressed', String(showAll));
        showAllBtn.textContent = showAll ? 'Hide all notes' : 'All line notes';
        allNotesHost.hidden = !showAll;
      },
    },
    'All line notes'
  );

  const syncSelection = (idx: number) => {
    activeIdx = (idx + annotations.length) % annotations.length;
    const current = annotations[activeIdx]!;

    for (const [lineNo, btn] of lineBtns.entries()) {
      const isActive = lineNo === current.line;
      btn.setAttribute('aria-pressed', String(isActive));
      lineRows.get(lineNo)?.classList.toggle('is-active', isActive);
    }

    detailHost.replaceChildren(
      h(
        'div',
        { className: 'code-ann-panel-head' },
        h('span', { className: 'code-ann-line-tag' }, `Line ${current.line}`),
        h('span', { className: 'code-ann-step' }, `${activeIdx + 1} / ${annotations.length} explained`),
        h(
          'div',
          { className: 'row-wrap' },
          h(
            'button',
            {
              type: 'button',
              className: 'code-ann-ctrl',
              'aria-label': 'Previous annotated line',
              onClick: () => syncSelection(activeIdx - 1),
            },
            '← Prev'
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'code-ann-ctrl',
              'aria-label': 'Next annotated line',
              onClick: () => syncSelection(activeIdx + 1),
            },
            'Next →'
          ),
          showAllBtn
        )
      ),
      h('p', { className: 'code-ann-note' }, inlineProse(current.note)),
      ...(current.stateDelta
        ? [h('div', { className: 'code-ann-delta' }, h('strong', null, 'State: '), h('code', null, current.stateDelta))]
        : [])
    );
  };

  const codeBody = h('div', { className: 'code-lines', role: 'group', 'aria-label': 'Annotated code lines' });
  tokenizedLines.forEach((toks, i) => {
    const lineNo = i + 1;
    const ann = annByLine.get(lineNo);
    const codeSpan = h('span', { className: 'code-line-text' });
    appendTokens(codeSpan, toks);

    if (ann) {
      const idx = annotations.findIndex((a) => a.line === lineNo);
      const numBtn = h(
        'button',
        {
          type: 'button',
          className: 'code-line-num is-annotated',
          'aria-label': `Explain line ${lineNo}`,
          'aria-pressed': 'false',
          onClick: () => syncSelection(idx),
        },
        String(lineNo)
      ) as HTMLButtonElement;
      const row = h('div', { className: 'code-line-row is-annotated-row' }, numBtn, codeSpan);
      row.addEventListener('click', () => syncSelection(idx));
      lineBtns.set(lineNo, numBtn);
      lineRows.set(lineNo, row);
      codeBody.appendChild(row);
    } else {
      codeBody.appendChild(
        h('div', { className: 'code-line-row' }, h('span', { className: 'code-line-num', 'aria-hidden': 'true' }, String(lineNo)), codeSpan)
      );
    }
  });

  // Populate progressive "All line notes" view
  allNotesHost.append(
    ...annotations.map((ann, idx) =>
      h(
        'button',
        {
          type: 'button',
          className: 'code-ann-list-item',
          onClick: () => syncSelection(idx),
        },
        h('span', { className: 'code-ann-line-tag' }, `L${ann.line}`),
        h('span', { className: 'code-ann-list-text' }, inlineProse(ann.note))
      )
    )
  );

  syncSelection(0);

  return h(
    'div',
    { className: 'code-block code-block-annotated', 'data-inert-code': 'true', 'data-annotated': 'true' },
    header,
    h('div', { className: 'code-pre code-pre-lines', tabindex: 0 }, h('code', { className: `language-${opts.language}` }, codeBody)),
    detailHost,
    allNotesHost,
    opts.expectedOutput
      ? h('div', { className: 'code-output' }, h('span', { className: 'code-output-label' }, 'Expected output: '), h('code', null, opts.expectedOutput))
      : null,
    opts.stateTable
      ? h(
          'details',
          { className: 'code-state-details' },
          h('summary', null, inlineProse(`Variable state trace: ${opts.stateTable.caption}`)),
          h(
            'div',
            { className: 'table-wrap' },
            h(
              'table',
              { className: 'data-table' },
              h('thead', null, h('tr', null, ...opts.stateTable.headers.map((hd) => h('th', null, inlineProse(hd))))),
              h('tbody', null, ...opts.stateTable.rows.map((r) => h('tr', null, ...r.map((cell) => h('td', null, inlineProse(cell))))))
            )
          )
        )
      : null,
    opts.caption ? h('div', { className: 'code-caption' }, inlineProse(opts.caption)) : null
  );
}

export function createVerificationBadge(status: VerificationStatus): HTMLElement {
  const meta = VERIFICATION_LABELS[status];
  return h('span', { className: `badge ${meta.isVerified ? 'badge-verified' : 'badge-spec'}` }, meta.text);
}
