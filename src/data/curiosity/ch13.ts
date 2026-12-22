import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH13_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-13-01': makeExperience(
    'The 98% Coverage That Hid a Button',
    'A suite can be green while a real checkout button is unusable. Coverage counts executed lines; it does not prove that the right user behavior works.',
    'comparison',
    [
      ['Layer 1 · unit', 'Fast evidence at the smallest boundary', 'Unit tests can verify pure calculations and small contracts without a browser. Heavy mocks can make a test pass while hiding incorrect DOM wiring, routing, or integration assumptions.', 'Coverage is a measurement of executed code, not a score of user confidence.', 'Do not test private helper names or exact call counts when observable behavior is the contract.', 'arbor', 'DIAG-TEST-TROPHY'],
      ['Layer 2 · integration', 'Components meet the real DOM contract', 'DOM integration tests can click a button, inspect accessible state, and verify that the expected content appears. jsdom is useful here, but it is not a real browser layout or platform environment.', 'An integration test should exercise the public interface rather than implementation internals.', 'A mock can hide the exact failure the test was meant to catch.', 'pip', 'DIAG-TEST-JSDOM'],
      ['Layer 3 · real browser', 'The final mile needs a real environment', 'Focused end-to-end tests can verify keyboard interaction, CSS visibility, navigation, storage, and service-worker behavior in a real browser. They are slower and should target critical journeys.', 'A regression test should reproduce the bug before the fix and remain as evidence afterward.', 'No single test layer proves the whole product; choose layers by risk.', 'vault', 'DIAG-TEST-TROPHY'],
    ],
    ['Coverage versus confidence', 'Unit coverage can be high while integration behavior is broken.', 'Observable behavior tests at several layers provide stronger evidence than a single percentage.', 'Test the contract a user or caller can observe, not private implementation details.'],
    ['Write a failing checkout-button regression', 'Test the button through its public interaction.', 'Compare a mocked unit test with a DOM integration test.', 'Identify one critical journey that needs a real-browser test.'],
    ['DIAG-TEST-TROPHY', 'DIAG-TEST-JSDOM'],
    'LAB-TEST-REGRESSION',
  ),

  'LES-13-02': makeExperience(
    'The Green Suite on a Phone',
    'Every jsdom test passes, but a real phone has overlapping controls and no working offline worker. The test environment did not contain the behavior being claimed.',
    'investigation',
    [
      ['Evidence 1 · the simulator', 'jsdom is not a browser', 'jsdom implements many DOM APIs in Node, but it does not provide real CSS layout, GPU compositing, font rendering, service-worker lifecycle, or the full browser security model.', 'A passing jsdom test can establish DOM behavior without establishing visual or platform behavior.', 'Do not infer mobile layout or offline correctness from a green jsdom suite.', 'arbor', 'DIAG-TEST-JSDOM'],
      ['Evidence 2 · the layers', 'Static, unit, integration, and browser evidence differ', 'Static checks can catch unsafe patterns; unit tests isolate logic; integration tests exercise DOM contracts; real-browser tests exercise rendering, input, storage, and platform lifecycles.', 'Arrange, act, and assert should focus on observable behavior rather than exact class strings or private state.', 'Each layer has a different cost and failure mode.', 'pip', 'DIAG-TEST-TROPHY'],
      ['Evidence 3 · the critical journey', 'Test the risk that matters', 'A fixed bottom bar and an offline service worker deserve real-browser coverage because those behaviors depend on the platform. A small focused test is more useful than an unexamined claim of total coverage.', 'A test environment should be chosen from the behavior under test, not from convenience alone.', 'A real browser can still miss a specific device or network condition.', 'vault', 'DIAG-TEST-JSDOM'],
    ],
    ['DOM simulation versus platform reality', 'jsdom can verify many DOM API interactions.', 'Real browsers are needed for CSS layout, service workers, and other platform behavior.', 'Map each claim to the environment that can actually prove it.'],
    ['Test a fixed footer overlapping submit', 'Identify what jsdom cannot prove.', 'Add a focused real-browser check for the critical interaction.', 'Test an offline service-worker lifecycle separately.'],
    ['DIAG-TEST-JSDOM', 'DIAG-TEST-TROPHY'],
    'LAB-TEST-REGRESSION',
  ),

  'LES-13-03': makeExperience(
    'The Test That Slept for 220 Milliseconds',
    'A debounce test passes on a fast laptop and fails on a loaded CI worker. Real-clock sleeps make the test depend on the scheduler rather than the behavior.',
    'investigation',
    [
      ['Clue 1 · time', 'A sleep is a scheduling assumption', 'A test that waits 220 ms for a 200 ms timer assumes the event loop will run at a particular time. CPU load and browser throttling can change that outcome.', 'Fake timers or an injected clock can control time without depending on wall-clock scheduling.', 'Awaiting an observable condition is often better than guessing a duration.', 'vault', 'DIAG-TEST-JSDOM'],
      ['Clue 2 · randomness and state', 'Hidden inputs make order matter', 'Random values, shared localStorage, mocks, and timers can make tests depend on execution order. Reset shared state and inject clocks or random sources when determinism matters.', 'A test double should model the contract being tested, not hide the behavior under test.', 'Do not claim that a test is deterministic merely because it passed once.', 'arbor', 'DIAG-TEST-REGRESSION'],
      ['Clue 3 · the assertion', 'Wait for the result, not the stopwatch', 'After advancing fake time or triggering the controlled clock, assert the observable state such as the rendered value or aria-expanded attribute. Clean up timers and mocks between tests.', 'Deterministic tests make failures reproducible and easier to diagnose.', 'A real-clock test can still be useful for a deliberately measured performance scenario.', 'pip', 'DIAG-TEST-REGRESSION'],
    ],
    ['Scheduler time versus controlled time', 'Real sleeps depend on when the host runs callbacks.', 'Injected clocks, fake timers, and observable-state assertions control the test’s timeline.', 'Remove hidden inputs and reset shared state before comparing runs.'],
    ['Write a debounce test with a real sleep', 'Replace it with fake timers or an injected clock.', 'Assert the observable UI state after advancing time.', 'Run the test in different orders and with shared state reset.'],
    ['DIAG-TEST-REGRESSION'],
    'LAB-TEST-REGRESSION',
  ),
};
