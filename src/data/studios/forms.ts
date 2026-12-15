import type { EngineeringStudio } from '../../types/schema';

export const FORMS_STUDIO: EngineeringStudio = {
  id: 'ST-08',
  slug: 'forms',
  title: 'Multi-Step Accessible Online Form Studio',
  inspiredBy: 'Government / banking / onboarding wizards (original educational reconstruction)',
  category: 'Forms & Accessibility',
  readingMinutes: 7,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (Constraint Validation API, FormData, sessionStorage, WAI-ARIA error summaries, CSRF tokens). Not proprietary application source code.',
  overview: 'Multi-step forms cause more real-world frustration and lost conversions than almost any UI component. Trace how native Constraint Validation, FormData, safe draft persistence, focus-to-error summaries, and server CSRF checks deliver bulletproof accessibility and resilience.',
  relatedChapters: ['CH02', 'CH05', 'CH09', 'CH11', 'CH14'],
  relatedLessons: ['LES-02-07', 'LES-05-01', 'LES-09-01', 'LES-11-02', 'LES-14-01'],
  extraDiagramIds: ['DIAG-ST08-FORMS'],
  hotspots: [
    {
      id: 'hs-fm-step',
      region: 'Header / URL',
      label: 'Step Progress Bar (<ol> + aria-current)',
      summary: 'Shows "Step 2 of 4: Delivery" with real text, aria-current="step", and navigable completed steps.',
      jsApi: 'aria-current="step", History.replaceState(?step=2)',
      events: 'click on completed step buttons, popstate',
      network: 'Optional per-step draft validation against server',
      failure: 'Never allow skipping required earlier steps via URL tampering alone.',
      security: 'Server validates the complete multi-step payload before accepting final submission.',
      relatedLessons: ['LES-09-01'],
    },
    {
      id: 'hs-fm-summary',
      region: 'Async Status / Toast',
      label: 'Focus-to-Error Summary Alert',
      summary: 'On invalid submit, focuses a top role="alert" summary listing clickable anchors straight to every failing field.',
      jsApi: 'HTMLElement.focus(), aria-invalid, aria-describedby',
      events: 'submit (preventDefault only when invalid or JS submit)',
      network: 'Maps HTTP 422 field errors directly onto matching control IDs',
      failure: 'Keep all user-typed values intact after validation or server errors — never wipe the form!',
      security: 'Display server field errors via textContent only.',
      relatedLessons: ['LES-09-01', 'LES-14-01'],
    },
    {
      id: 'hs-fm-fields',
      region: 'Primary View',
      label: 'Native Controls & Constraint Validation',
      summary: 'Leverages <label for>, autocomplete, inputmode, and form.checkValidity() / validity flags before writing custom rules.',
      jsApi: 'FormData(form), HTMLInputElement.validity, setCustomValidity()',
      events: 'blur, input (clear stale errors immediately), submit',
      network: 'Never send card CVV or passwords to draft autosave',
      failure: 'Call setCustomValidity("") whenever value changes so a field never stays permanently invalid.',
      security: 'Include autocomplete="off" on one-time secrets; enforce CSRF token + SameSite cookies.',
      relatedLessons: ['LES-09-01', 'LES-11-02'],
    },
    {
      id: 'hs-fm-draft',
      region: 'Background / Network',
      label: 'Allowlisted Safe Draft Storage',
      summary: 'Saves ONLY non-sensitive fields (name, city, notes) to sessionStorage inside try/catch, clearing immediately on final submit.',
      jsApi: 'sessionStorage.setItem(), JSON.stringify(), allowlist filter',
      events: 'input (debounced 400ms), submit success',
      network: 'Final POST includes CSRF token + Idempotency-Key',
      failure: 'If storage quota fails or privacy mode blocks it, continue smoothly in memory.',
      security: 'Explicit allowlist guarantees passwords, OTPs, PANs, or CVVs never touch web storage!',
      relatedLessons: ['LES-11-02', 'LES-14-01'],
    },
  ],
  stages: [
    { order: 1, title: 'Extract Structured FormData', actor: 'JS Runtime', summary: 'Use new FormData(form) to read named controls cleanly without querying dozens of fragile input selectors.', jsConcepts: 'FormData, entries(), Object.fromEntries()', relatedLessons: ['LES-09-01'] },
    { order: 2, title: 'Run Native Constraint Validation', actor: 'Browser', summary: 'Inspect validity.valueMissing, typeMismatch, and patternMismatch; attach human-readable messages via setCustomValidity().', jsConcepts: 'Constraint Validation API, novalidate for custom summary UX', relatedLessons: ['LES-09-01'] },
    { order: 3, title: 'Move Focus to Error Summary', actor: 'User', summary: 'Call summary.focus() (tabindex="-1") with links pointing to each invalid input so screen-reader and keyboard users immediately see what needs fixing.', jsConcepts: 'aria-invalid, aria-describedby, focus management', relatedLessons: ['LES-09-01'] },
    { order: 4, title: 'Persist Non-Secret Drafts Only', actor: 'Storage', summary: 'Filter strictly through a SAFE_DRAFT_KEYS allowlist before saving to sessionStorage inside try/catch.', jsConcepts: 'sessionStorage, allowlisting, try/catch', relatedLessons: ['LES-11-02'] },
    { order: 5, title: 'Submit Authoritatively with CSRF & Idempotency', actor: 'Server', summary: 'Disable submit button while in-flight, include CSRF token + Idempotency-Key, and map HTTP 422 field errors cleanly back to fields.', jsConcepts: 'fetch POST, HTTP 422 mapping, duplicate-submit guard', relatedLessons: ['LES-10-02', 'LES-14-01'] },
  ],
  examples: [
    {
      id: 'EX-ST08-A',
      label: 'Allowlisted Safe Draft Filter (Blocks Secrets from Storage)',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Form Draft Helper (Illustrative)',
      verification: 'verified_node_v22',
      code: `const SAFE_DRAFT_KEYS = new Set(['fullName', 'email', 'city', 'deliveryNote']);

function pickSafeDraft(formEntries) {
  const draft = Object.create(null);
  for (const [key, value] of formEntries) {
    if (SAFE_DRAFT_KEYS.has(key) && typeof value === 'string') {
      draft[key] = value.slice(0, 500);
    }
  }
  return draft;
}

const sample = [['fullName', 'Asha'], ['password', 'secret!'], ['cvv', '999'], ['city', 'Delhi']];
console.log(pickSafeDraft(sample));`,
      expectedOutput: "[Object: null prototype] { fullName: 'Asha', city: 'Delhi' }",
      caption: 'Default-deny allowlisting guarantees newly added secret inputs are never accidentally saved to sessionStorage.',
      annotations: [
        { line: 1, note: 'Explicit allowlist beats denylists — any future field like "otp" is excluded automatically.' },
        { line: 4, note: 'Object.create(null) avoids prototype key collisions during dynamic property assignment.' },
        { line: 7, note: 'Cap string lengths to guard against accidental huge pastes blowing storage quotas.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'User leaves invalid field then fixes it', impact: 'Stale error blocks submit forever', recovery: 'Clear field error and call setCustomValidity("") on every input event.' },
    { scenario: 'Double-clicking Submit on slow 3G', impact: 'Creates two duplicate applications', recovery: 'Track in-flight lock + send server Idempotency-Key.' },
    { scenario: 'Sensitive password saved in draft object', impact: 'Exposed on shared devices or XSS', recovery: 'Use strict SAFE_DRAFT_KEYS allowlist and clear draft on completion.' },
  ],
  alternatives: [
    'Multi-page classic HTML <form method="POST"> steps — simplest, zero-JS resilient, native browser history!',
    'Browser autofill + single-page accessible form when total field count is under ~8 inputs.',
  ],
  accessibilityNotes: [
    'Pair every input with a visible <label for> (placeholders vanish as you type!).',
    'Never disable Next/Submit silently without explaining which fields still fail validation.',
  ],
  performanceNotes: [
    'Debounce sessionStorage writes (300–500ms) so typing never serializes JSON on every keystroke.',
  ],
  securityNotes: [
    'Client validation is strictly UX convenience; server MUST re-validate every rule and type.',
    'Use anti-CSRF tokens (or SameSite=Lax/Strict + custom header) on all state-changing endpoints.',
  ],
  exercises: [
    'Add a per-step validation map checking step 1 fields before advancing to step 2.',
    'Explain why typeof value === "string" matters when FormData contains a File object.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-W3C', 'SRC-OWASP-DOMXSS', 'SRC-MDN'],
};
