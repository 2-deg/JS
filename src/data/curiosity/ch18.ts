import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH18_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-18-01': makeExperience(
    'The Architecture Diagram With No Failure Paths',
    'React + API + Redis sounds like an architecture until duplicate clicks, stale caches, offline drops, accessibility traps, and leaks appear. Follow the system beyond its happy path.',
    'gallery',
    [
      ['Exhibit A · ownership', 'Name the source of truth', 'A data and state model identifies which component owns each value and which states are allowed. Network synchronization needs caching, retries, cancellation, and idempotency rules rather than blind duplication.', 'A state machine can make contradictory UI states impossible; a server remains authoritative for business rules.', 'A diagram that shows components but not ownership leaves the hardest decisions implicit.', 'arbor', 'DIAG-CAPSTONE-BOUND'],
      ['Exhibit B · user promises', 'Performance, security, and accessibility are requirements', 'Set performance budgets for loading, interaction, stability, and memory. Apply safe DOM and authentication boundaries, semantic HTML, keyboard support, focus management, and screen-reader testing.', 'Observability and graceful failure need error reporting, feature flags, gradual rollout, and a tested rollback path.', 'Explicit trade-offs record what each choice costs as well as what it gains.', 'vault', 'DIAG-CAPSTONE-BOUND'],
      ['Exhibit C · evidence', 'A checklist is a review process', 'A repeatable review connects data, network, performance, security, accessibility, observability, and trade-offs to concrete tests and measurements. It is not a seven-item slogan.', 'Every earlier chapter converges here because each boundary can fail independently.', 'A capstone that only demonstrates the happy path has not shown production readiness.', 'pip', 'DIAG-CAPSTONE-BOUND'],
    ],
    ['Component list versus system contract', 'A component list names technologies and boxes.', 'A system contract defines ownership, failure recovery, user promises, evidence, and trade-offs.', 'Review the application as a set of boundaries and observable behaviors.'],
    ['Review a video feed or checkout prototype', 'Identify the source of truth for each value.', 'Add retry, cancellation, accessibility, and security failure cases.', 'Write down one trade-off and the evidence that would justify it.'],
    ['DIAG-CAPSTONE-BOUND'],
  ),

  'LES-18-02': makeExperience(
    'The Friday Deploy With No Safety Net',
    'A broken regex ships without monitoring and customers discover it hours later. The release needs gates, evidence, gradual exposure, and a rollback that actually works.',
    'timeline',
    [
      ['Gate 1 · before release', 'CI proves a defined set of contracts', 'Automated tests, static checks, security checks, and build validation can catch regressions before deployment. They cannot prove every production condition, so release evidence should include the critical user journeys.', 'A green pipeline is a gate with a defined scope, not a guarantee of correctness.', 'A broken regex should have a focused regression test before the release.', 'arbor', 'DIAG-RELEASE-GATES'],
      ['Gate 2 · during rollout', 'Observe and limit exposure', 'Structured error and CSP monitoring can reveal failures, while feature flags and gradual rollouts reduce blast radius. Telemetry must exclude passwords, payment data, private emails, and other secrets.', 'A flag can disable a risky feature without changing the whole application.', 'Monitoring needs actionable ownership and a response plan, not just a dashboard.', 'vault', 'DIAG-RELEASE-GATES'],
      ['Gate 3 · recovery', 'Rollback is a rehearsed operation', 'Immutable content-hashed artifacts allow a previous release snapshot to be restored, while updated entry documents and service-worker update behavior must be handled deliberately. Test the rollback path before an incident.', 'A rollback restores a previous known state; it does not erase data or side effects already committed.', 'Serving updated entry files with appropriate cache headers helps clients discover the rollback.', 'pip', 'DIAG-RELEASE-GATES'],
    ],
    ['Deployment versus recoverable release', 'CI and monitoring provide evidence before and during rollout.', 'Flags limit exposure and a rehearsed rollback restores a previous artifact set.', 'Design recovery before the incident and protect telemetry from sensitive data.'],
    ['Simulate a broken production release', 'Identify which CI gate should catch it.', 'Enable a flag and inspect monitoring without logging secrets.', 'Rehearse restoring the previous immutable artifact set and updating entry files.'],
    ['DIAG-RELEASE-GATES'],
    'LAB-CI-PIPELINE',
  ),

  'LES-18-03': makeExperience(
    'The Admin Button Hidden With CSS',
    'A learner hides Admin Delete with CSS, then changes the price in the browser and submits an order for ₹1. The interface is not the security boundary.',
    'investigation',
    [
      ['Clue 1 · client trust', 'Hidden controls are still callable', 'CSS display: none only changes presentation. A user can inspect or invoke the underlying API directly, and browser JavaScript can alter any client-side price, role, stock, or ownership value.', 'The server must recompute and enforce every authoritative business rule before accepting the operation.', 'A client-side validation message is a convenience, not an authorization decision.', 'vault', 'DIAG-CAPSTONE-BOUND'],
      ['Clue 2 · schema and identity', 'Validate what crosses the boundary', 'Define a server-side schema for requests, authenticate the user, verify ownership and role, and calculate price and stock from trusted server data. Use idempotency for operations that may be retried.', 'Do not trust a SKU’s price or a role supplied by the browser.', 'A capstone review should trace the complete request, including failure and retry paths.', 'arbor', 'DIAG-CAPSTONE-BOUND'],
      ['Clue 3 · user promises', 'Security does not excuse inaccessible design', 'Semantic controls, keyboard operation, focus management, readable labels, and sufficient contrast remain necessary even when the server is authoritative. Performance and offline behavior also need explicit limits and tests.', 'A secure system can still fail users if its interface is inaccessible or unreliable.', 'Review security headers, verification, and rollback alongside the trust boundary.', 'pip', 'DIAG-CAPSTONE-BOUND'],
    ],
    ['Client presentation versus server authority', 'The browser can hide a button or change a value.', 'The server must authenticate, validate, calculate, and authorize the operation.', 'Treat every client value as untrusted input and preserve accessible, reliable user journeys.'],
    ['Inspect a hidden Admin Delete control', 'Call the underlying API with altered price and role values.', 'Implement server-side schema, ownership, and price checks.', 'Add idempotency, accessibility, and rollback checks to the capstone review.'],
    ['DIAG-CAPSTONE-BOUND'],
  ),
};
