import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH15_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-15-01': makeExperience(
    'The Fast Desktop and the Jumping Phone',
    'A desktop score looks good while mobile users see a late hero image, a delayed filter, and a layout jump. Follow three different user experiences instead of one score.',
    'gallery',
    [
      ['Exhibit A · loading', 'LCP describes the largest content paint', 'Largest Contentful Paint measures when the largest content element is painted. A late hero image can hurt LCP even when the rest of the page feels responsive.', 'Good LCP is commonly evaluated at the 75th percentile of real-user measurements, not from one developer laptop.', 'Preload or prioritize a hero image only when it is genuinely the LCP candidate.', 'arbor', 'DIAG-CORE-VITALS'],
      ['Exhibit B · responsiveness', 'INP describes interaction delay', 'Interaction to Next Paint considers the latency of interactions across a page. A long synchronous filter or render can delay the next paint even when network requests are fast.', 'Breaking up long tasks and avoiding unnecessary work can improve INP, but the measurement includes the browser’s response.', 'A synthetic lighthouse score is not a substitute for field data.', 'pip', 'DIAG-CORE-VITALS'],
      ['Exhibit C · stability', 'CLS describes unexpected movement', 'Cumulative Layout Shift measures layout movement that was not expected. Late images, ads, or embeds can shift content unless their space is reserved with dimensions or aspect ratio.', 'Good CLS is commonly evaluated at the 75th percentile; reserve space based on the actual content and viewport.', 'A fixed height that is wrong for mobile can create a different problem.', 'vault', 'DIAG-CORE-VITALS'],
    ],
    ['Three metrics, three experiences', 'LCP, INP, and CLS describe loading, responsiveness, and visual stability.', 'Each needs a different engineering lever and a real-user measurement context.', 'Do not optimize one score while ignoring the other two.'],
    ['Inspect a product page on a slow mobile profile', 'Identify the LCP candidate and its loading strategy.', 'Measure a filter interaction and look for long tasks.', 'Reserve space for late images and inspect CLS.'],
    ['DIAG-CORE-VITALS'],
    'LAB-LAYOUT-BATCH',
  ),

  'LES-15-02': makeExperience(
    'The Sidebar That Forced a Reflow',
    'An interval animates sidebar width while code reads geometry after every write. The browser is asked to recalculate layout repeatedly instead of compositing a simple visual change.',
    'timeline',
    [
      ['Frame 1 · the thrash', 'Read, write, read, write', 'Reading offsetWidth after changing style.width can force synchronous layout. Repeating that sequence in a loop creates layout thrashing and can delay the next frame.', 'Batch geometry reads first, then perform style writes, or schedule visual updates deliberately.', 'requestAnimationFrame schedules work for a rendering opportunity; it does not guarantee 60 fps.', 'arbor', 'DIAG-FRAME-BUDGET'],
      ['Frame 2 · the properties', 'Compositor-friendly changes are not universal', 'transform and opacity are often good candidates for compositor-driven animation because they can avoid layout and paint. The actual rendering path depends on the browser and page.', 'Animating width can trigger layout and paint on every frame; transform can move an existing layer instead.', 'A GPU is not a magic guarantee, and too many layers can also cost memory.', 'browsera', 'DIAG-FRAME-BUDGET'],
      ['Frame 3 · the budget', 'A frame has finite time', 'At 60 fps, a frame has roughly 16.7 ms for style, layout, paint, compositing, and JavaScript work. A long task can miss that budget even if the animation looks smooth in a short demo.', 'Measure with the Performance panel and real devices rather than relying on setInterval as a clock.', 'A long task over 50 ms is especially likely to affect responsiveness.', 'vault', 'DIAG-LONG-TASK'],
    ],
    ['Layout-affecting versus compositor-friendly work', 'Width changes can invalidate layout and paint.', 'Transform and opacity often avoid those costs, but the rendering path is browser-dependent.', 'Batch reads and writes, choose properties deliberately, and measure the frame.'],
    ['Animate a sidebar width in a loop', 'Observe forced layout in the Performance panel.', 'Compare transform and opacity on a real device.', 'Inspect the time available in a 60 fps frame.'],
    ['DIAG-FRAME-BUDGET', 'DIAG-LONG-TASK'],
    'LAB-THRASH',
  ),

  'LES-15-03': makeExperience(
    'The Tab That Grew to 900 Megabytes',
    'Closing a route does not automatically make every object unreachable. A listener, timer, cache, or detached DOM node can keep the old view alive.',
    'investigation',
    [
      ['Clue 1 · reachability', 'GC reclaims unreachable objects, not closed views', 'Garbage collection reclaims objects that are no longer reachable from roots. A global listener, active interval, or cache can retain a route’s DOM and data even after the route is closed.', 'GC timing is implementation-dependent; a heap snapshot is evidence, not a promise about the next collection.', 'A detached DOM node can remain reachable through a JavaScript reference.', 'heap', 'DIAG-MEM-LEAKS'],
      ['Clue 2 · the retainers', 'Follow the path back to a root', 'Compare heap snapshots before and after repeated route changes. Inspect detached DOM nodes and retainer paths to identify whether a listener, timer, map, or closure is keeping objects alive.', 'A growing heap is a clue, not proof of a specific leak; measure repeatedly and inspect ownership.', 'WeakRef and FinalizationRegistry are not general leak fixes and have nondeterministic timing.', 'arbor', 'DIAG-MEM-LEAKS'],
      ['Clue 3 · cleanup', 'Remove the strong references', 'Disconnect observers, remove listeners, clear intervals, and bound caches when a view is destroyed. Keep only the references the next view actually needs.', 'A cleanup function should match the resources acquired when the view was created.', 'Nulling every variable is not a substitute for designing ownership and lifecycle.', 'vault', 'DIAG-MEM-LEAKS'],
    ],
    ['Unreachable versus retained', 'GC can reclaim objects only when no strong reference keeps them reachable.', 'Listeners, timers, caches, and closures can retain detached views.', 'Use snapshots and retainer paths to find the owner, then clean up that owner.'],
    ['Open and close a route repeatedly', 'Compare heap snapshots and detached DOM counts.', 'Follow a retainer path to a global listener or cache.', 'Clean up the owner and measure again without relying on a forced GC.'],
    ['DIAG-MEM-LEAKS'],
    'LAB-GC-REACHABILITY',
  ),

  'LES-15-04': makeExperience(
    'The Storefront’s Three Different Delays',
    'A late hero, a stuck Add to Cart tap, and a shifting banner are not one performance problem. Match each symptom to the metric and the engineering lever.',
    'comparison',
    [
      ['Symptom 1 · slow hero', 'LCP needs the right resource prioritized', 'A late hero image can delay Largest Contentful Paint. Preload or fetchpriority can help when the image is actually the LCP candidate, and lazy-loading it would work against the goal.', 'Compact JavaScript and faster server response can also improve loading, but measure the waterfall.', 'Do not lazy-load the image that defines the largest paint.', 'arbor', 'DIAG-CORE-VITALS'],
      ['Symptom 2 · stuck tap', 'INP needs shorter interaction work', 'A 420 ms interaction can involve long JavaScript tasks, layout work, or rendering delays. Break up work, defer noncritical analytics, and avoid forced layout in the interaction path.', 'INP is evaluated across interactions and real-user conditions, not just one synthetic click.', 'A fast network does not guarantee a responsive main thread.', 'pip', 'DIAG-LONG-TASK'],
      ['Symptom 3 · jumping banner', 'CLS needs reserved space', 'A late ad or banner can shift content by 180 pixels. Reserve dimensions or aspect ratio and avoid inserting content above existing content without space.', 'Good Core Web Vitals thresholds are evaluated at the 75th percentile of real-user data.', 'A layout shift can be intentional in some cases; measure unexpected shifts separately.', 'vault', 'DIAG-CORE-VITALS'],
    ],
    ['Load, interaction, and stability', 'LCP, INP, and CLS identify different user-visible failures.', 'Each symptom needs a specific resource, task, or layout intervention.', 'Use field measurements to validate the fixes on representative devices.'],
    ['Diagnose a slow storefront mobile journey', 'Identify the LCP resource and its priority.', 'Profile the Add to Cart interaction for long tasks.', 'Reserve banner space and measure CLS before and after.'],
    ['DIAG-CORE-VITALS', 'DIAG-LONG-TASK'],
    'LAB-LAYOUT-BATCH',
  ),
};
