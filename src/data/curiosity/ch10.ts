import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH10_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-10-01': makeExperience(
    'The DELETE That Never Left the Browser',
    'curl can delete an order, but the browser first sends OPTIONS and then stops. Follow the origin, method, headers, and credentials that trigger a CORS preflight.',
    'timeline',
    [
      ['Stop 1 · the origin', 'The browser adds a cross-origin boundary', 'A request from one origin to another is subject to CORS. curl does not enforce the browser’s same-origin policy, so a successful curl response does not prove a browser can read or send the request.', 'CORS is a browser-enforced sharing mechanism; the server must explicitly grant the required origin and capabilities.', 'A DNS or network success is not the same as CORS permission.', 'vault', 'DIAG-CORS-PREFLIGHT'],
      ['Stop 2 · the preflight', 'A non-simple request asks first', 'DELETE, PUT, Authorization, and application/json can make a request non-simple, causing a preflight OPTIONS exchange before the actual request. The server must allow the method and headers.', 'A preflight is not the state-changing DELETE itself; inspect both exchanges in DevTools.', 'A 403 preflight response can prevent the intended request from being sent.', 'courier', 'DIAG-CORS-PREFLIGHT'],
      ['Stop 3 · the response', 'HTTP errors and network failures differ', 'fetch resolves for HTTP responses such as 404 or 500 with ok === false. It rejects for network errors, CORS failures, and aborts. Credentialed requests cannot use a wildcard allow-origin response.', 'Check response.ok and the actual error type instead of treating every failure as a thrown HTTP status.', 'Credentials require an explicit origin and Access-Control-Allow-Credentials rather than Access-Control-Allow-Origin: *.', 'arbor', 'DIAG-CORS-PREFLIGHT'],
    ],
    ['curl versus browser enforcement', 'curl can send a request without enforcing browser CORS.', 'The browser requires server permission for cross-origin reads and certain request capabilities.', 'Inspect preflight, actual request, response status, and credentials as separate evidence.'],
    ['Send a cross-origin DELETE with Authorization', 'Inspect the preflight and actual request.', 'Compare a 500 response with a network failure.', 'Try a credentialed request with a wildcard allow-origin response.'],
    ['DIAG-CORS-PREFLIGHT'],
    'LAB-CORS',
  ),

  'LES-10-02': makeExperience(
    'The Logout That Stayed in Another Tab',
    'Tab B still shows a private inbox after Tab A logs out. A broadcast can notify sibling tabs, and an object URL can preview a file without base64 conversion.',
    'comparison',
    [
      ['Channel 1 · sibling tabs', 'BroadcastChannel shares a message, not authorization', 'BroadcastChannel can notify same-origin tabs about login, logout, or theme changes. Each tab must still enforce its own authentication state; a message is not a security check.', 'The channel is scoped by origin and browsing context, not a universal server event bus.', 'A malicious same-origin script can read or send channel messages.', 'vault', 'DIAG-REST-VS-RPC'],
      ['Channel 2 · binary preview', 'An object URL refers to a Blob', 'URL.createObjectURL(file) creates a local URL for a File or Blob. The image or media element can use it without converting the entire file to a base64 data URL.', 'Revoke the object URL when it is no longer needed; otherwise the browser can retain the blob until document unload.', 'An object URL is local to the creating document and is not a durable server link.', 'heap', 'DIAG-REST-VS-RPC'],
      ['Channel 3 · streaming', 'Not every server stream is EventSource', 'EventSource is designed for GET text event streams without custom authorization headers. A POST stream with headers can be consumed through fetch, a body reader, and a text decoder instead.', 'Choose the transport from the request shape and protocol, not from the word “streaming.”', 'A fetch stream still needs parsing, error handling, and cancellation.', 'pip', 'DIAG-REST-VS-RPC'],
    ],
    ['Notification versus authorization', 'BroadcastChannel can tell another tab that state changed.', 'Each tab and server endpoint must still enforce authentication and authorization.', 'Use object URLs for local binary previews and revoke them deliberately.'],
    ['Log out in one tab and inspect another', 'Create and revoke an object URL for a File.', 'Compare EventSource with a fetch-based POST stream.', 'Identify which same-origin scripts could observe a BroadcastChannel.'],
    ['DIAG-REST-VS-RPC'],
    'LAB-WS',
  ),

  'LES-10-03': makeExperience(
    'The Request curl Could Send',
    'A cross-origin DELETE works in curl and disappears in the browser. The difference is not the URL or the server alone; it is who enforces the boundary.',
    'investigation',
    [
      ['Evidence 1 · the policy', 'CORS is browser-enforced', 'A web page cannot use CORS to bypass the browser’s origin rules. The server response must grant access for the requesting origin and the requested capabilities.', 'curl is a non-browser client and does not enforce the browser’s CORS policy.', 'A successful network response can still be unreadable by browser JavaScript.', 'vault', 'DIAG-CORS-PREFLIGHT'],
      ['Evidence 2 · the preflight', 'Simple is a precise category', 'GET, HEAD, and certain POST requests with safelisted headers and content types can avoid preflight. Authorization, application/json, DELETE, and PUT can trigger it.', 'The preflight asks permission; it is not a substitute for the actual request.', 'A server can allow a method but still reject credentials or a particular header.', 'courier', 'DIAG-CORS-PREFLIGHT'],
      ['Evidence 3 · the credentials', 'Wildcard is not universal', 'Credentialed browser requests require an explicit allowed origin and Access-Control-Allow-Credentials: true. Access-Control-Allow-Origin: * is not valid for that credential mode.', 'Inspect the request’s credentials mode and the response headers together.', 'CORS is not a replacement for server-side authentication or authorization.', 'arbor', 'DIAG-CORS-PREFLIGHT'],
    ],
    ['Non-browser client versus browser client', 'curl can execute a request without browser CORS enforcement.', 'The browser requires explicit cross-origin permission and handles preflights.', 'Test the exact method, headers, credentials, and origin combination.'],
    ['Reproduce the DELETE in curl and the browser', 'Inspect the OPTIONS response.', 'Compare a simple GET with a JSON POST and a credentialed request.', 'Identify which server header is missing or incorrect.'],
    ['DIAG-CORS-PREFLIGHT'],
    'LAB-CORS',
  ),

  'LES-10-04': makeExperience(
    'The Subway Retry That Charged Three Times',
    'A timeout does not prove that the server did not process the order. Blind retries can repeat a non-idempotent POST and create duplicate charges.',
    'investigation',
    [
      ['Evidence 1 · uncertainty', 'A timeout is not a rollback', 'The client may not know whether the server received or completed the original request. Retrying immediately can repeat a payment or order creation.', 'A retry policy needs to distinguish transient failures from permanent client errors and from unknown outcomes.', 'A 400, 401, or 404 usually should not be retried blindly; a timeout can have an unknown outcome.', 'vault', 'DIAG-RETRY-BACKOFF'],
      ['Evidence 2 · idempotency', 'Idempotency is a server contract', 'GET, PUT, and DELETE have idempotent HTTP semantics, but a POST can be made safe to retry only when the server supports a stable idempotency key and deduplication.', 'An idempotency key does not make an arbitrary POST automatically safe; the server must implement it.', 'Repeated requests can still have observable effects even when the final state is idempotent.', 'arbor', 'DIAG-RETRY-BACKOFF'],
      ['Evidence 3 · backoff', 'Wait, jitter, and respect limits', 'Capped exponential backoff with jitter reduces synchronized retries. Honor Retry-After for 429 and relevant 503 responses, and bound the number of attempts.', 'Backoff reduces load; it does not prevent duplicate business effects by itself.', 'A random jitter calculation should be injectable in tests so retry timing is deterministic.', 'pip', 'DIAG-RETRY-BACKOFF'],
    ],
    ['Retryable request versus safe business operation', 'Some HTTP methods have idempotent semantics.', 'A POST retry is safe only with a server-supported deduplication contract and an appropriate policy.', 'Treat timeout uncertainty, backoff, and idempotency as separate parts of the design.'],
    ['Simulate a timeout after the server processed a POST', 'Compare blind retry with an idempotency key.', 'Test 429 with Retry-After and a capped backoff schedule.', 'Explain why backoff alone does not prevent duplicate charges.'],
    ['DIAG-RETRY-BACKOFF'],
    'LAB-IDEMPOTENCY-KEY',
  ),

  'LES-10-05': makeExperience(
    'The One-Way Update That Did Not Need a Socket',
    'Delivery status only flows from server to client. A WebSocket cluster may be more machinery than the update requires.',
    'comparison',
    [
      ['Option 1 · WebSocket', 'Bidirectional and persistent', 'WebSocket provides a persistent bidirectional channel for two-way messages. It is useful when the client also needs to send frequent updates or custom protocol messages.', 'It requires connection lifecycle, reconnection, proxy, and scaling considerations.', 'A persistent socket is not automatically the simplest choice for one-way updates.', 'courier', 'DIAG-REST-VS-RPC'],
      ['Option 2 · SSE', 'Server-to-client text events', 'EventSource consumes server-sent events over HTTP GET and provides automatic reconnection. Servers can use event IDs and Last-Event-ID for resume when they implement that contract.', 'EventSource does not support arbitrary POST bodies or custom authorization headers directly.', 'Use fetch streaming when the protocol needs POST, custom headers, or a different parsing boundary.', 'arbor', 'DIAG-REST-VS-RPC'],
      ['Option 3 · polling', 'Simple but repetitive', 'Polling asks the server for updates on a schedule. It can be appropriate for infrequent changes, but it adds repeated requests and latency compared with a push stream.', 'Choose based on update frequency, direction, payload, and infrastructure rather than novelty.', 'Automatic reconnection in EventSource still depends on server behavior for resume and errors.', 'vault', 'DIAG-REST-VS-RPC'],
    ],
    ['Bidirectional socket versus one-way event stream', 'WebSocket supports messages in both directions.', 'SSE is designed for server-to-client text events over HTTP GET.', 'Match the transport to direction, request shape, and operational complexity.'],
    ['Compare one-way status updates across three transports', 'Inspect EventSource reconnect and Last-Event-ID behavior.', 'Design a POST stream with authorization using fetch.', 'Estimate polling cost for a low-frequency update.'],
    ['DIAG-REST-VS-RPC'],
    'LAB-WS',
  ),
};
