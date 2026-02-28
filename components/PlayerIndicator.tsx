import type { Player } from '@/types/game';

interface PlayerIndicatorProps {
  currentPlayer: Player;
  gameActive: boolean;
}

export default function PlayerIndicator({ currentPlayer, gameActive }: PlayerIndicatorProps) {
  if (!gameActive) return null;

  return (
    <div className="bg-interface rounded-xl shadow-lg p-6 border border-lilac/10 text-center">
      <p className="text-lg font-medium text-algo-black mb-2">
        Turno actual
      </p>
      <p className={`text-3xl font-bold transition-all ${
        currentPlayer === 'X' ? 'text-synapse' : 'text-lilac'
      }`}>
        Jugador {currentPlayer === 'X' ? '1' : '2'} ({currentPlayer})
      </p>
    </div>
  );
}
