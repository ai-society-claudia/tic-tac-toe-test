import type { Score, GameHistory, GameRecord, Winner } from '@/types/game';

const SCORE_KEY = 'tic-tac-toe-score';
const HISTORY_KEY = 'tic-tac-toe-history';
const MAX_HISTORY = 5;

export function getScore(): Score {
  if (typeof window === 'undefined') {
    return { player1: 0, player2: 0, draws: 0 };
  }

  const stored = localStorage.getItem(SCORE_KEY);
  if (!stored) {
    return { player1: 0, player2: 0, draws: 0 };
  }

  try {
    return JSON.parse(stored);
  } catch {
    return { player1: 0, player2: 0, draws: 0 };
  }
}

export function saveScore(score: Score): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SCORE_KEY, JSON.stringify(score));
}

export function resetScore(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(SCORE_KEY);
}

export function getHistory(): GameHistory {
  if (typeof window === 'undefined') {
    return { games: [] };
  }

  const stored = localStorage.getItem(HISTORY_KEY);
  if (!stored) {
    return { games: [] };
  }

  try {
    return JSON.parse(stored);
  } catch {
    return { games: [] };
  }
}

export function addGameToHistory(winner: Winner): void {
  if (typeof window === 'undefined') return;

  const history = getHistory();
  const newRecord: GameRecord = {
    winner,
    timestamp: Date.now(),
  };

  // Add to beginning, keep only last MAX_HISTORY
  const updatedGames = [newRecord, ...history.games].slice(0, MAX_HISTORY);
  
  const updatedHistory: GameHistory = { games: updatedGames };
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
}

export function resetHistory(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(HISTORY_KEY);
}
