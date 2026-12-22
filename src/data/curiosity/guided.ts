import type {
  CastId,
  ChapterContent,
  ConceptLesson,
  CuriosityJourney,
  CuriosityScene,
} from '../../types/schema';

interface ChapterLens {
  title: string;
  premise: string;
  speaker: CastId;
  mood: 'curious' | 'aha' | 'warn' | 'calm' | 'busy' | 'celebrate';
  model: string;
  evidence: string;
  experiment: string;
}

/**
 * A chapter-level narrative lens for the guided journeys. Lesson specifics come
 * from the lesson itself, so technical explanations and their story stay tied
 * to the same source rather than becoming a separate content track.
 */
const CHAPTER_LENSES: Record<string, ChapterLens> = {
  CH03: {
    title: 'The Function Workshop',
    premise: 'Open a function like a workbench: follow its inputs, its hidden environment, and the output it leaves behind.',
    speaker: 'stack',
    mood: 'curious',
    model: 'Inspect the function blueprint',
    evidence: 'Trace the data through the workbench',
    experiment: 'Change one input and predict the next result',
  },
  CH04: {
    title: 'The Memory Backpack',
    premise: 'Some values leave a function behind in a backpack. Follow the references, bindings, and this-values that remain alive.',
    speaker: 'heap',
    mood: 'busy',
    model: 'Open the lexical backpack',
    evidence: 'Inspect what the closure kept alive',
    experiment: 'Detach a method and predict what this becomes',
  },
  CH05: {
    title: 'The Unicode and Data Cabinet',
    premise: 'A string can look like one character while containing several code units. Open the cabinet and inspect the actual representation.',
    speaker: 'arbor',
    mood: 'curious',
    model: 'Compare the representation layers',
    evidence: 'Trace a value through the collection',
    experiment: 'Try an edge case the happy path hides',
  },
  CH06: {
    title: 'The Object Workshop',
    premise: 'Objects have prototypes, descriptors, and locked doors. Follow the property from its owner to the prototype chain.',
    speaker: 'vault',
    mood: 'calm',
    model: 'Inspect the object blueprint',
    evidence: 'Trace a property through the chain',
    experiment: 'Attempt the operation the lock was meant to prevent',
  },
  CH07: {
    title: 'The Module and Iterator Observatory',
    premise: 'Modules and iterators both reveal a journey: one follows dependencies, the other follows values one step at a time.',
    speaker: 'courier',
    mood: 'curious',
    model: 'Map the dependency or iteration path',
    evidence: 'Follow one value or binding through the graph',
    experiment: 'Introduce a circular or failing boundary',
  },
  CH08: {
    title: 'The Event-Loop Night Shift',
    premise: 'Promises can resolve in a different order than they were created. Follow the tasks, microtasks, and rendering turns.',
    speaker: 'looper',
    mood: 'busy',
    model: 'Inspect the queue schedule',
    evidence: 'Trace one promise from pending to settled',
    experiment: 'Change the timing and predict the new order',
  },
  CH09: {
    title: 'The Interface Backstage',
    premise: 'An interface is a stage with events, focus, and encapsulation. Follow one interaction backstage before changing the DOM.',
    speaker: 'pip',
    mood: 'curious',
    model: 'Inspect the stage and its boundaries',
    evidence: 'Trace one event or DOM operation',
    experiment: 'Try the keyboard or failed-enhancement path',
  },
  CH10: {
    title: 'The Network Relay',
    premise: 'A request can succeed, fail, retry, or arrive twice. Follow the HTTP exchange and decide what each boundary can guarantee.',
    speaker: 'courier',
    mood: 'calm',
    model: 'Map the network relay',
    evidence: 'Inspect the response and cache decision',
    experiment: 'Retry or reorder the exchange and observe the risk',
  },
  CH11: {
    title: 'The Offline Shelf',
    premise: 'A page can leave the network and keep working, but its storage and workers have different rules. Inspect what survives the journey.',
    speaker: 'heap',
    mood: 'curious',
    model: 'Inspect the storage shelf',
    evidence: 'Trace data across a worker or offline boundary',
    experiment: 'Go offline or transfer a large value',
  },
  CH12: {
    title: 'The Engineering Detective',
    premise: 'A surprising result is a clue, not a verdict. Follow the evidence from the working tree to the running program.',
    speaker: 'browsera',
    mood: 'curious',
    model: 'Inspect the engineering evidence',
    evidence: 'Trace the failure through the toolchain',
    experiment: 'Change one variable and compare the result',
  },
  CH13: {
    title: 'The Test Laboratory',
    premise: 'A green test is evidence, not magic. Follow what each layer can prove and where a real browser is still needed.',
    speaker: 'stack',
    mood: 'calm',
    model: 'Inspect the verification layers',
    evidence: 'Trace one test from arrangement to assertion',
    experiment: 'Remove a clock, random value, or browser dependency',
  },
  CH14: {
    title: 'The Security Checkpoint',
    premise: 'Every input crosses a checkpoint. Follow the data and the defenses, including the cases where a defense can be bypassed.',
    speaker: 'vault',
    mood: 'warn',
    model: 'Inspect the trust boundary',
    evidence: 'Trace one untrusted value through the checkpoint',
    experiment: 'Try a malicious input and identify the missing guard',
  },
  CH15: {
    title: 'The Performance Observatory',
    premise: 'A slow interface leaves timing evidence. Follow layout, paint, memory, and user-perceived delay instead of chasing a magic score.',
    speaker: 'browsera',
    mood: 'busy',
    model: 'Inspect the rendering timeline',
    evidence: 'Trace one frame or retained object',
    experiment: 'Batch a read and write, then measure the difference',
  },
  CH16: {
    title: 'The Systems Blueprint',
    premise: 'A large application is a set of boundaries. Follow state, events, and runtime work across the blueprint.',
    speaker: 'arbor',
    mood: 'calm',
    model: 'Inspect the system boundary',
    evidence: 'Trace one state or event through the system',
    experiment: 'Move one responsibility and observe the trade-off',
  },
  CH17: {
    title: 'The Engine’s Backstage',
    premise: 'The engine optimizes behind the scenes, but proposals and garbage collection have their own schedules. Follow the evidence carefully.',
    speaker: 'heap',
    mood: 'curious',
    model: 'Inspect the engine boundary',
    evidence: 'Trace a value, proposal, or object lifetime',
    experiment: 'Cross a realm or proposal support boundary',
  },
  CH18: {
    title: 'The Production Control Room',
    premise: 'A release is a set of observable decisions. Follow the trust boundaries, release gates, and rollback path.',
    speaker: 'pip',
    mood: 'celebrate',
    model: 'Inspect the release blueprint',
    evidence: 'Trace one production signal or trust decision',
    experiment: 'Simulate a failed gate and choose the safe rollback',
  },
};

const FALLBACK_LENS: ChapterLens = {
  title: 'The Curiosity Workshop',
  premise: 'Follow the question, inspect the mechanism, and change one condition to see what the evidence says.',
  speaker: 'stack',
  mood: 'curious',
  model: 'Inspect the mental model',
  evidence: 'Trace the example',
  experiment: 'Run the next small experiment',
};

function lensFor(chapterId: string): ChapterLens {
  return CHAPTER_LENSES[chapterId] ?? FALLBACK_LENS;
}

function first(values: string[] | undefined, fallback: string): string {
  return values?.find((value) => value.trim().length > 0) ?? fallback;
}

/** Build a guided journey from the lesson's existing technical and visual material. */
export function guidedLessonJourney(lesson: ConceptLesson): CuriosityJourney {
  const lens = lensFor(lesson.chapterId);
  const example = lesson.examples[0];
  const debug = lesson.debugging;
  const analogy = lesson.analogy ?? {
    title: 'The concept map',
    mapping: [],
    whereItBreaks: 'Use the formal definition and a concrete example when no analogy applies cleanly.',
  };
  const analogyParts = analogy.mapping.length > 0
    ? analogy.mapping.map((part) => `${part.part} → ${part.concept}`).join('; ')
    : lesson.whatItIs;
  const diagramIds = lesson.diagramId ? [lesson.diagramId] : [];
  const scenes: CuriosityScene[] = [
    {
      label: '01 · The mystery',
      title: 'Start with the question, not the answer',
      narrative: lesson.openingProblem.scenario,
      observation: lesson.openingProblem.question,
      failure: first(lesson.commonMistakes, 'A plausible but untested explanation can hide the edge case.'),
      speaker: lens.speaker,
      mood: lens.mood,
      diagramId: lesson.diagramId,
    },
    {
      label: '02 · The mental model',
      title: lens.model,
      narrative: `${analogy.title}: ${analogyParts}.`,
      observation: 'Use the analogy to generate predictions, then check them against the language or platform behavior.',
      failure: analogy.whereItBreaks,
      speaker: lens.speaker,
      mood: 'calm',
    },
    {
      label: '03 · The mechanism',
      title: 'Follow what actually happens',
      narrative: lesson.internals,
      observation: lesson.whatItIs,
      failure: first(lesson.commonMistakes.slice(1), first(lesson.commonMistakes, 'Inspect the edge case before generalizing the rule.')),
      speaker: lens.speaker,
      mood: 'busy',
    },
    {
      label: '04 · The evidence',
      title: example ? lens.evidence : first(lesson.edgeCases, 'Inspect one edge case'),
      narrative: example?.caption ?? lesson.realWorldUse,
      observation: example?.expectedOutput
        ? `Expected observation: ${example.expectedOutput}`
        : first(lesson.revisionSummary, lesson.whatItIs),
      failure: debug
        ? `${debug.symptom} ${debug.rootCause}`
        : first(lesson.edgeCases, 'A missing failure case can make the happy path look universal.'),
      speaker: lens.speaker,
      mood: 'aha',
    },
    {
      label: '05 · The next experiment',
      title: lens.experiment,
      narrative: lesson.realWorldUse,
      observation: first(lesson.revisionSummary, 'Carry the distinction into the next investigation.'),
      failure: debug?.fix ?? 'Do not mistake a successful example for coverage of the failure path.',
      speaker: lens.speaker,
      mood: 'celebrate',
    },
  ];

  return {
    title: `${lens.title}: ${lesson.title}`,
    premise: lens.premise,
    scenes,
    comparison: {
      title: 'Choose the path that matches the evidence',
      left: first(lesson.whenToUse, 'Use the concept when its intended conditions are present.'),
      right: first(lesson.whenNotToUse, 'Inspect the conditions where the concept does not apply.'),
      takeaway: first(lesson.revisionSummary, 'Keep the question and the evidence connected.'),
    },
    exploration: {
      prompt: lesson.openingProblem.question,
      steps: [
        'Write a prediction from the opening scenario before inspecting the reveal.',
        example ? `Trace ${example.label}: ${example.caption}` : `Use ${analogy.title} to predict one observable result.`,
        debug ? `Investigate ${debug.symptom} ${debug.fix}` : first(lesson.edgeCases, 'Try an edge case not covered by the main example.'),
        `Compare the observation with: ${first(lesson.revisionSummary, 'the lesson’s core distinction')}`,
      ],
    },
    diagramIds,
  };
}

/** Build a chapter arc from the chapter's own opening problem and revision model. */
export function guidedChapterJourney(chapter: ChapterContent): CuriosityJourney {
  const lens = lensFor(chapter.id);
  const example = chapter.examples[0];
  const debug = chapter.debuggingExamples[0];
  const theory = chapter.theoryPoints.slice(0, 3).map((point) => `${point.term}: ${point.explanation}`).join(' ');
  const analogyParts = chapter.analogy.mappings.map((part) => `${part.analogyPart} → ${part.technicalConcept}`).join('; ');
  const scenes: CuriosityScene[] = [
    {
      label: '01 · The opening mystery',
      title: 'Predict before you inspect',
      narrative: chapter.openingProblem.scenario,
      observation: chapter.openingProblem.predictionPrompt,
      failure: chapter.misconceptions[0]?.myth ?? 'A quick answer can hide the actual failure condition.',
      speaker: lens.speaker,
      mood: lens.mood,
      diagramId: chapter.diagramId,
    },
    {
      label: '02 · The mental model',
      title: chapter.analogy.title,
      narrative: `${chapter.analogy.summary} ${analogyParts}.`,
      observation: 'The analogy is a map of relationships, not a replacement for the specification.',
      failure: chapter.analogy.breaks[0]?.actualReality ?? 'The analogy breaks when implementation details become important.',
      speaker: lens.speaker,
      mood: 'calm',
    },
    {
      label: '03 · The connected concepts',
      title: 'Follow the ideas between the scenes',
      narrative: theory || chapter.intuition,
      observation: chapter.intuition,
      failure: chapter.misconceptions[0]?.accurateModel ?? chapter.whyItExists,
      speaker: lens.speaker,
      mood: 'busy',
    },
    {
      label: '04 · The evidence',
      title: example ? lens.evidence : 'Inspect one worked example',
      narrative: example?.caption ?? chapter.whyItExists,
      observation: example?.expectedOutput ? `Expected observation: ${example.expectedOutput}` : first(chapter.revisionNotes, chapter.intuition),
      failure: debug ? `${debug.symptom} ${debug.rootCause}` : 'A single successful example does not establish the full behavior.',
      speaker: lens.speaker,
      mood: 'aha',
    },
    {
      label: '05 · The next investigation',
      title: lens.experiment,
      narrative: chapter.revisionNotes.join(' '),
      observation: chapter.openingProblem.predictionReveal,
      failure: debug?.prevention ?? 'Carry the opening question into a new case before calling the model complete.',
      speaker: lens.speaker,
      mood: 'celebrate',
    },
  ];

  return {
    title: `${lens.title}: ${chapter.title}`,
    premise: lens.premise,
    scenes,
    comparison: {
      title: 'Choose the path that matches the evidence',
      left: first(chapter.tradeoffs.whenToUse, 'Use the approach when its intended conditions are present.'),
      right: first(chapter.tradeoffs.whenNotToUse, 'Inspect the conditions where the approach breaks.'),
      takeaway: first(chapter.revisionNotes, 'Keep the opening question connected to the evidence.'),
    },
    exploration: {
      prompt: chapter.openingProblem.predictionPrompt,
      steps: [
        'Write a prediction from the chapter’s opening scenario.',
        example ? `Trace ${example.label}: ${example.caption}` : 'Inspect the chapter analogy and identify where it breaks.',
        debug ? `Investigate ${debug.symptom} ${debug.fixCode}` : 'Try an edge case not covered by the main example.',
        `Compare the result with: ${first(chapter.revisionNotes, 'the chapter revision notes')}`,
      ],
    },
    diagramIds: chapter.diagramId ? [chapter.diagramId] : [],
  };
}
