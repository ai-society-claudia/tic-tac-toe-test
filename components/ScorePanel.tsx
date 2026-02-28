import type { Score } from '@/types/game';

interface ScorePanelProps {
  score: Score;
  onReset: () => void;
}

export default function ScorePanel({ score, onReset }: ScorePanelProps) {
  return (
    <div className="bg-interface rounded-xl shadow-lg p-6 border border-lilac/10">
      <h2 className="text-2xl font-bold text-algo-black mb-4 text-center">
        Puntuación
      </h2>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-synapse">Jugador 1 (X):</span>
          <span className="text-2xl font-bold text-synapse">{score.player1}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="font-semibold text-lilac">Jugador 2 (O):</span>
          <span className="text-2xl font-bold text-lilac">{score.player2}</span>
        </div>
        
        <div className="flex justify-between items-center border-t border-lilac/20 pt-3">
          <span className="font-semibold text-algo-black">Empates:</span>
          <span className="text-2xl font-bold text-algo-black">{score.draws}</span>
        </div>
      </div>

      <button
        onClick={onReset}
        className="w-full mt-6 bg-algo-black text-interface font-semibold rounded-lg px-4 py-2 hover:bg-algo-black/90 transition-all shadow-md hover:shadow-lg"
      >
        Resetear Puntuación
      </button>
    </div>
  );
}
