import type { CodeLanguage, DifficultyTier, QuestionItem, VerificationStatus } from '../../types/schema';

export function mcq(
  id: string,
  chapterId: string,
  difficulty: DifficultyTier,
  subtopic: string,
  prompt: string,
  choices: [string, string, string, string],
  correctIdx: 0 | 1 | 2 | 3,
  whyRight: string,
  whyWrong: string,
  opts?: { code?: string; language?: CodeLanguage; hint?: string; v?: VerificationStatus; refs?: string[] }
): QuestionItem {
  const letters = ['A', 'B', 'C', 'D'] as const;
  return {
    id,
    chapterId,
    type: 'mcq-single',
    category: 'conceptual',
    difficulty,
    estMinutes: difficulty === 'beginner' ? 1 : 2,
    subtopic,
    learningObjective: `Distinguish accurate ${subtopic} behavior from common misconceptions.`,
    prerequisites: [chapterId],
    tags: [subtopic.toLowerCase().replace(/[^a-z0-9]+/g, '-'), 'conceptual'],
    prompt,
    code: opts?.code,
    language: opts?.language ?? (opts?.code ? 'js' : undefined),
    verification: opts?.v ?? 'spec_reasoned_browser',
    options: choices.map((text, idx) => ({
      id: letters[idx]!,
      text,
      correct: idx === correctIdx,
      // Replaced strictly by pack-scoped bespoke rationales in pack{1,2,3}.ts so each
      // chapter pack stays independently code-split without pulling all 720 rationales.
      rationale: idx === correctIdx ? whyRight : whyWrong,
    })),
    hints: opts?.hint ? [opts.hint] : [`Review ${chapterId} notes on ${subtopic}.`],
    solutionExplanation: whyRight,
    commonMistakes: [whyWrong],
    references: opts?.refs ?? ['SRC-MDN', 'SRC-ECMA262'],
  };
}

export function hydrateQuestionPack(
  raw: QuestionItem[],
  rationales: Record<string, [string, string, string, string]>,
  legacyRefs: Record<string, string[]>,
  alternatives: Record<string, { alternativeSolution: string; alternativeComparison: string }>
): QuestionItem[] {
  return raw.map((q) => {
    const bespoke = q.id.startsWith('QB-') && q.type === 'mcq-single' ? rationales[q.id] : undefined;
    if (q.id.startsWith('QB-') && q.type === 'mcq-single' && !bespoke) {
      throw new Error(`[QBANK] Missing option-specific rationales for ${q.id}`);
    }
    const refs = q.references && q.references.length > 0 ? q.references : legacyRefs[q.id];
    const alt = alternatives[q.id];
    return {
      ...q,
      ...(bespoke && q.options
        ? { options: q.options.map((opt, idx) => ({ ...opt, rationale: bespoke[idx]! })) }
        : {}),
      ...(refs ? { references: refs } : {}),
      ...(alt
        ? {
            alternativeSolution: q.alternativeSolution ?? alt.alternativeSolution,
            alternativeComparison: q.alternativeComparison ?? alt.alternativeComparison,
          }
        : {}),
    };
  });
}

export function pred(
  id: string,
  chapterId: string,
  difficulty: DifficultyTier,
  subtopic: string,
  prompt: string,
  code: string,
  expectedOutput: string,
  solutionExplanation: string,
  hint?: string,
  v: VerificationStatus = 'spec_reasoned_browser'
): QuestionItem {
  return {
    id,
    chapterId,
    type: 'predict',
    category: 'predict',
    difficulty,
    estMinutes: difficulty === 'advanced' ? 3 : 2,
    subtopic,
    learningObjective: `Trace ${subtopic} execution manually before checking the answer.`,
    prerequisites: [chapterId],
    tags: [subtopic.toLowerCase().replace(/[^a-z0-9]+/g, '-'), 'predict'],
    prompt,
    code,
    language: 'js',
    verification: v,
    expectedOutput,
    hints: hint ? [hint] : [`Trace each line top-to-bottom tracking bindings and queues.`],
    solutionExplanation,
    selfCheckRubric: ['Predicted exact output before revealing', 'Explained why each step produced that output'],
    references: ['SRC-ECMA262'],
  };
}

export function codeQ(
  id: string,
  chapterId: string,
  difficulty: DifficultyTier,
  subtopic: string,
  prompt: string,
  solutionCode: string,
  tests: Array<[string, string]>,
  solutionExplanation: string,
  complexity = 'O(n) time, O(n) space',
  alt?: string
): QuestionItem {
  return {
    id,
    chapterId,
    type: 'coding',
    category: 'coding',
    difficulty,
    estMinutes: difficulty === 'beginner' ? 5 : difficulty === 'intermediate' ? 7 : 10,
    subtopic,
    learningObjective: `Write clean, edge-case-safe JavaScript implementing ${subtopic}.`,
    prerequisites: [chapterId],
    tags: [subtopic.toLowerCase().replace(/[^a-z0-9]+/g, '-'), 'coding'],
    prompt,
    verification: 'illustrative_pattern',
    solutionCode,
    alternativeSolution: alt,
    solutionExplanation,
    complexity,
    testCases: tests.map(([input, expected]) => ({ input, expected })),
    hints: [`Identify edge cases (empty input, null/undefined, boundaries) first.`],
    selfCheckRubric: ['Handles normal input', 'Handles edge cases safely', 'Avoids unnecessary mutation or unsafe sinks'],
    references: ['SRC-MDN'],
  };
}

export function dbg(
  id: string,
  chapterId: string,
  difficulty: DifficultyTier,
  subtopic: string,
  prompt: string,
  code: string,
  solutionCode: string,
  solutionExplanation: string,
  language: CodeLanguage = 'js'
): QuestionItem {
  return {
    id,
    chapterId,
    type: 'debugging',
    category: 'debugging',
    difficulty,
    estMinutes: difficulty === 'advanced' ? 5 : 3,
    subtopic,
    learningObjective: `Diagnose and fix real failure modes involving ${subtopic}.`,
    prerequisites: [chapterId],
    tags: [subtopic.toLowerCase().replace(/[^a-z0-9]+/g, '-'), 'debugging'],
    prompt,
    code,
    language,
    verification: 'illustrative_pattern',
    solutionCode,
    solutionExplanation,
    hints: [`Look for the subtle assumption that fails on edge cases or async timing.`],
    selfCheckRubric: ['Identified root cause accurately', 'Fixed bug cleanly without side effects'],
    references: ['SRC-MDN'],
  };
}

export function scen(
  id: string,
  chapterId: string,
  difficulty: DifficultyTier,
  subtopic: string,
  prompt: string,
  solutionExplanation: string,
  rubric: string[],
  mistake?: string
): QuestionItem {
  return {
    id,
    chapterId,
    type: 'scenario',
    category: 'scenario',
    difficulty,
    estMinutes: 4,
    subtopic,
    learningObjective: `Apply ${subtopic} trade-offs to realistic engineering constraints.`,
    prerequisites: [chapterId],
    tags: [subtopic.toLowerCase().replace(/[^a-z0-9]+/g, '-'), 'scenario'],
    prompt,
    verification: 'illustrative_pattern',
    solutionExplanation,
    selfCheckRubric: rubric,
    commonMistakes: mistake ? [mistake] : undefined,
    references: ['SRC-MDN'],
  };
}

export function intv(
  id: string,
  chapterId: string,
  difficulty: DifficultyTier,
  subtopic: string,
  prompt: string,
  solutionExplanation: string,
  rubric: string[],
  mistake?: string
): QuestionItem {
  return {
    id,
    chapterId,
    type: 'interview',
    category: 'interview',
    difficulty,
    estMinutes: 4,
    subtopic,
    learningObjective: `Articulate ${subtopic} clearly and accurately under technical interview pressure.`,
    prerequisites: [chapterId],
    tags: [subtopic.toLowerCase().replace(/[^a-z0-9]+/g, '-'), 'interview'],
    prompt,
    verification: 'spec_reasoned_browser',
    solutionExplanation,
    selfCheckRubric: rubric,
    commonMistakes: mistake ? [mistake] : undefined,
    references: ['SRC-ECMA262', 'SRC-MDN'],
  };
}
