import type { CellValue, Player } from '@/types/game';

const WINNING_COMBINATIONS = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6], // Diagonal top-right to bottom-left
];

export function checkWinner(cells: CellValue[]): {
  winner: Player | null;
  winningLine: number[] | null;
} {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      return {
        winner: cells[a] as Player,
        winningLine: combination,
      };
    }
  }

  return { winner: null, winningLine: null };
}

export function checkDraw(cells: CellValue[]): boolean {
  return cells.every(cell => cell !== null);
}
