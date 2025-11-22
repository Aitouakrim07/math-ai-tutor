export enum AppView {
  HOME = 'HOME',
  SUBJECT_HUB = 'SUBJECT_HUB',
  LESSON = 'LESSON',
  EXERCISE = 'EXERCISE',
  DASHBOARD = 'DASHBOARD'
}

export enum MathSubject {
  ALGEBRA = 'Algebra',
  GEOMETRY = 'Geometry',
  CALCULUS = 'Calculus',
  STATISTICS = 'Statistics',
  PHYSICS = 'Physics'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface ChartDataPoint {
  name: string;
  score: number;
  problemsSolved: number;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  emoji: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const SUBJECT_TOPICS: Record<MathSubject, Topic[]> = {
  [MathSubject.ALGEBRA]: [
    { id: 'alg_linear', title: 'Linear Equations', description: 'Solving for x in simple lines.', emoji: '📏' },
    { id: 'alg_quad', title: 'Quadratics', description: 'Parabolas and factoring.', emoji: '🎢' },
    { id: 'alg_sys', title: 'Systems of Equations', description: 'Where two lines meet.', emoji: '❌' },
  ],
  [MathSubject.GEOMETRY]: [
    { id: 'geo_tri', title: 'Triangles', description: 'Pythagoras and angles.', emoji: '📐' },
    { id: 'geo_circ', title: 'Circles', description: 'Pi, radius, and area.', emoji: '🥧' },
    { id: 'geo_vol', title: 'Volume', description: '3D shapes and space.', emoji: '📦' },
  ],
  [MathSubject.CALCULUS]: [
    { id: 'calc_lim', title: 'Limits', description: 'Approaching infinity.', emoji: '🚧' },
    { id: 'calc_deriv', title: 'Derivatives', description: 'Rates of change.', emoji: '📉' },
    { id: 'calc_int', title: 'Integrals', description: 'Area under the curve.', emoji: '∫' },
  ],
  [MathSubject.STATISTICS]: [
    { id: 'stat_mean', title: 'Mean, Median, Mode', description: 'Central tendencies.', emoji: '🎯' },
    { id: 'stat_prob', title: 'Probability', description: 'Chance and dice.', emoji: '🎲' },
  ],
  [MathSubject.PHYSICS]: [
    { id: 'phys_kin', title: 'Kinematics', description: 'Motion and velocity.', emoji: '🏎️' },
    { id: 'phys_newt', title: 'Newtons Laws', description: 'Forces and reactions.', emoji: '🍎' },
  ],
};