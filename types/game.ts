export type CellValue = 'X' | 'O' | null;
export type Player = 'X' | 'O';
export type Winner = Player | 'draw' | null;

export interface GameState {
  cells: CellValue[];
  currentPlayer: Player;
  winner: Winner;
  winningLine: number[] | null;
  gameActive: boolean;
}

export interface Score {
  player1: number;
  player2: number;
  draws: number;
}

export interface GameRecord {
  winner: Winner;
  timestamp: number;
}

export interface GameHistory {
  games: GameRecord[];
}
