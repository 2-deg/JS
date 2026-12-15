import type { CodeLanguage, VerificationStatus } from '../types/schema';
import { h } from '../utils/dom';
import { renderHighlightedCode } from '../utils/highlight';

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
    leftItems.push(h('span', { className: roleClass }, opts.label));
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

  const pre = h('pre', { className: 'code-pre', tabindex: 0 }, renderHighlightedCode(opts.code, opts.language));

  return h(
    'div',
    { className: 'code-block', 'data-inert-code': 'true' },
    h(
      'div',
      { className: 'code-header' },
      h('div', { className: 'code-header-left' }, ...leftItems),
      h('div', { className: 'row-wrap' }, h('span', { className: 'code-badge-dark' }, 'Inert'), copyBtn, statusRegion)
    ),
    pre,
    opts.caption ? h('div', { className: 'code-caption' }, opts.caption) : null
  );
}

export function createVerificationBadge(status: VerificationStatus): HTMLElement {
  const meta = VERIFICATION_LABELS[status];
  return h('span', { className: `badge ${meta.isVerified ? 'badge-verified' : 'badge-spec'}` }, meta.text);
}
