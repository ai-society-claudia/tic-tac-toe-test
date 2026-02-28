import type { GameHistory } from '@/types/game';

interface GameHistoryListProps {
  history: GameHistory;
}

export default function GameHistoryList({ history }: GameHistoryListProps) {
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('es-MX', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getWinnerText = (winner: string) => {
    if (winner === 'draw') return 'Empate';
    if (winner === 'X') return 'Jugador 1 ganó';
    return 'Jugador 2 ganó';
  };

  return (
    <div className="bg-interface rounded-xl shadow-lg p-6 border border-lilac/10">
      <h2 className="text-2xl font-bold text-algo-black mb-4">
        Últimas Partidas
      </h2>
      
      {history.games.length === 0 ? (
        <p className="text-algo-black/50 text-center py-4">
          No hay partidas registradas
        </p>
      ) : (
        <ul className="space-y-2">
          {history.games.map((game, index) => (
            <li 
              key={index}
              className="flex justify-between items-center py-2 border-b border-lilac/10 last:border-0"
            >
              <span className={`font-medium ${
                game.winner === 'X' ? 'text-synapse' :
                game.winner === 'O' ? 'text-lilac' :
                'text-algo-black'
              }`}>
                {getWinnerText(game.winner || '')}
              </span>
              <span className="text-algo-black/60 text-sm">
                {formatTime(game.timestamp)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
