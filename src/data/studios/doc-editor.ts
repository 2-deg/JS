import type { EngineeringStudio } from '../../types/schema';

export const DOC_EDITOR_STUDIO: EngineeringStudio = {
  id: 'ST-15',
  slug: 'doc-editor',
  title: 'Online Document Editor (Undo/Redo & Collab) Studio',
  inspiredBy: 'Google Docs / Notion-style editors (original educational reconstruction)',
  category: 'State & Data Structures',
  readingMinutes: 8,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (immutable history stacks, Selection/Range API, OT/CRDT conceptual overview, debounced autosave, version conflicts). Not proprietary Google Docs/Notion source code.',
  overview: 'Browser document editors push JavaScript state design to its limits: undo/redo history must stay instant and predictable, autosave must survive dropped connections without overwriting another tab’s edits, and pasting untrusted web HTML must never inject scripts.',
  relatedChapters: ['CH05', 'CH06', 'CH08', 'CH11', 'CH14'],
  relatedLessons: ['LES-05-01', 'LES-06-02', 'LES-08-02', 'LES-11-02', 'LES-14-01'],
  extraDiagramIds: ['DIAG-ST15-DOC'],
  hotspots: [
    {
      id: 'hs-doc-toolbar',
      region: 'Action Bar',
      label: 'Formatting Toolbar & Undo/Redo Controls',
      summary: 'Exposes explicit aria-disabled Undo/Redo buttons bound to Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z mirroring immutable past/future stacks.',
      jsApi: 'Immutable history stacks, aria-pressed, preventDefault shortcuts',
      events: 'click, keydown (respect Mac metaKey vs Win/Linux ctrlKey)',
      network: 'Pure local state transition — instant 0ms response!',
      failure: 'Cap history length (e.g., 200 snapshots) so huge documents never exhaust RAM.',
      security: 'Sanitize toolbar-inserted links strictly allowing https:/http: schemes only.',
      relatedLessons: ['LES-06-02'],
    },
    {
      id: 'hs-doc-canvas',
      region: 'Primary View',
      label: 'Safe Text/Block Editing Surface',
      summary: 'Tracks caret/selection ranges and handles paste events by extracting plain text or allowlisted formatting blocks — stripping <script>/onerror attributes completely.',
      jsApi: 'Selection & Range API, ClipboardEvent.clipboardData',
      events: 'input, beforeinput, paste, compositionstart/end',
      network: 'Debounced versioned save batches bursts of typing',
      failure: 'Do NOT push every single keystroke mid-IME composition onto the undo stack.',
      security: 'Pasting untrusted HTML directly into contenteditable is a classic DOM XSS vector — always sanitize!',
      relatedLessons: ['LES-05-01', 'LES-14-01'],
    },
    {
      id: 'hs-doc-save',
      region: 'Header / URL',
      label: 'Conflict-Aware Autosave Badge',
      summary: 'Shows Saving… / Saved locally / Synced v14 / Conflict detected clearly so users never wonder if closing the tab loses work.',
      jsApi: 'IndexedDB backup + HTTP If-Match / version check',
      events: 'debounced input (600ms), beforeunload warning if dirty, pagehide flush',
      network: 'PATCH /api/docs/:id { baseVersion, text } → 200 v15 | 409 Conflict',
      failure: 'On HTTP 409 (another tab edited first!), never silently overwrite — offer merge/copy!',
      security: 'Authorize every PATCH against document ACL server-side.',
      relatedLessons: ['LES-11-02', 'LES-10-02'],
    },
    {
      id: 'hs-doc-collab',
      region: 'Background / Network',
      label: 'Conceptual OT / CRDT Sync Layer',
      summary: 'Compares optimistic version numbers (single author) vs Operational Transformation / CRDTs (true concurrent multi-cursor editing).',
      jsApi: 'WebSocket delta stream + causal ordering concepts',
      events: 'remote ops merged preserving local caret position',
      network: 'Binary/JSON op frames with clientId + logical clock',
      failure: 'Buffer local ops offline and replay/merge upon reconnect.',
      security: 'Validate every remote operation structurally before applying.',
      relatedLessons: ['LES-06-02'],
    },
  ],
  stages: [
    { order: 1, title: 'Separate Document State From History', actor: 'JS Runtime', summary: 'Model { past: [], present, future: [] } purely — making a new edit appends present to past, updates present, and clears future cleanly.', jsConcepts: 'Immutable stacks, pure reducer functions', relatedLessons: ['LES-06-02'] },
    { order: 2, title: 'Coalesce Rapid Typing & Guard IME', actor: 'User', summary: 'Group bursts of characters within ~500ms into one logical undo entry (and wait until compositionend) so Undo restores words rather than single strokes.', jsConcepts: 'compositionstart/end, debounced coalescing', relatedLessons: ['LES-05-01'] },
    { order: 3, title: 'Sanitize Clipboard Paste Strictly', actor: 'Browser', summary: 'Intercept paste events and read clipboardData.getData("text/plain") (or allowlist minimal block tags only) so pasted markup cannot execute code.', jsConcepts: 'Clipboard API, DOM XSS defense', relatedLessons: ['LES-14-01'] },
    { order: 4, title: 'Backup Offline & Detect Version Conflicts', actor: 'Storage', summary: 'Write dirty snapshots to IndexedDB immediately, then send debounced PATCH requests carrying baseVersion / ETag — catching HTTP 409 conflicts safely.', jsConcepts: 'Optimistic concurrency (ETag / If-Match), IndexedDB', relatedLessons: ['LES-11-02'] },
    { order: 5, title: 'Warn Before Unloading Unsaved State', actor: 'Browser', summary: 'Only attach beforeunload confirmation while unsavedChanges > 0 so clean tabs close effortlessly.', jsConcepts: 'beforeunload, pagehide', relatedLessons: ['LES-11-01'] },
  ],
  examples: [
    {
      id: 'EX-ST15-A',
      label: 'Bounded Immutable Undo / Redo History Engine',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Pure JS History Reducer (Illustrative)',
      verification: 'verified_node_v22',
      code: `function commitEdit(history, nextDoc, maxDepth = 100) {
  if (nextDoc === history.present) return history;
  const past = [...history.past, history.present].slice(-maxDepth);
  return { past, present: nextDoc, future: [] };
}

function undo(history) {
  if (history.past.length === 0) return history;
  const previous = history.past.at(-1);
  return { past: history.past.slice(0, -1), present: previous, future: [history.present, ...history.future] };
}

function redo(history) {
  if (history.future.length === 0) return history;
  const [next, ...rest] = history.future;
  return { past: [...history.past, history.present], present: next, future: rest };
}

let h = { past: [], present: 'A', future: [] };
h = undo(commitEdit(commitEdit(h, 'AB'), 'ABC'));
console.log(h.present, h.future, redo(h).present);`,
      expectedOutput: "AB [ 'ABC' ] ABC",
      caption: 'Clearing future on a brand-new commit matches every classic editor’s exact Undo/Redo contract.',
      annotations: [
        { line: 3, note: '.slice(-maxDepth) bounds memory usage strictly so long editing sessions never leak RAM.' },
        { line: 4, note: 'Starting a fresh branch of edits clears the redo stack deliberately.' },
        { line: 9, note: 'ES2022 .at(-1) reads the top of the past stack cleanly without mutating history.past.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'User edits on laptop + phone simultaneously', impact: 'Last-write-wins silently erases phone edits', recovery: 'Send baseVersion / If-Match ETag; on HTTP 409 display diff/merge or save a conflict copy.' },
    { scenario: 'Pasting rich HTML from untrusted website', impact: 'Hidden inline event handlers execute JS', recovery: 'Default to text/plain or run a battle-tested strict HTML sanitizer allowlist.' },
    { scenario: 'Saving unbounded full-text snapshots every keypress', impact: 'Tab RAM balloons into gigabytes', recovery: 'Cap history depth and/or store compact diff/command objects.' },
  ],
  alternatives: [
    'Plain <textarea> with Markdown preview — radically simpler, rock-solid native undo & A11y for most authoring tools!',
    'Structured JSON block editors (ProseMirror/Yjs concepts) when multi-user real-time CRDT sync is a core requirement.',
  ],
  accessibilityNotes: [
    'Give toolbar buttons clear accessible names ("Undo (Ctrl+Z)", "Bold") and reflect toggled state with aria-pressed.',
    'Do not trap Tab focus inside a document editor permanently without announcing the escape shortcut (e.g., Escape then Tab).',
  ],
  performanceNotes: [
    'Coalesce rapid edits before serializing autosave payloads; store diffs or chunks on very large documents.',
  ],
  securityNotes: [
    'Never treat pasted clipboard HTML as trusted markup.',
    'Note CRDTs/OT solve merge consistency, NOT authorization or encryption.',
  ],
  exercises: [
    'Modify commitEdit to coalesce consecutive edits occurring within 500ms into a single undo entry.',
    'Explain why storing { baseVersion, op } beats sending the full 5 MB document on every autosave.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-OWASP-DOMXSS', 'SRC-MDN'],
};
