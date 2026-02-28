import type { Winner } from '@/types/game';

interface WinnerBannerProps {
  winner: Winner;
  onNextRound: () => void;
}

export default function WinnerBanner({ winner, onNextRound }: WinnerBannerProps) {
  if (!winner) return null;

  const getMessage = () => {
    if (winner === 'draw') return '¡Empate! 🤝';
    if (winner === 'X') return '¡Jugador 1 gana! 🎉';
    return '¡Jugador 2 gana! 🎉';
  };

  const getColor = () => {
    if (winner === 'draw') return 'text-algo-black';
    if (winner === 'X') return 'text-synapse';
    return 'text-lilac';
  };

  return (
    <div className="fixed inset-0 bg-algo-black/50 flex items-center justify-center z-50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-interface rounded-2xl shadow-2xl p-8 border-2 border-lilac/20 max-w-md w-full mx-4 animate-scaleIn">
        <h2 className={`text-4xl font-bold text-center mb-6 ${getColor()}`}>
          {getMessage()}
        </h2>
        
        <button
          onClick={onNextRound}
          className="w-full bg-synapse text-interface font-semibold rounded-xl px-6 py-3 hover:bg-synapse/90 transition-all shadow-lg hover:shadow-xl"
        >
          Nueva Ronda
        </button>
      </div>
    </div>
  );
}
