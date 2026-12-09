import { useSnakeGame } from "@/lib/stores/useSnakeGame";
import { useAudio } from "@/lib/stores/useAudio";
import { useOrientation } from "@/hooks/use-orientation";

export function GameOverScreen() {
  const score = useSnakeGame(state => state.score);
  const highScore = useSnakeGame(state => state.highScore);
  const backToMenu = useSnakeGame(state => state.backToMenu);
  const resetGame = useSnakeGame(state => state.resetGame);
  const playBackgroundMusic = useAudio(state => state.playBackgroundMusic);
  const isLandscape = useOrientation();
  const handlePlayAgain = () => {
    playBackgroundMusic();
    resetGame();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50 p-4">
      {isLandscape ? (
        // Landscape: compact horizontal layout
        <div
          className="bg-gray-900 rounded-2xl px-8 py-5 flex flex-row items-center gap-10 max-w-2xl w-full"
          style={{ border: "3px solid #3b82f6" }}
        >
          <div className="text-center flex-1">
            <h1 className="text-4xl font-bold mb-2" style={{ color: "#ef4444" }}>GAME OVER</h1>
            <div className="text-gray-400 text-sm mb-1">Your Score</div>
            <div className="text-5xl font-bold text-white mb-1">{score}</div>
            {score === highScore && score > 0 && (
              <div className="text-yellow-400 text-sm font-bold">🏆 NEW HIGH SCORE!</div>
            )}
            <div className="text-gray-400 text-xs mt-1">
              Best: <span className="text-yellow-400 font-bold">{highScore}</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 flex-shrink-0">
            <button
              onClick={handlePlayAgain}
              className="px-8 py-3 rounded-full text-base font-bold text-gray-900 hover:scale-105 transition-transform"
              style={{ backgroundColor: "#c3f73a" }}
            >
              Play Again
            </button>
            <button
              onClick={backToMenu}
              className="px-8 py-3 rounded-full text-base font-bold text-white hover:bg-gray-800 transition-colors border-2 border-gray-700"
            >
              Main Menu
            </button>
          </div>
        </div>
      ) : (
        // Portrait: vertical layout
        <div
          className="bg-gray-900 rounded-2xl p-8 text-center max-w-md w-full"
          style={{ border: "3px solid #3b82f6" }}
        >
          <h1 className="text-5xl font-bold mb-6" style={{ color: "#ef4444" }}>
            GAME OVER
          </h1>
          <div className="mb-8">
            <div className="text-gray-400 text-lg mb-2">Your Score</div>
            <div className="text-6xl font-bold text-white mb-4">{score}</div>
            {score === highScore && score > 0 && (
              <div className="text-yellow-400 text-xl font-bold mb-2">🏆 NEW HIGH SCORE! 🏆</div>
            )}
            <div className="text-gray-400 text-sm">
              High Score: <span className="text-yellow-400 font-bold">{highScore}</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={handlePlayAgain}
              className="px-8 py-4 rounded-full text-lg font-bold text-gray-900 hover:scale-105 transition-transform"
              style={{ backgroundColor: "#c3f73a" }}
            >
              Play Again
            </button>
            <button
              onClick={backToMenu}
              className="px-8 py-4 rounded-full text-lg font-bold text-white hover:bg-gray-800 transition-colors border-2 border-gray-700"
            >
              Main Menu
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
