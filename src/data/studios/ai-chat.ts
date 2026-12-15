import type { EngineeringStudio } from '../../types/schema';

export const AI_CHAT_STUDIO: EngineeringStudio = {
  id: 'ST-17',
  slug: 'ai-chat',
  title: 'AI Chat Streaming Interface Studio',
  inspiredBy: 'Modern streaming LLM chat interfaces (original educational reconstruction)',
  category: 'Streaming & Safety',
  readingMinutes: 7,
  epistemicLabel: 'Illustrative Reconstruction — models standard Fetch ReadableStream, TextDecoderStream, AbortController, and safe incremental DOM rendering.',
  overview: 'Streaming AI responses token-by-token feels instant — yet requires careful chunk decoding across UTF-8 byte boundaries, instant "Stop generating" cancellation, safe Markdown rendering without XSS, and polite auto-scroll that respects users reading earlier paragraphs.',
  relatedChapters: ['CH05', 'CH08', 'CH10', 'CH14', 'CH15'],
  relatedLessons: ['LES-05-01', 'LES-08-02', 'LES-10-02', 'LES-14-01', 'LES-15-01'],
  extraDiagramIds: ['DIAG-ST17-AI'],
  hotspots: [
    { id: 'hs-ai-stream', region: 'Background / Network', label: 'POST ReadableStream & UTF-8 Decoder', summary: 'Pipes chunked HTTP bytes through TextDecoderStream() so a multi-byte emoji split across TCP packets never garbles into U+FFFD.', jsApi: 'fetch POST, res.body, TextDecoderStream()', events: 'Async reader.read() loop', network: 'SSE data: lines emitted incrementally until [DONE]', failure: 'Buffer incomplete trailing line across chunks before JSON.parse!', security: 'Never send API keys in client-side headers — proxy through backend.', relatedLessons: ['LES-05-01', 'LES-10-02'] },
    { id: 'hs-ai-stop', region: 'Action Bar', label: 'Stop Generating (AbortController)', summary: 'Clicking Stop aborts the HTTP stream immediately, keeping partial text already generated cleanly visible.', jsApi: 'AbortController.abort()', events: 'click, Escape shortcut', network: 'Closes TCP stream freeing server compute immediately', failure: 'Handle AbortError as normal user cancellation — NOT a red crash alert!', security: 'Reset loading lock in finally {} so UI never sticks disabled.', relatedLessons: ['LES-08-02'] },
    { id: 'hs-ai-render', region: 'Primary View', label: 'rAF-Batched Safe Token Renderer', summary: 'Coalesces rapid token arrivals inside requestAnimationFrame and renders plain/allowlisted DOM nodes without unsafe innerHTML.', jsApi: 'requestAnimationFrame, createElement, textContent', events: 'Smart auto-scroll only if near bottom', network: 'Decouples token rate from browser paint rate', failure: 'Show "Copy code" button only on cleanly closed fenced blocks.', security: 'LLM output is untrusted external text — treat it strictly as XSS-hostile!', relatedLessons: ['LES-14-01', 'LES-15-01'] },
    { id: 'hs-ai-composer', region: 'Header / URL', label: 'Prompt Composer & IME-Safe Submit', summary: 'Supports Enter to send, Shift+Enter for newline, IME composition protection, and draft retention on network errors.', jsApi: 'KeyboardEvent.isComposing, disabled state', events: 'keydown, input, submit', network: 'Includes conversationId + idempotent messageId', failure: 'Restore failed prompt text automatically so user never retypes.', security: 'Validate links generated in answers strictly (allowlist https:/http:).', relatedLessons: ['LES-09-01'] },
  ],
  stages: [
    { order: 1, title: 'POST Fetch Stream + Headers', actor: 'Network', summary: 'Unlike GET-only EventSource, POST /api/chat carries conversation body + Authorization header and reads res.body.getReader().', jsConcepts: 'ReadableStream, POST SSE framing', relatedLessons: ['LES-10-02'] },
    { order: 2, title: 'Safe UTF-8 Chunk Decoding', actor: 'JS Runtime', summary: 'Pipe bytes through TextDecoderStream() so a 4-byte emoji split across two TCP packets never turns into corrupted characters!', jsConcepts: 'TextDecoderStream, multi-byte UTF-8', relatedLessons: ['LES-05-01'] },
    { order: 3, title: 'Line-Buffered SSE Frame Parser', actor: 'JS Runtime', summary: 'Accumulate incomplete trailing lines across chunks; emit complete `data: ...` payloads until `[DONE]`.', jsConcepts: 'String buffer, chunk boundaries', relatedLessons: ['LES-05-01'] },
    { order: 4, title: 'Stop Generating (AbortController)', actor: 'User', summary: 'Clicking Stop calls ac.abort(), closing the HTTP stream cleanly, keeping partial output already rendered, and freeing server GPU work.', jsConcepts: 'AbortController, partial state retention', relatedLessons: ['LES-08-02'] },
    { order: 5, title: 'Safe Rendering & Smart Auto-Scroll', actor: 'Browser', summary: 'Throttle visual updates via requestAnimationFrame, auto-scroll ONLY if user is already near the bottom, and render strictly without unsafe innerHTML!', jsConcepts: 'rAF batching, scroll pinning, DOM XSS', relatedLessons: ['LES-14-01', 'LES-15-01'] },
  ],
  examples: [
    {
      id: 'EX-ST17-A',
      label: 'Line-Buffered SSE Chunk Reader With Cancellation',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Browser Fetch Streams (WHATWG)',
      verification: 'spec_reasoned_browser',
      code: `async function streamSseTokens(url, body, onToken, signal) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok || !res.body) throw new Error(\`HTTP \${res.status}\`);

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += value;
    const lines = buffer.split('\\n');
    buffer = lines.pop() ?? ''; // hold incomplete tail until next packet!
    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;
      const payload = line.slice(6);
      if (payload === '[DONE]') return;
      onToken(JSON.parse(payload).delta ?? '');
    }
  }
}`,
      caption: 'TCP packets split arbitrarily — NEVER assume one reader.read() chunk equals one complete JSON or UTF-8 line!',
      annotations: [
        { line: 6, note: 'Cancelling signal aborts both network transfer and server generation cleanly.' },
        { line: 10, note: 'TextDecoderStream buffers split multi-byte UTF-8 sequences (emojis, CJK, Devanagari) safely.' },
        { line: 17, note: 'Saves the trailing partial line for concatenation with the next chunk.' },
        { line: 22, note: 'Parses only complete data: JSON payloads (wrap in try/catch for malformed stream frames).' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'User scrolls up to re-read an earlier message while tokens stream', impact: 'Forced scrollToBottom fights the user endlessly', recovery: 'Pin scroll ONLY when distanceFromBottom < 80px; show a subtle "Jump to latest" button otherwise.' },
    { scenario: 'Stream drops mid-response at 60%', impact: 'Partial message lost', recovery: 'Keep partial text visible, mark status="interrupted", offer Retry / Continue button.' },
  ],
  alternatives: [
    'Plain non-streaming JSON response for short single-sentence answers (simpler, zero frame parser).',
  ],
  accessibilityNotes: [
    'Avoid flooding screen readers on every single streamed token! Announce completion (or coarse paragraph chunks) in aria-live="polite".',
  ],
  performanceNotes: [
    'Batch token appends via requestAnimationFrame (~60Hz) instead of triggering 200 DOM layouts per second.',
  ],
  securityNotes: [
    'Model output is UNTRUSTED input — prompt injections can emit <img onerror=...> or javascript: links! Render safely via textContent or strict DOM sanitizer + protocol allowlist.',
  ],
  exercises: [
    'Trace how buffer handles a JSON object split exactly between `{"del` and `ta":"hi"}` across two chunks.',
  ],
  sources: ['SRC-WHATWG-FETCH', 'SRC-OWASP-DOMXSS', 'SRC-MDN'],
};
