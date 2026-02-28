import type { CellValue } from '@/types/game';
import Cell from './Cell';

interface BoardProps {
  cells: CellValue[];
  onCellClick: (index: number) => void;
  winningLine: number[] | null;
  gameActive: boolean;
}

export default function Board({ cells, onCellClick, winningLine, gameActive }: BoardProps) {
  return (
    <div className="relative">
      <div className="grid grid-cols-3 gap-3 p-8 bg-interface rounded-2xl shadow-2xl border border-lilac/10">
        {cells.map((cell, index) => (
          <Cell
            key={index}
            value={cell}
            onClick={() => onCellClick(index)}
            isWinning={winningLine?.includes(index) || false}
            disabled={!gameActive}
          />
        ))}
      </div>

      {/* Winning line animation */}
      {winningLine && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-full h-1 bg-gradient-to-r from-synapse to-lilac animate-drawLine" />
        </div>
      )}
    </div>
  );
}
