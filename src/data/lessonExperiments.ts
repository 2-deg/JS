/**
 * Curated connections between lessons and existing predefined lab simulations.
 * These are authoring links, not a runtime code execution mechanism. A lab is
 * attached only when its states make the lesson's concept observable.
 */
export const LESSON_EXPERIMENTS: Record<string, string[]> = {
  // Web foundations
  'LES-01-01': ['LAB-URL-DNS-HTTP'],
  'LES-01-03': ['LAB-CSS-BOX'],
  'LES-01-04': ['LAB-CSS-BOX'],
  'LES-01-06': ['LAB-SCRIPT'],
  'LES-01-07': ['LAB-REALM'],

  // Values, operators, and control flow
  'LES-02-02': ['LAB-VAR-MEM'],
  'LES-02-03': ['LAB-TRUTHY'],
  'LES-02-04': ['LAB-PREC', 'LAB-EQUALITY'],
  'LES-02-05': ['LAB-CONDITIONAL'],
  'LES-02-06': ['LAB-LOOP'],
  'LES-02-07': ['LAB-CONV-COERCE'],

  // Execution, scope, and objects
  'LES-04-01': ['LAB-EXEC-CTX'],
  'LES-04-02': ['LAB-CLOSURE-LOOP'],
  'LES-04-03': ['LAB-FN-CALL'],
  'LES-04-04': ['LAB-SHADOW'],
  'LES-04-05': ['LAB-FN-CALL'],
  'LES-04-06': ['LAB-GC-SWEEP'],
  'LES-05-01': ['LAB-UNICODE'],
  'LES-05-02': ['LAB-ARR'],
  'LES-05-03': ['LAB-WEAKMAP'],
  'LES-05-06': ['LAB-REGEX'],
  'LES-05-08': ['LAB-WEAKMAP'],
  'LES-06-01': ['LAB-ARR'],
  'LES-06-02': ['LAB-CLASS-SUPER'],
  'LES-06-03': ['LAB-PROXY-TRAP'],
  'LES-06-05': ['LAB-CLASS-SUPER'],
  'LES-06-06': ['LAB-PROXY-TRAP'],

  // Modules, iteration, and asynchronous work
  'LES-07-01': ['LAB-ITER'],
  'LES-07-02': ['LAB-ESM-CYCLE'],
  'LES-07-03': ['LAB-ITER'],
  'LES-07-05': ['LAB-ESM-CYCLE'],
  'LES-08-01': ['LAB-TIMERS'],
  'LES-08-02': ['LAB-ASYNC-AWAIT', 'LAB-PROMISE-CHAIN'],
  'LES-08-03': ['LAB-TIMERS'],
  'LES-08-04': ['LAB-PROMISE-COMB'],
  'LES-08-05': ['LAB-ABORT-RACE'],

  // Browser and network behavior
  'LES-09-01': ['LAB-DOM-DELEGATION'],
  'LES-09-03': ['LAB-CSP-SINK'],
  'LES-10-01': ['LAB-FETCH-ABORT'],
  'LES-10-02': ['LAB-WS'],
  'LES-10-03': ['LAB-CORS'],
  'LES-10-04': ['LAB-IDEMPOTENCY-KEY'],
  'LES-10-05': ['LAB-WS'],
  'LES-11-01': ['LAB-STORAGE-SEC'],
  'LES-11-02': ['LAB-SAB'],
  'LES-11-04': ['LAB-IDB'],
  'LES-11-05': ['LAB-SW'],

  // Engineering, security, and production
  'LES-12-01': ['LAB-CI-PIPELINE'],
  'LES-12-04': ['LAB-CI-PIPELINE'],
  'LES-13-01': ['LAB-TEST-REGRESSION'],
  'LES-13-02': ['LAB-TEST-REGRESSION'],
  'LES-13-03': ['LAB-TEST-REGRESSION'],
  'LES-14-01': ['LAB-CSP-XSS'],
  'LES-14-02': ['LAB-CSP-SINK'],
  'LES-14-04': ['LAB-CSP-SINK'],
  'LES-15-01': ['LAB-LAYOUT-BATCH'],
  'LES-15-02': ['LAB-THRASH'],
  'LES-15-03': ['LAB-GC-REACHABILITY'],
  'LES-15-04': ['LAB-LAYOUT-BATCH'],
  'LES-16-01': ['LAB-STATE-MACHINE'],
  'LES-16-02': ['LAB-STORE'],
  'LES-17-02': ['LAB-GC-REACHABILITY'],
  'LES-17-03': ['LAB-REALM'],
  'LES-18-01': ['LAB-IDEMPOTENCY-KEY'],
  'LES-18-03': ['LAB-IDEMPOTENCY-KEY'],
};
