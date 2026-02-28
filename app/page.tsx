'use client';

import { useState, useEffect } from 'react';
import type { CellValue, Player, Winner, Score, GameHistory } from '@/types/game';
import { checkWinner, checkDraw } from '@/lib/gameLogic';
import { getScore, saveScore, resetScore, getHistory, addGameToHistory } from '@/lib/storage';
import Board from '@/components/Board';
import ScorePanel from '@/components/ScorePanel';
import PlayerIndicator from '@/components/PlayerIndicator';
import WinnerBanner from '@/components/WinnerBanner';
import GameHistoryList from '@/components/GameHistory';
import Controls from '@/components/Controls';

export default function Home() {
  const [cells, setCells] = useState<CellValue[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winner, setWinner] = useState<Winner>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [gameActive, setGameActive] = useState(true);
  const [score, setScore] = useState<Score>({ player1: 0, player2: 0, draws: 0 });
  const [history, setHistory] = useState<GameHistory>({ games: [] });

  // Load score and history from localStorage on mount
  useEffect(() => {
    setScore(getScore());
    setHistory(getHistory());
  }, []);

  const handleCellClick = (index: number) => {
    if (!gameActive || cells[index] !== null) return;

    const newCells = [...cells];
    newCells[index] = currentPlayer;
    setCells(newCells);

    // Check for winner
    const { winner: gameWinner, winningLine: line } = checkWinner(newCells);
    
    if (gameWinner) {
      setWinner(gameWinner);
      setWinningLine(line);
      setGameActive(false);
      
      // Update score
      const newScore = {
        ...score,
        player1: gameWinner === 'X' ? score.player1 + 1 : score.player1,
        player2: gameWinner === 'O' ? score.player2 + 1 : score.player2,
      };
      setScore(newScore);
      saveScore(newScore);
      
      // Add to history
      addGameToHistory(gameWinner);
      setHistory(getHistory());
      
      return;
    }

    // Check for draw
    if (checkDraw(newCells)) {
      setWinner('draw');
      setGameActive(false);
      
      // Update score
      const newScore = {
        ...score,
        draws: score.draws + 1,
      };
      setScore(newScore);
      saveScore(newScore);
      
      // Add to history
      addGameToHistory('draw');
      setHistory(getHistory());
      
      return;
    }

    // Switch player
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
  };

  const handleRestart = () => {
    setCells(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setWinningLine(null);
    setGameActive(true);
  };

  const handleNextRound = () => {
    handleRestart();
  };

  const handleResetScore = () => {
    resetScore();
    setScore({ player1: 0, player2: 0, draws: 0 });
    setHistory({ games: [] });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-algo-black via-algo-black to-synapse/10 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-5xl font-extrabold text-interface mb-2">
            Tic Tac Toe
          </h1>
          <p className="text-lilac text-lg">by AI Society</p>
        </header>

        {/* Main Game Area */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Player Indicator & Controls */}
          <div className="space-y-6">
            <PlayerIndicator currentPlayer={currentPlayer} gameActive={gameActive} />
            <ScorePanel score={score} onReset={handleResetScore} />
          </div>

          {/* Center Column - Board */}
          <div className="flex flex-col items-center space-y-6">
            <Board
              cells={cells}
              onCellClick={handleCellClick}
              winningLine={winningLine}
              gameActive={gameActive}
            />
            <Controls onRestart={handleRestart} gameActive={gameActive} />
          </div>

          {/* Right Column - History */}
          <div>
            <GameHistoryList history={history} />
          </div>
        </div>
      </div>

      {/* Winner Banner Modal */}
      <WinnerBanner winner={winner} onNextRound={handleNextRound} />
    </div>
  );
}
