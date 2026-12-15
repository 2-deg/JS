import vm from 'node:vm';
import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../src/data/questions';

/**
 * Isolated developer-side verification of reference solutions and alternative
 * implementations stored in src/data/. This file lives strictly inside tests/
 * (never shipped in dist/ or executed on learner input).
 */
function loadFn<T = (...args: unknown[]) => unknown>(code: string, fnName: string): T {
  const ctx = vm.createContext({
    URL,
    URLSearchParams,
    Intl,
    Map,
    Set,
    WeakMap,
    Proxy,
    Reflect,
    AbortController,
    RangeError,
    TypeError,
    Error,
    Number,
    String,
    Object,
    Array,
    Math,
    BigInt,
    JSON,
    Promise,
    Symbol,
    setTimeout,
    clearTimeout,
    performance,
    globalThis: {},
  });
  const script = new vm.Script(`${code}\n;typeof ${fnName} !== 'undefined' ? ${fnName} : undefined;`);
  const fn = script.runInContext(ctx, { timeout: 500 });
  if (typeof fn !== 'function') throw new Error(`Expected function ${fnName} in snippet`);
  return fn as T;
}

function getQ(id: string) {
  const q = QUESTIONS.find((x) => x.id === id);
  if (!q || !q.solutionCode) throw new Error(`Missing solutionCode for ${id}`);
  return q;
}

describe('Developer-Side Reference Solution Verification (Isolated Node VM)', () => {
  it('verifies all 9 legacy coding reference solutions (and key alternatives) against edge cases', async () => {
    const parseNonNeg = loadFn<(v: unknown) => number | null>(getQ('CODING-02-01').solutionCode!, 'parseNonNegativeInt');
    expect(parseNonNeg(' 42 ')).toBe(42);
    expect(parseNonNeg(0)).toBe(0);
    expect(parseNonNeg(-1)).toBeNull();
    expect(parseNonNeg('12.5')).toBeNull();
    expect(parseNonNeg('abc')).toBeNull();
    expect(parseNonNeg(Number.MAX_SAFE_INTEGER + 1)).toBeNull();

    const partial = loadFn<<A extends unknown[], R>(fn: (...a: A) => R, ...p: unknown[]) => (...l: unknown[]) => R>(
      getQ('CODING-03-01').solutionCode!,
      'partial'
    );
    const add = (a: number, b: number, c: number) => a + b + c;
    expect(partial(add as (...a: unknown[]) => unknown, 10)(5, 2)).toBe(17);
    const obj = {
      x: 4,
      f: partial(function (this: { x: number }, a: number) {
        return this.x + a;
      } as (...a: unknown[]) => unknown),
    };
    expect(obj.f(6)).toBe(10);

    let runs = 0;
    const once = loadFn<(fn: (n: number) => number) => (n: number) => number>(getQ('CODING-04-01').solutionCode!, 'once');
    const wrapped = once((n) => {
      runs++;
      return n * 2;
    });
    expect(wrapped(5)).toBe(10);
    expect(wrapped(99)).toBe(10);
    expect(runs).toBe(1);

    const onceAlt = loadFn<(fn: (n: number) => number) => (n: number) => number>(getQ('CODING-04-01').alternativeSolution!, 'once');
    let altRuns = 0;
    const wAlt = onceAlt((n) => {
      altRuns++;
      return n + 1;
    });
    expect(wAlt(3)).toBe(4);
    expect(wAlt(20)).toBe(4);
    expect(altRuns).toBe(1);

    const fmt = loadFn<(c: number, cur?: string, loc?: string) => string>(getQ('CODING-05-01').solutionCode!, 'formatMoneyFromCents');
    expect(fmt(1999)).toBe('$19.99');
    expect(() => fmt(19.99)).toThrow(TypeError);

    const proxyFn = loadFn<(t: Record<string, unknown>) => Record<string, unknown>>(getQ('CODING-06-01').solutionCode!, 'createPositiveSchemaProxy');
    const p = proxyFn({});
    p.qty = 3;
    expect(p.qty).toBe(3);
    expect(() => {
      p.qty = -1;
    }).toThrow(RangeError);
    expect(() => {
      p.qty = Number.NaN;
    }).toThrow(RangeError);

    const fetchPages = loadFn<(fp: (c: string | null) => Promise<{ items: number[]; nextCursor: string | null }>) => AsyncGenerator<number>>(
      getQ('CODING-07-01').solutionCode!,
      'fetchPages'
    );
    const collected: number[] = [];
    for await (const x of fetchPages(async (c) => (c === null ? { items: [1, 2], nextCursor: 'p2' } : { items: [3], nextCursor: null }))) {
      collected.push(x);
    }
    expect(collected).toEqual([1, 2, 3]);

    const taskReducer = loadFn<(s: Array<{ id: string; title: string; done: boolean }>, a: Record<string, string>) => Array<{ id: string; title: string; done: boolean }>>(
      getQ('CODING-15-01').solutionCode!,
      'taskReducer'
    );
    const s0: Array<{ id: string; title: string; done: boolean }> = [];
    const s1 = taskReducer(s0, { type: 'ADD', id: '1', title: 'Read CH15' });
    const s2 = taskReducer(s1, { type: 'TOGGLE', id: '1' });
    expect(s0).toHaveLength(0);
    expect(s1[0]?.done).toBe(false);
    expect(s2[0]?.done).toBe(true);
    expect(s1[0]?.done).toBe(false); // pure immutability check

    const taskReducerAlt = loadFn<typeof taskReducer>(getQ('CODING-15-01').alternativeSolution!, 'taskReducer');
    expect(taskReducerAlt(s1, { type: 'TOGGLE', id: '1' })[0]?.done).toBe(true);
    expect(taskReducerAlt(s1, { type: 'toString' })).toBe(s1); // safe against prototype key!
  });

  it('verifies core qbank reference solutions & alternatives (data structures, async, security, mastery)', async () => {
    const sumBigIds = loadFn<(xs: unknown[]) => bigint>(getQ('QB-02-C04').solutionCode!, 'sumBigIds');
    expect(sumBigIds(['9007199254740993', ' 2 ', 'bad', null])).toBe(9007199254740995n);
    const sumBigIdsAlt = loadFn<typeof sumBigIds>(getQ('QB-02-C04').alternativeSolution!, 'sumBigIds');
    expect(sumBigIdsAlt(['9007199254740993', '2'])).toBe(9007199254740995n);

    const pipe = loadFn<(...fns: Array<(x: number) => number>) => (x: number) => number>(getQ('QB-03-C02').solutionCode!, 'pipe');
    expect(pipe((x) => x + 1, (x) => x * 10)(2)).toBe(30);
    const pipeAlt = loadFn<typeof pipe>(getQ('QB-03-C02').alternativeSolution!, 'pipe');
    expect(pipeAlt((x) => x + 1, (x) => x * 10)(2)).toBe(30);

    const sumTree = loadFn<(r: { value: number; children?: unknown[] } | null) => number>(getQ('QB-03-C05').solutionCode!, 'sumTree');
    expect(sumTree({ value: 1, children: [{ value: 2 }, { value: 3, children: [{ value: 4 }] }] })).toBe(10);
    const sumTreeAlt = loadFn<typeof sumTree>(getQ('QB-03-C05').alternativeSolution!, 'sumTree');
    expect(sumTreeAlt({ value: 1, children: [{ value: 2 }, { value: 3, children: [{ value: 4 }] }] })).toBe(10);

    const unique = loadFn<(a: number[]) => number[]>(getQ('QB-05-C01').solutionCode!, 'unique');
    expect(unique([3, 1, 3, 2, 1])).toEqual([3, 1, 2]);
    const uniqueAlt = loadFn<typeof unique>(getQ('QB-05-C01').alternativeSolution!, 'unique');
    expect(uniqueAlt([3, 1, 3, 2, 1])).toEqual([3, 1, 2]);

    const chunk = loadFn<(a: number[], s: number) => number[][]>(getQ('QB-05-C04').solutionCode!, 'chunk');
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(() => chunk([1], 0)).toThrow(RangeError);

    const createLru = loadFn<(cap: number) => { get: (k: string) => number | undefined; set: (k: string, v: number) => void }>(
      getQ('QB-05-C05').solutionCode!,
      'createLru'
    );
    const lru = createLru(2);
    lru.set('a', 1);
    lru.set('b', 2);
    expect(lru.get('a')).toBe(1); // 'a' becomes MRU
    lru.set('c', 3); // evicts 'b'
    expect(lru.get('b')).toBeUndefined();
    expect(lru.get('a')).toBe(1);

    const range = loadFn<(s: number, e: number, st?: number) => Generator<number>>(getQ('QB-07-C01').solutionCode!, 'range');
    expect([...range(0, 6, 2)]).toEqual([0, 2, 4]);

    const zip = loadFn<(a: Iterable<unknown>, b: Iterable<unknown>) => Generator<[unknown, unknown]>>(getQ('QB-07-C05').solutionCode!, 'zip');
    expect([...zip([1, 2, 3], ['a', 'b'])]).toEqual([[1, 'a'], [2, 'b']]);

    const partitionSettled = loadFn<(p: Array<Promise<unknown>>) => Promise<{ fulfilled: unknown[]; rejected: unknown[] }>>(
      getQ('QB-08-C05').solutionCode!,
      'partitionSettled'
    );
    expect(await partitionSettled([Promise.resolve(1), Promise.reject('err'), Promise.resolve(2)])).toEqual({
      fulfilled: [1, 2],
      rejected: ['err'],
    });
    const partAlt = loadFn<typeof partitionSettled>(getQ('QB-08-C05').alternativeSolution!, 'partitionSettled');
    expect(await partAlt([Promise.resolve(1), Promise.reject('err')])).toEqual({ fulfilled: [1], rejected: ['err'] });

    const escapeHtml = loadFn<(s: string) => string>(getQ('QB-14-C02').solutionCode!, 'escapeHtml');
    expect(escapeHtml(`<img src="x" onerror='alert(1)&'>`)).toBe('&lt;img src=&quot;x&quot; onerror=&#39;alert(1)&amp;&#39;&gt;');

    const safeMerge = loadFn<(b: Record<string, unknown>, u: Record<string, unknown>) => Record<string, unknown>>(
      getQ('QB-14-C05').solutionCode!,
      'safeMergeFlat'
    );
    const untrusted = JSON.parse('{"theme":"dark","__proto__":{"polluted":true}}');
    const merged = safeMerge({ theme: 'light' }, untrusted);
    expect(merged.theme).toBe('dark');
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined();

    const shallowEq = loadFn<(a: unknown, b: unknown) => boolean>(getQ('QB-12-C04').solutionCode!, 'shallowEqual');
    expect(shallowEq({ x: Number.NaN }, { x: Number.NaN })).toBe(true);
    expect(shallowEq({ x: -0 }, { x: +0 })).toBe(false);

    const parsePort = loadFn<(r: unknown) => number>(getQ('QB-16-C01').solutionCode!, 'parsePort');
    expect(parsePort('4173')).toBe(4173);
    expect(() => parsePort('70000')).toThrow(RangeError);
    const parsePortAlt = loadFn<typeof parsePort>(getQ('QB-16-C01').alternativeSolution!, 'parsePort');
    expect(parsePortAlt('8080')).toBe(8080);
    expect(() => parsePortAlt('0080')).toThrow(RangeError);

    const replaceAt = loadFn<(a: number[], i: number, v: number) => number[]>(getQ('QB-17-C03').solutionCode!, 'replaceAt');
    const orig = [10, 20, 30];
    expect(replaceAt(orig, -1, 99)).toEqual([10, 20, 99]);
    expect(orig).toEqual([10, 20, 30]);

    const findWeak = loadFn<(a: Array<{ chapterId: string; correct: boolean }>) => string[]>(getQ('QB-18-C03').solutionCode!, 'findWeakChapters');
    expect(
      findWeak([
        { chapterId: 'CH04', correct: false },
        { chapterId: 'CH04', correct: false },
        { chapterId: 'CH02', correct: true },
        { chapterId: 'CH02', correct: true },
      ])
    ).toEqual(['CH04']);

    const masteryAlt = loadFn<(args: { completed: boolean; mcqAccuracy?: number; confidence?: string }) => number>(
      getQ('QB-18-C05').alternativeSolution!,
      'computeChapterMastery'
    );
    expect(masteryAlt({ completed: true, mcqAccuracy: 1, confidence: 'high' })).toBe(100);
    expect(masteryAlt({ completed: true, mcqAccuracy: Number.NaN, confidence: 'toString' })).toBe(40);
  });
});
