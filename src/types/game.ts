export type Lane = 0 | 1 | 2;

export type GameObjectType = 'bag' | 'can' | 'dumpster' | 'check';

export interface GameObject {
  id: string;
  lane: Lane;
  y: number;
  type: GameObjectType;
}

export interface GameState {
  screen: 'menu' | 'game' | 'gameOver' | 'customize' | 'highScores';
  isHighwayMode: boolean;
  score: number;
  level: number;
  bagsCollected: number;
  checksCollected: number;
  gameActive: boolean;
}

export interface TruckConfig {
  color: string;
  decal: string;
}

export interface HighScoreEntry {
  nickname: string;
  score: number;
  date: string;
}

export interface PassProgress {
  checks: number;
  claimedLevels: number[];
}