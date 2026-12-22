export type LayerTag = 'CORE' | 'BROWSER' | 'SERVER' | 'TOOLING' | 'FRAMEWORK' | 'ALL';

export type DifficultyTier = 'beginner' | 'intermediate' | 'advanced';

export type Classification = 'core' | 'advanced' | 'optional' | 'capstone';

export type VerificationStatus =
  | 'verified_node_v18_20_4'
  | 'verified_node_v22'
  | 'spec_reasoned_browser'
  | 'spec_reasoned_es2025'
  | 'spec_reasoned_es2026'
  | 'spec_reasoned_stage4'
  | 'spec_reasoned_stage3'
  | 'illustrative_pattern';

export type CodeLanguage = 'js' | 'ts' | 'html' | 'css' | 'json' | 'http' | 'text';

export type CastId =
  | 'pip'
  | 'vee'
  | 'browsera'
  | 'stack'
  | 'heap'
  | 'looper'
  | 'courier'
  | 'vault'
  | 'sweeper'
  | 'arbor';

export interface CastCharacter {
  id: CastId;
  name: string;
  role: string;
  tagline: string;
  personality: string;
  metaphor: string;
  analogyLimit: string;
  accentClass: string;
  introducedIn: string;
}

export interface ComicPanel {
  speaker: CastId;
  mood: 'curious' | 'aha' | 'warn' | 'calm' | 'busy' | 'celebrate';
  speech: string;
  caption: string;
}

export interface ChapterStoryboard {
  chapterId: string;
  title: string;
  leadCast: CastId;
  panels: ComicPanel[];
  boundaryNote: string;
}

export interface ChapterDepthGuide {
  chapterId: string;
  historicalMotivation: string;
  whatHappensInternally: string;
  beginnerSummary: string;
  intermediateSummary: string;
  advancedSummary: string;
  securityNotes: string;
  performanceNotes: string;
  interviewAngle: string;
  communityVsSpecNote: string;
  subtopics: string[];
}

export interface CodeExample {
  id: string;
  label: string;
  role: 'minimal' | 'realistic' | 'alternative' | 'failure' | 'reference' | 'fix';
  language: CodeLanguage;
  runtimeLabel: string;
  verification: VerificationStatus;
  code: string;
  caption: string;
  annotations?: LineAnnotation[];
  expectedOutput?: string;
  stateTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface LineAnnotation {
  line: number; // 1-based line number within code
  note: string;
  stateDelta?: string;
}

/** A predefined, inspectable scene in a lesson's curiosity journey. */
export type CuriosityPresentation =
  | 'scenes'
  | 'comic'
  | 'timeline'
  | 'comparison'
  | 'investigation'
  | 'gallery';

export interface CuriosityScene {
  label: string;
  title: string;
  narrative: string;
  observation: string;
  failure?: string;
  speaker?: CastId;
  mood?: ComicPanel['mood'];
  diagramId?: string;
  /** Optional comic speech; narrative remains the accessible fallback. */
  speech?: string;
  /** Optional comic caption; observation remains the accessible fallback. */
  caption?: string;
}

/** Story, visual scenes, comparisons, and an open-ended investigation travel together. */
export interface CuriosityJourney {
  title: string;
  premise: string;
  /** The subject chooses the reading experience rather than forcing one layout. */
  presentation?: CuriosityPresentation;
  /** Reuse predefined interactive labs when they add a genuine simulation. */
  labId?: string;
  /** Several predefined experiments can belong to one lesson; never learner code. */
  labIds?: string[];
  scenes: CuriosityScene[];
  comparison?: {
    title: string;
    left: string;
    right: string;
    takeaway: string;
  };
  exploration: {
    prompt: string;
    steps: string[];
  };
  diagramIds?: string[];
}

export type StandardsTag =
  | 'ECMA-262'
  | 'WHATWG'
  | 'W3C'
  | 'Node.js'
  | 'V8 Engine-Specific'
  | 'ES2025'
  | 'ES2026'
  | 'Stage 4 (ES2027)'
  | 'Stage 3 Proposal'
  | 'Stage 2.7 Proposal'
  | 'Community Pattern'
  | 'Illustrative';

export interface ConceptLesson {
  id: string; // e.g. 'LES-02-05'
  chapterId: string; // e.g. 'CH02'
  order: number;
  title: string;
  tier: DifficultyTier;
  classification: Classification;
  readingMinutes: number;
  standardsTags: StandardsTag[];
  prerequisites: string[]; // LES-* IDs
  openingProblem: {
    scenario: string;
    question: string;
    reveal: string;
  };
  whatItIs: string;
  formalDefinition?: string;
  whyItExists: string;
  historicalMotivation?: string;
  internals: string;
  syntax?: {
    pattern: string;
    summary: string;
    parametersOrParts?: Array<{ name: string; detail: string }>;
    returns?: string;
  };
  analogy?: {
    title: string;
    mapping: Array<{ part: string; concept: string }>;
    whereItBreaks: string;
  };
  doodle?: {
    speaker: CastId;
    mood: ComicPanel['mood'];
    speech: string;
    caption: string;
  };
  curiosity?: CuriosityJourney;
  diagramId?: DiagramId;
  examples: CodeExample[];
  manualTrace?: {
    title: string;
    runtimeNote: string;
    steps: TraceStep[];
  };
  whenToUse: string[];
  whenNotToUse: string[];
  alternatives: Array<{ name: string; tradeoffs: string }>;
  advantages?: string[];
  disadvantages?: string[];
  commonMistakes: string[];
  edgeCases: string[];
  realWorldUse: string;
  debugging?: {
    symptom: string;
    rootCause: string;
    fix: string;
    prevention: string;
  };
  crossCutting?: {
    performance?: string;
    security?: string;
    accessibility?: string;
    compatibility?: string;
  };
  linkedQuestionIds: string[];
  linkedStudioIds?: string[];
  revisionSummary: string[];
  sources: string[];
}

export interface StudioStage {
  order: number;
  title: string;
  actor: 'User' | 'Browser' | 'JS Runtime' | 'Network' | 'Server' | 'Storage';
  summary: string;
  jsConcepts: string;
  relatedLessons?: string[];
}

export interface StudioHotspot {
  id: string;
  region: 'Header / URL' | 'Primary View' | 'Sidebar / Controls' | 'Action Bar' | 'Async Status / Toast' | 'Background / Network';
  label: string;
  summary: string;
  jsApi: string;
  events: string;
  network?: string;
  failure: string;
  security: string;
  relatedLessons?: string[];
}

export interface ConceptDiagramSpec {
  id: string;
  chapterId: string;
  title: string;
  layout: 'flow' | 'sequence' | 'layers' | 'state';
  objective: string;
  nodes: Array<{ id: string; label: string; sub?: string; tone?: 'core' | 'browser' | 'warn' | 'teal' | 'ink' }>;
  edges?: Array<{ from: string; to: string; label?: string }>;
  textFallback: string;
  mermaidSource: string;
}

export interface ProjectGuide {
  projectId: string;
  relatedLessons: string[];
  debuggingClinic: Array<{ symptom: string; cause: string; fix: string }>;
  testingPlan: string[];
  completionRubric: string[];
}

export interface EngineeringStudio {
  id: string; // e.g. 'ST-01'
  slug: string; // e.g. 'youtube'
  title: string;
  inspiredBy: string;
  category: string;
  readingMinutes: number;
  epistemicLabel: string;
  overview: string;
  relatedChapters: string[];
  relatedLessons: string[];
  stages: StudioStage[];
  hotspots?: StudioHotspot[];
  examples: CodeExample[];
  failureModes: Array<{ scenario: string; impact: string; recovery: string }>;
  alternatives: string[];
  accessibilityNotes: string[];
  performanceNotes: string[];
  securityNotes: string[];
  exercises: string[];
  diagramId?: DiagramId;
  extraDiagramIds?: string[];
  sources: string[];
}

export interface AnalogyBlock {
  title: string;
  summary: string;
  mappings: Array<{ analogyPart: string; technicalConcept: string }>;
  breaks: Array<{ analogyAspect: string; actualReality: string }>;
}

export interface TraceStep {
  step: number;
  label: string;
  detail: string;
  stateSnapshot?: string;
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface MisconceptionItem {
  myth: string;
  counterexample: string;
  accurateModel: string;
}

export interface DebuggingExample {
  title: string;
  brokenCode: string;
  symptom: string;
  rootCause: string;
  fixCode: string;
  prevention: string;
  language?: CodeLanguage;
}

export type DiagramId =
  | 'script-loading'
  | 'equality-tree'
  | 'composition-pipeline'
  | 'closure-memory'
  | 'data-structures'
  | 'prototype-chain'
  | 'iterator-flow'
  | 'event-loop'
  | 'dom-propagation'
  | 'fetch-lifecycle'
  | 'storage-map'
  | 'testing-pyramid'
  | 'render-pipeline'
  | 'security-boundaries'
  | 'unidirectional-store'
  | 'ecosystem-layers'
  | 'v8-pipeline'
  | 'search-sequence'
  | 'capstone-architecture';

export interface DiagramSpec {
  id: DiagramId;
  title: string;
  objective: string;
  textFallback: string;
  mermaidSource: string;
  sourceRef?: string;
  chapterId: string;
}

export interface ChapterContent {
  id: string; // e.g. 'CH01'
  slug: string; // e.g. 'ch01'
  number: number;
  title: string;
  shortTitle: string;
  layers: LayerTag[];
  tier: DifficultyTier;
  tierLabel: string;
  estHours: number;
  classification: Classification;
  prerequisites: string[];
  learningOutcomes: string[];
  openingProblem: {
    scenario: string;
    predictionPrompt: string;
    predictionReveal: string;
  };
  intuition: string;
  whyItExists: string;
  analogy: AnalogyBlock;
  curiosity?: CuriosityJourney;
  theoryPoints: Array<{ term: string; explanation: string }>;
  comparisonTable?: ComparisonTable;
  diagramId?: DiagramId;
  linkedVisualizationId?: VisualizationId;
  examples: CodeExample[];
  manualTrace?: {
    title: string;
    runtimeNote: string;
    steps: TraceStep[];
  };
  tradeoffs: {
    whenToUse: string[];
    whenNotToUse: string[];
    whatBreaksIfRemoved: string;
    alternatives: string[];
    crossCuttingNotes: string[];
  };
  misconceptions: MisconceptionItem[];
  debuggingExamples: DebuggingExample[];
  miniProject: {
    title: string;
    brief: string;
    checklist: string[];
  };
  revisionNotes: string[];
  sources: string[];
}

export type QuestionType =
  | 'mcq-single'
  | 'mcq-multi'
  | 'conceptual'
  | 'predict'
  | 'coding'
  | 'debugging'
  | 'design'
  | 'scenario'
  | 'interview';

export type QuestionCategory =
  | 'conceptual'
  | 'predict'
  | 'coding'
  | 'debugging'
  | 'scenario'
  | 'interview';

export interface McqOption {
  id: string;
  text: string;
  correct: boolean;
  rationale: string;
}

export interface ManualTestCase {
  input: string;
  expected: string;
  note?: string;
}

export interface QuestionItem {
  id: string;
  chapterId: string;
  type: QuestionType;
  category?: QuestionCategory;
  subtopic?: string;
  learningObjective?: string;
  prerequisites?: string[];
  difficulty: DifficultyTier;
  estMinutes: number;
  tags: string[];
  prompt: string;
  code?: string;
  language?: CodeLanguage;
  runtimeContext?: string;
  verification: VerificationStatus;
  options?: McqOption[];
  hints?: string[];
  expectedOutput?: string;
  solutionCode?: string;
  alternativeSolution?: string;
  alternativeComparison?: string;
  modelAnswer?: string;
  keyPoints?: string[];
  solutionExplanation: string;
  complexity?: string;
  testCases?: ManualTestCase[];
  selfCheckRubric?: string[];
  commonMistakes?: string[];
  misconceptionTarget?: string;
  references?: string[];
}

export type VisualizationId =
  | 'VIZ-STACK-01'
  | 'VIZ-LOOP-02'
  | 'VIZ-PROTO-03'
  | 'VIZ-DOM-04'
  | 'VIZ-RENDER-05';

export type LabDomain = 'fundamentals' | 'functions' | 'objects' | 'async-browser';

export interface LabMemoryEntry {
  slot: string;
  value: string;
  scope?: string;
  highlight?: boolean;
}

export interface LabFrame {
  label: string;
  activeLine?: number;
  explanation: string;
  speaker?: CastId;
  callStack?: string[];
  memory?: LabMemoryEntry[];
  queues?: Array<{ name: string; items: string[] }>;
  output?: string[];
  highlightTag?: string;
  altNote?: string;
}

export interface LabSimulationVariant {
  id: string;
  label: string;
  description: string;
  code?: string;
  frames: LabFrame[];
  compareLabel?: string;
  compareSummary?: string;
}

export interface LabSimulation {
  id: string;
  title: string;
  domain: LabDomain;
  chapterId: string;
  subtitle: string;
  code: string;
  language: CodeLanguage;
  compareLabel?: string;
  compareSummary?: string;
  frames: LabFrame[];
  /** Authored alternatives; selecting one never evaluates learner input. */
  variants?: LabSimulationVariant[];
}

export interface CaseStudyItem {
  id: string;
  number: number;
  title: string;
  familiarInterface: string;
  epistemicLabel: string;
  userAction: string;
  browserEvent: string;
  stateTransition: string;
  apis: string[];
  uiUpdate: string;
  failureHandling: string;
  alternatives: string[];
  snippet: string;
  diagramId?: DiagramId;
  relatedChapters: string[];
}

export interface EngLabDemoSpec {
  id: string;
  title: string;
  inspiredBy: string;
  category: string;
  relatedChapters: string[];
  whatUserSees: string;
  behindTheInterface: string;
  htmlCssOnlyVerdict: string;
  alternatives: string[];
  perfNotes: string;
  a11yNotes: string;
  securityNotes: string;
  commonMistakes: string[];
  beforeSummary: string;
  afterSummary: string;
}

export interface LayerComparisonRow {
  layer: string;
  browserSupport: string;
  deployment: string;
  interactivity: string;
  performanceA11y: string;
  bestFit: string;
  inappropriateFit: string;
}

export interface IdiomComparisonRow {
  topic: string;
  recommended: string;
  alternative: string;
  tradeoffs: string;
  relatedChapter: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tier: DifficultyTier;
  unlockedAfter: string[];
  dependsOnProjects?: string[];
  summary: string;
  problemStatement?: string;
  learningObjectives?: string[];
  coreConcepts: string[];
  dataModel: string;
  architectureModules: string[];
  incrementalTasks: string[];
  checklist: string[];
  manualTests?: string[];
  edgeCases: string[];
  commonMistakes?: string[];
  extensionChallenges?: string[];
  a11ySecurityPerf: string[];
  referenceSnippet: string;
  referenceCaption: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  layer: LayerTag;
  relatedChapters: string[];
}

export interface SourceEntry {
  id: string;
  authors: string;
  title: string;
  url?: string;
  category: 'Standard' | 'Browser / MDN' | 'Engine / Runtime' | 'Security' | 'Book' | 'Learning Science' | 'Compatibility & Tests';
  notes: string;
}

export interface StandardsAuditRow {
  feature: string;
  status: string;
  edition: string;
  chapterId: string;
  notes: string;
}

export interface BookAuditRow {
  title: string;
  author: string;
  edition: string;
  year: string;
  enduringValue: string;
  retiredAdvice: string;
}

export interface DisagreementRow {
  topic: string;
  positions: string;
  resolution: string;
}

export type ConfidenceLevel = 'low' | 'medium' | 'high';

export interface ReviewItemState {
  chapterId: string;
  confidence: ConfidenceLevel;
  intervalStep: number; // 0=1d, 1=3d, 2=7d, 3=21d
  nextReviewAt: string; // ISO date string
  lastReviewedAt: string;
}

export interface ActivityEntry {
  at: string; // ISO timestamp
  kind: 'chapter' | 'mcq' | 'assessment' | 'project' | 'review' | 'study';
  label: string;
  detail?: string;
}

export interface AssessmentHistoryEntry {
  id: string;
  title: string;
  mode: string;
  total: number;
  correct: number;
  completedAt: string;
  durationSeconds: number;
  weakTags: string[];
}

export interface LearnerProgressState {
  version: number;
  completedChapters: string[];
  bookmarkedChapters: string[];
  bookmarkedQuestions: string[];
  chapterConfidence: Record<string, ConfidenceLevel>;
  chapterNotes: Record<string, string>;
  /** Learner-written predictions and explanations, kept locally with progress. */
  reasoningNotes: Record<string, string>;
  mcqAttempts: Record<string, { selectedIds: string[]; correct: boolean; checkedAt: string }>;
  incorrectQuestions: string[];
  revealedSolutions: string[];
  selfAssessedQuestions: Record<string, ConfidenceLevel>;
  projectChecks: Record<string, number[]>; // projectId -> checked indices
  reviewQueue: Record<string, ReviewItemState>;
  studySecondsByDay: Record<string, number>; // YYYY-MM-DD -> active seconds
  activityLog: ActivityEntry[];
  assessmentHistory: AssessmentHistoryEntry[];
  dailyGoalMinutes: number;
  weeklyGoalChapters: number;
}

export interface SearchDocument {
  id: string;
  kind: 'Chapter' | 'Lesson' | 'Studio' | 'Question' | 'Glossary' | 'Case Study' | 'Project' | 'Visualizer' | 'Source' | 'Character';
  title: string;
  subtitle: string;
  keywords: string;
  route: string;
}
