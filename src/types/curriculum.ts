export type CycleId =
  | 'cycle-1-2'
  | 'cycle-3-4'
  | 'cycle-5-6'
  | 'cycle-7-8'
  | 'cycle-9-10';

export type SemesterNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type CardCategory =
  | 'Fármaco'
  | 'Escala/Valor'
  | 'Procedimiento'
  | 'Concepto Clave'
  | 'Alerta Clínica';

export type AppTab = 'semesters' | 'quick' | 'tools' | 'saved';

export type ToolId = 'drip' | 'scales' | 'pae' | 'quiz';

export interface AcademicCycle {
  id: CycleId;
  semesters: [SemesterNumber, SemesterNumber];
  label: string;
  title: string;
  description: string;
}

export interface Subject {
  id: string;
  name: string;
  semester: SemesterNumber;
  cycleId: CycleId;
  shortFocus: string;
}

export interface ClinicalCard {
  id: string;
  title: string;
  semester: SemesterNumber;
  subjectId: string;
  category: CardCategory;
  inOneSentence: string;
  memoryHook: string;
  watchOut: string;
  quickData?: string;
  keywords: string[];
}

export interface PaeTemplate {
  id: string;
  problemTitle: string;
  domain: string;
  isRiskDiagnosis?: boolean;
  nandaDiagnosis: string;
  nocGoal: string;
  nicInterventions: [string, string, string];
}

export interface QuizQuestion {
  id: string;
  cycleId: CycleId;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  feedback: string;
}

export interface QuizScoreRecord {
  lastScore: number;
  bestScore: number;
  total: number;
  updatedAt: string;
}
