interface ControlsProps {
  onRestart: () => void;
  gameActive: boolean;
}

export default function Controls({ onRestart, gameActive }: ControlsProps) {
  return (
    <div className="flex gap-4 justify-center">
      <button
        onClick={onRestart}
        className="bg-synapse text-interface font-semibold rounded-xl px-6 py-3 hover:bg-synapse/90 transition-all shadow-lg hover:shadow-xl"
      >
        Reiniciar Partida
      </button>
    </div>
  );
}
