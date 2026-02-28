import type { CellValue } from '@/types/game';

interface CellProps {
  value: CellValue;
  onClick: () => void;
  isWinning: boolean;
  disabled: boolean;
}

export default function Cell({ value, onClick, isWinning, disabled }: CellProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || value !== null}
      aria-label={value ? `Cell filled with ${value}` : 'Empty cell'}
      className={`
        aspect-square
        bg-gradient-to-br from-interface to-lilac/5
        rounded-lg border-2 border-lilac/20
        flex items-center justify-center
        text-6xl font-bold
        transition-all duration-200
        ${!disabled && value === null ? 'hover:border-synapse/50 hover:shadow-lg cursor-pointer' : ''}
        ${disabled || value !== null ? 'cursor-not-allowed' : ''}
        ${isWinning ? 'bg-gradient-to-br from-synapse/20 to-lilac/20 border-synapse' : ''}
      `}
    >
      {value && (
        <span
          className={`
            animate-pop
            ${value === 'X' ? 'text-synapse' : 'text-lilac'}
          `}
        >
          {value}
        </span>
      )}
    </button>
  );
}
