import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH12_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-12-01': makeExperience(
    'The Repository That Works Only on One Laptop',
    'A teammate gets different errors because the runtime, lockfile, formatting, and checks are not reproducible. Build a small baseline before adding more tools.',
    'timeline',
    [
      ['Step 1 · pin the environment', 'Runtime and dependencies need a contract', 'A pinned Node version or engines range and a committed lockfile make installs repeatable. npm ci installs from the lockfile rather than silently resolving a new graph.', 'Deno, Bun, Node, and npm have different ecosystems and runtime behaviors; do not assume every command is interchangeable.', 'An older runtime can change language features, dependency compatibility, and error messages.', 'arbor', 'DIAG-GIT-PR'],
      ['Step 2 · separate roles', 'Lint and format are not the same job', 'ESLint can enforce correctness and style rules; Prettier normalizes formatting so reviews focus on logic. A formatter is not a substitute for static analysis, and a linter is not a substitute for tests.', 'Atomic Git commits and branches make changes reviewable and reversible.', 'A missing lockfile or unformatted diff can create noise even when the application logic is correct.', 'courier', 'DIAG-GIT-PR'],
      ['Step 3 · inspect the build', 'Development and production serve different graphs', 'A dev server may serve native ES modules for fast reloads, while a production bundler can tree-shake, split, and content-hash assets. Dependency audit results describe advisories, not a guarantee of safety.', 'Keeping runtime dependencies small reduces supply-chain surface but does not eliminate the need for review.', 'Never commit secrets or assume a clean audit covers every transitive risk.', 'vault', 'DIAG-BUNDLER-PIPE'],
    ],
    ['Reproducible environment versus one-off setup', 'A pinned runtime and lockfile make installs repeatable.', 'Lint, formatting, Git, and build checks each provide a different kind of evidence.', 'Establish the baseline before debugging application behavior.'],
    ['Clone the repository on another machine', 'Compare runtime and lockfile behavior.', 'Run lint and formatting checks separately.', 'Inspect development versus production module graphs.'],
    ['DIAG-GIT-PR', 'DIAG-BUNDLER-PIPE'],
    'LAB-CI-PIPELINE',
  ),

  'LES-12-02': makeExperience(
    'The NaN With Fourteen Log Statements',
    'Random console logs do not show which assignment corrupted total. A breakpoint and live scope inspection provide evidence at the exact moment.',
    'investigation',
    [
      ['Clue 1 · pause at the event', 'A breakpoint is a controlled observation', 'Set a breakpoint on the suspicious assignment or enable exception pausing. When execution stops, inspect the call stack, local scope, and watch expressions without editing the source.', 'A conditional breakpoint can focus on a specific value, but an incorrect condition can hide the pause entirely.', 'Console logs change timing and clutter; they are not a substitute for understanding state transitions.', 'arbor', 'DIAG-DEBUG-SCI'],
      ['Clue 2 · read the evidence', 'Scope and stack answer different questions', 'The Scope pane shows which bindings are visible at the current frame. The Call Stack shows how execution arrived there, while Network and DOM breakpoints can reveal when an external change occurred.', 'Logpoints can inspect values without modifying source files.', 'Source maps can connect a minified production location back to original source, when configured correctly.', 'pip', 'DIAG-DEBUG-SCI'],
      ['Clue 3 · change one variable', 'Form a hypothesis and test it', 'Change one input or condition, predict the result, and observe the next pause. A systematic experiment is stronger than adding another log at a random location.', 'A debugging session should end by removing temporary instrumentation and preserving a regression test when possible.', 'A breakpoint that only catches one path does not prove the other paths are safe.', 'vault', 'DIAG-DEBUG-SCI'],
    ],
    ['Logging versus inspecting', 'Console logs record values after the fact and add noise.', 'Breakpoints, watches, and scope inspection reveal state at a chosen execution point.', 'Use the smallest controlled experiment that identifies the corrupt assignment.'],
    ['Find the assignment that makes total NaN', 'Set a conditional breakpoint and inspect scope.', 'Use the call stack to identify the caller.', 'Add a regression test for the corrected input.'],
    ['DIAG-DEBUG-SCI'],
  ),

  'LES-12-03': makeExperience(
    'The Commit Called fixes',
    'One commit contains CSS, dependencies, authentication, and documentation. A later rollback cannot separate the broken auth change from everything else.',
    'comparison',
    [
      ['Problem 1 · atomicity', 'One logical change, one reviewable unit', 'An atomic commit keeps related edits together so the change can be understood, reviewed, and reverted without removing unrelated work. A giant fixes commit makes both tasks harder.', 'A commit’s content and parent history determine its identity; rewriting shared history changes descendant IDs.', 'Do not force-push a shared branch after teammates have based work on it.', 'arbor', 'DIAG-GIT-PR'],
      ['Problem 2 · staging', 'Stage the change you intend to review', 'Use focused staging and inspect the staged diff before committing. A clean working tree is useful, but the staged content is what the commit actually records.', 'Branch names and commit messages should describe intent, not just the command used to create them.', 'A large diff can hide a small risky change among formatting noise.', 'courier', 'DIAG-GIT-PR'],
      ['Problem 3 · review and revert', 'Reversibility is a design property', 'Small commits make revert, bisect, and code review more precise. A review should check behavior and tests, not only whether the diff looks tidy.', 'A revert creates a new inverse change; it does not erase history.', 'Shared history should be treated as a collaboration contract.', 'vault', 'DIAG-GIT-PR'],
    ],
    ['A giant commit versus an atomic commit', 'A giant commit mixes independent risks and rollbacks.', 'An atomic commit keeps one logical change reviewable and reversible.', 'Optimize for a clear diff and a safe recovery path.'],
    ['Split a mixed fixes commit', 'Inspect the staged diff for each logical change.', 'Rewrite a local commit and observe descendant IDs.', 'Revert one change without removing unrelated work.'],
    ['DIAG-GIT-PR'],
  ),

  'LES-12-04': makeExperience(
    'The Utility Import That Brought the Whole Library',
    'One date helper adds hundreds of kilobytes because the bundler cannot prove the rest is unused. Follow module syntax, side effects, and asset URLs.',
    'investigation',
    [
      ['Clue 1 · static graph', 'Tree-shaking needs analyzable modules', 'Production bundlers can remove unused exports when the module graph is statically analyzable, typically through ES module imports and exports, and when modules do not have unwanted side effects.', 'CommonJS require and dynamic runtime choices can make dead-code elimination less effective.', 'Marking a package side-effect-free is a declaration that must be true for the build.', 'arbor', 'DIAG-BUNDLER-PIPE'],
      ['Clue 2 · splitting and caching', 'A URL can be immutable only when content changes its name', 'Code splitting loads routes or features on demand. Content-hash filenames let long-lived immutable caching be safe when the hashed content actually changes and the entry document is handled separately.', 'A build that reuses a hash for different content can serve stale assets.', 'Environment variables exposed to browser code are public, even if their names look secret.', 'vault', 'DIAG-BUNDLER-PIPE'],
      ['Clue 3 · source maps', 'The production map is a debugging bridge', 'Source maps can map minified or bundled locations back to original source. They should be deployed with an access policy that does not expose private source unintentionally.', 'Tree-shaking changes which code ships; source maps describe the mapping, not the application’s correctness.', 'Measure gzip size and loading behavior rather than relying on raw file size alone.', 'pip', 'DIAG-BUNDLER-PIPE'],
    ],
    ['Static graph versus runtime require', 'ES module graphs can often be analyzed for unused exports.', 'Dynamic or side-effectful code can prevent reliable tree-shaking.', 'Split deliberately, cache hashed assets safely, and keep secrets out of browser builds.'],
    ['Import one helper from a large library', 'Inspect the production bundle and module graph.', 'Change content and verify the output filename changes.', 'Check which environment variables appear in browser JavaScript.'],
    ['DIAG-BUNDLER-PIPE'],
    'LAB-CI-PIPELINE',
  ),
};
