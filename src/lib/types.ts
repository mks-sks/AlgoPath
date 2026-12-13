export type Language = 'python' | 'javascript' | 'cpp';
export type Track = 'beginner' | 'foundations' | 'advanced';
export type Mastery = 'not-started' | 'learning' | 'practicing' | 'proficient' | 'mastered';
export type ProblemFormat = 'json' | 'function' | 'stdio';

export type ParamType =
  | 'int'
  | 'long'
  | 'double'
  | 'bool'
  | 'string'
  | 'int[]'
  | 'long[]'
  | 'double[]'
  | 'bool[]'
  | 'string[]'
  | 'int_opt[]'
  | 'string_opt[]'
  | 'int[][]'
  | 'string[][]'
  | 'ListNode'
  | 'TreeNode';

export interface ProblemSignature {
  method: string;
  params: { name: string; type: ParamType }[];
  returnType: ParamType;
  inPlace?: boolean;
}

export type VisualizerKind =
  | 'variables'
  | 'array'
  | 'linear-search'
  | 'binary-search'
  | 'bubble-sort'
  | 'selection-sort'
  | 'insertion-sort'
  | 'merge-sort'
  | 'quick-sort'
  | 'two-pointers'
  | 'sliding-window'
  | 'stack'
  | 'monotonic-stack'
  | 'queue'
  | 'recursion'
  | 'bfs'
  | 'dfs'
  | 'dp'
  | 'knapsack-dp'
  | 'edit-distance-dp'
  | 'topological-sort'
  | import('./extra-traces').ExtraKind;

export interface Question {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface PredictChallenge {
  prompt: string;
  code: Record<Language, string>;
  expectedOutput: string;
  explanation: string;
}

export interface Lesson {
  id: string;
  topicId: string;
  title: string;
  subtitle: string;
  minutes: number;
  objective: string;
  explanation: string[];
  analogy: string;
  example: Record<Language, string>;
  walkthrough: string[];
  question: Question;
  predict?: PredictChallenge;
  challenge: string;
  summary: string[];
  glossary: string[];
  visualizer?: VisualizerKind;
  problemId?: string;
}

export interface Topic {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  why: string;
  analogy: string;
  prerequisites: string[];
  objectives: string[];
  lessonIds: string[];
  icon: string;
  color: string;
  stage?: number;
}

export interface TestCase {
  input: string;
  output: string;
  explanation?: string;
}

export interface CurriculumModule {
  id: string;
  title: string;
  description: string;
  track: Track;
  topicIds: string[];
  icon: string;
  stage?: number;
}

export interface ProblemComplexity {
  time: string;
  space: string;
  approach?: string;
  explanation?: string;
  alternatives?: string;
}

export interface Problem {
  id: string;
  title: string;
  topicId: string;
  difficulty: 'Starter' | 'Easy' | 'Medium' | 'Hard';
  format?: ProblemFormat;
  signature?: ProblemSignature;
  isBoss?: boolean;
  description: string;
  input: string;
  output: string;
  constraints: string[];
  edgeCases?: string[];
  examples: TestCase[];
  starter: Record<Language, string>;
  blindStarter?: Record<Language, string>;
  solution?: Record<Language, string>;
  complexity?: ProblemComplexity;
  pattern?: string;
  hints: string[];
  applicationId?: string;
  functionName: string;
  prerequisites: string[];
}

export interface Application {
  id: string;
  title: string;
  domain: string;
  technique: string;
  description: string;
  why: string;
  mapping: { concept: string; application: string }[];
  complexity: string;
  limitation: string;
  projectSteps: string[];
  example: Record<Language, string>;
  problemId?: string;
}

export interface Preferences {
  experience: 'new' | 'some' | 'confident';
  language: Language;
  goal: string;
  dailyMinutes: number;
  track: Track;
  onboardingComplete: boolean;
}

export interface LessonRecord {
  position: number;
  completed: boolean;
  correct: boolean;
  updatedAt: string;
}

export interface ReviewRecord {
  id: string;
  topicId: string;
  lessonId: string;
  dueAt: string;
  interval: number;
  attempts: number;
  lastCorrect?: boolean;
}

export interface NoteRecord {
  id: string;
  contextId: string;
  text: string;
  updatedAt: string;
}

export interface SubmissionRecord {
  independent?: boolean;
  id: string;
  problemId: string;
  language: Language;
  verdict: string;
  passed: number;
  total: number;
  createdAt: string;
}

export interface PracticeData {
  draftLanguages?: Record<string, Language>;
  missedChecks?: Record<string, boolean>;
  blindDrafts?: Record<string, string>;
  checks?: Record<string, boolean>;
  skippedTopics?: Record<string, boolean>;
  bookmarks: Record<string, boolean>;
  recent: Record<string, string>;
  activity: Record<string, boolean>;
}

export interface LearnerState {
  practiceData?: PracticeData;
  preferences: Preferences;
  lessons: Record<string, LessonRecord>;
  drafts: Record<string, string>;
  reviews: ReviewRecord[];
  notes: NoteRecord[];
  submissions: SubmissionRecord[];
  hints: Record<string, number>;
  lastLessonId?: string;
}

export interface TraceStep {
  values: number[];
  active: number[];
  visited: number[];
  message: string;
  variables: Record<string, string | number>;
  line: number;
  operations?: number;
  aux?: { label: string; items: (string | number)[] }[];
  grid?: (string | number)[][];
  gridActive?: [number, number][];
  pointers?: Record<string, number>;
  links?: number[];
  edges?: [number, number, number?][];
}
