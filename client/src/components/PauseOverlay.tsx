import { useSnakeGame } from "@/lib/stores/useSnakeGame";

export function PauseOverlay() {
  const isPaused = useSnakeGame(state => state.isPaused);
  const togglePause = useSnakeGame(state => state.togglePause);
  
  if (!isPaused) return null;
  
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-40">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-8">PAUSED</h1>
        <p className="text-gray-400 text-lg mb-6">Press the pause button or Space to resume</p>
        <button
          onClick={togglePause}
          className="px-12 py-4 rounded-full text-xl font-bold text-gray-900 hover:scale-105 transition-transform"
          style={{ backgroundColor: "#c3f73a" }}
        >
          Resume
        </button>
      </div>
    </div>
  );
}
