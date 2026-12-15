import { describe, expect, it } from 'vitest';
import { CHAPTERS } from '../src/data/chapters';
import { analyzeDag, getDirectDependents, getTransitivePrerequisites } from '../src/utils/dag';

describe('Curriculum Prerequisite DAG', () => {
  it('validates all 18 real chapters as acyclic with zero missing prerequisites', () => {
    const result = analyzeDag(CHAPTERS);
    expect(result.valid).toBe(true);
    expect(result.cycles).toEqual([]);
    expect(result.missingPrerequisites).toEqual([]);
    expect(result.order).toHaveLength(18);
    expect(result.order[0]).toBe('CH01');
    expect(result.order[result.order.length - 1]).toBe('CH18');
  });

  it('detects a synthetic cycle accurately', () => {
    const cyclic = [
      { id: 'A', prerequisites: ['C'] },
      { id: 'B', prerequisites: ['A'] },
      { id: 'C', prerequisites: ['B'] },
    ];
    const result = analyzeDag(cyclic);
    expect(result.valid).toBe(false);
    expect(result.cycles).toEqual(['A', 'B', 'C']);
  });

  it('reports missing prerequisites', () => {
    const broken = [{ id: 'X', prerequisites: ['NOPE'] }];
    const result = analyzeDag(broken);
    expect(result.valid).toBe(false);
    expect(result.missingPrerequisites).toEqual([{ nodeId: 'X', missingId: 'NOPE' }]);
  });

  it('computes transitive prerequisites and direct dependents', () => {
    const prereqs = getTransitivePrerequisites('CH08', CHAPTERS);
    expect(prereqs).toContain('CH01');
    expect(prereqs).toContain('CH02');
    expect(prereqs).toContain('CH04');
    expect(prereqs).toContain('CH07');
    expect(getDirectDependents('CH01', CHAPTERS)).toEqual(['CH02', 'CH09']);
  });
});
