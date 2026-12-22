import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH14_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-14-01': makeExperience(
    'The Search Box That Became a Script',
    'A query is reflected into innerHTML, and a crafted link turns a search page into an attack surface. Follow the untrusted value through every sink and every layer of defense.',
    'investigation',
    [
      ['Clue 1 · the sink', 'Text and HTML are different destinations', 'Assigning an untrusted query to innerHTML asks the browser to parse markup. Assigning it to textContent displays it as text instead. Avoiding innerHTML removes one injection path, not every possible XSS path.', 'URL-bearing attributes and script execution sinks need their own validation.', 'A safe-looking string can become active content when the destination interprets it as code or markup.', 'vault', 'DIAG-XSS-DEFENSE'],
      ['Clue 2 · the layers', 'CSP and cookies are separate controls', 'A restrictive Content Security Policy can block some injected script sources, while HttpOnly cookies reduce access through document.cookie. Neither replaces safe DOM construction or server authorization.', 'OAuth2 Authorization Code with PKCE is a common SPA authorization-code flow; long-lived tokens in localStorage add risk.', 'HttpOnly does not stop every token theft technique, and CSP can be bypassed by unsafe policy choices.', 'arbor', 'DIAG-XSS-DEFENSE'],
      ['Clue 3 · the object graph', 'Prototype pollution is another trust boundary', 'Untrusted key-value merges can target __proto__, constructor, or prototype paths and alter object behavior. Prefer Map, null-prototype objects, or safe merging with explicit key checks.', 'Prototype pollution can turn a seemingly unrelated data operation into a security issue.', 'Validate the parsed protocol of URLs rather than searching for a suspicious substring.', 'pip', 'DIAG-URL-ALLOWLIST'],
    ],
    ['One defense versus layered defense', 'Safe sinks prevent specific injection paths.', 'CSP, cookie attributes, authorization flow, and safe object merging add independent controls.', 'Treat security as layers and test each boundary with hostile input.'],
    ['Reflect a hostile query into the page', 'Compare innerHTML with textContent.', 'Inspect a restrictive CSP and an HttpOnly cookie separately.', 'Try a malicious URL protocol and an unsafe object merge.'],
    ['DIAG-XSS-DEFENSE', 'DIAG-URL-ALLOWLIST'],
    'LAB-CSP-XSS',
  ),

  'LES-14-02': makeExperience(
    'The Policy With an Open Door',
    'A meta CSP includes unsafe-inline, so an attacker can use the same inline-script path as the page. Follow which directives the meta element can actually enforce.',
    'comparison',
    [
      ['Door 1 · unsafe-inline', 'Permission for inline code is permission for attackers too', 'A script-src policy containing unsafe-inline allows inline script in browsers that apply that source expression. Nonces and hashes can provide a more precise allowlist in supporting browsers.', 'A nonce is a per-response unpredictable value; it is not a static secret to copy into every template.', 'Trusted Types can constrain certain DOM XSS sinks when enabled and correctly configured.', 'vault', 'DIAG-TRUSTED-TYPES'],
      ['Door 2 · delivery', 'Not every directive belongs in meta', 'frame-ancestors, sandbox, and reporting directives such as report-to are not enforced through meta CSP. They belong in HTTP response headers.', 'A meta policy can still be useful for some directives, but it is not a complete security policy.', 'Content-Security-Policy-Report-Only can reveal violations before enforcement.', 'arbor', 'DIAG-TRUSTED-TYPES'],
      ['Door 3 · rollout', 'Deploy and measure before enforcement', 'Start with a report-only policy, fix legitimate inline or third-party needs deliberately, and then enforce. Avoid unsafe-eval and broad unsafe-inline when they are not required.', 'CSP is a defense in depth control, not a reason to skip output encoding or authorization.', 'A policy that blocks everything can break the application; a policy that allows everything provides little protection.', 'pip', 'DIAG-TRUSTED-TYPES'],
    ],
    ['Inline permission versus precise allowance', 'unsafe-inline permits inline script where the policy applies.', 'Nonces, hashes, Trusted Types, and safe sinks provide narrower controls.', 'Deliver CSP through the correct channel and roll it out with evidence.'],
    ['Inspect a meta CSP with unsafe-inline', 'Identify directives that require HTTP headers.', 'Try a nonce-based policy and a report-only rollout.', 'Configure a Trusted Types policy for a safe sink.'],
    ['DIAG-TRUSTED-TYPES'],
    'LAB-CSP-SINK',
  ),

  'LES-14-03': makeExperience(
    'The Message From Any Window',
    'An iframe balance widget accepts postMessage without checking who sent it. A forged message can become a fake balance update.',
    'investigation',
    [
      ['Clue 1 · sender', 'Origin and source are different checks', 'event.origin identifies the sender’s origin, while event.source identifies the sending window or iframe object. Check both against the exact expected values and validate the payload shape.', 'Using a substring match or a wildcard target origin can allow an unintended sender.', 'A message listener should not trust data merely because it arrived through postMessage.', 'vault', 'DIAG-CSRF-FLOW'],
      ['Clue 2 · request forgery', 'SameSite is one layer, not the whole defense', 'SameSite cookies can reduce cross-site request sending, and anti-CSRF tokens or server-side origin checks can protect state changes. State-changing operations should not rely on GET.', 'Clickjacking can trick a user into interacting with a framed page; CSP frame-ancestors is a header-based defense.', 'X-Frame-Options can provide legacy framing protection but has its own compatibility constraints.', 'arbor', 'DIAG-CLICKJACK'],
      ['Clue 3 · response', 'Validate before acting', 'Check the expected origin and source before updating state, use a specific targetOrigin when sending a response, and validate the message schema rather than accepting arbitrary fields.', 'A secure postMessage protocol is an explicit contract between two trusted contexts.', 'Origin checks do not replace authentication or authorization on the server.', 'pip', 'DIAG-CSRF-FLOW'],
    ],
    ['Origin versus source', 'Origin identifies where a message came from.', 'Source identifies which window or iframe sent it.', 'Check both, validate the payload, and use a specific target origin.'],
    ['Send a forged postMessage from another origin', 'Compare missing, substring, and exact origin checks.', 'Inspect event.source for the expected iframe.', 'Test a state-changing request with SameSite and an anti-CSRF token.'],
    ['DIAG-CSRF-FLOW', 'DIAG-CLICKJACK'],
    'LAB-CSP-XSS',
  ),

  'LES-14-04': makeExperience(
    'The Link That Was Safe Until Clicked',
    'Avoiding innerHTML does not make every URL safe. A user-submitted website can still choose a dangerous protocol when assigned to href.',
    'investigation',
    [
      ['Clue 1 · the sink', 'URL attributes are active interfaces', 'Assigning an untrusted value to href, src, or location can invoke dangerous schemes such as javascript: when the user interacts with the element. Avoiding HTML parsing does not remove that risk.', 'Parse the value with new URL(raw, base) inside error handling and allowlist exact safe protocols such as https: and http: when appropriate.', 'A substring check for “http” can be fooled by a different scheme or by text inside the URL.', 'vault', 'DIAG-URL-ALLOWLIST'],
      ['Clue 2 · normalization', 'Parse before comparing', 'URL parsing normalizes case, whitespace, and other syntax before the protocol can be inspected. Compare parsed.protocol exactly instead of trusting the raw string.', 'A relative URL needs a meaningful base URL; resolving it against an attacker-controlled base can change the result.', 'Allowlisting protocols is not enough if the destination or credentials are also untrusted.', 'arbor', 'DIAG-URL-ALLOWLIST'],
      ['Clue 3 · object and supply chain', 'Guard keys and dependencies too', 'Unsafe dynamic merges can pollute prototypes through __proto__, constructor, or prototype keys. Prefer Map or safe own-property operations, and review dependency provenance, lockfiles, and install scripts.', 'Prototype pollution and supply-chain compromise are separate risks that can undermine otherwise safe UI code.', 'A clean bundle does not prove that every dependency is trustworthy.', 'pip', 'DIAG-URL-ALLOWLIST'],
    ],
    ['Text safety versus URL safety', 'textContent prevents markup interpretation.', 'URL attributes and navigation require protocol validation as well.', 'Parse and allowlist destinations, guard object keys, and review dependencies.'],
    ['Assign a javascript: URL to href', 'Compare raw substring checks with URL parsing.', 'Try mixed case, whitespace, and a relative URL with a base.', 'Test an unsafe prototype merge and inspect dependency provenance.'],
    ['DIAG-URL-ALLOWLIST'],
    'LAB-CSP-SINK',
  ),
};
