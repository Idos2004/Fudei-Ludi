export enum UserRank {
  NOVICE = 'Novice',
  DISCIPLE = 'Disciple',
  APOTRE = 'Apôtre'
}

export interface User {
  id: string;
  name: string;
  rank: UserRank;
  xp: number;
  manna: number; // Cosmetic currency
  streak: number;
  avatar: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  xp: number;
  avatar: string;
  rank: number;
}

export type Tab = 'dashboard' | 'arena' | 'practice' | 'community' | 'profile';