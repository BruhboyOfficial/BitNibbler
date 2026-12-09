import { useState } from "react";
import { useSnakeGame } from "@/lib/stores/useSnakeGame";
import { useAudio } from "@/lib/stores/useAudio";
import { useOrientation } from "@/hooks/use-orientation";
import { SettingsDialog } from "./SettingsDialog";

function SnakeMascot({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <rect x="20" y="60" width="20" height="20" fill="#4ade80" />
      <rect x="40" y="60" width="20" height="20" fill="#4ade80" />
      <rect x="60" y="60" width="20" height="20" fill="#4ade80" />
      <rect x="40" y="40" width="20" height="20" fill="#4ade80" />
      <rect x="60" y="40" width="20" height="20" fill="#4ade80" />
      <rect x="80" y="40" width="20" height="20" fill="#4ade80" />
      <rect x="80" y="20" width="20" height="20" fill="#4ade80" />
      <rect x="24" y="68" width="12" height="4" fill="#fbbf24" />
      <rect x="44" y="68" width="12" height="4" fill="#fbbf24" />
      <rect x="64" y="68" width="12" height="4" fill="#fbbf24" />
      <rect x="44" y="48" width="12" height="4" fill="#fbbf24" />
      <rect x="64" y="48" width="12" height="4" fill="#fbbf24" />
      <rect x="84" y="48" width="12" height="4" fill="#fbbf24" />
      <rect x="84" y="28" width="12" height="4" fill="#fbbf24" />
      <rect x="84" y="24" width="4" height="4" fill="#000" />
      <rect x="92" y="24" width="4" height="4" fill="#000" />
      <rect x="100" y="24" width="8" height="4" fill="#ef4444" />
      <rect x="108" y="20" width="4" height="4" fill="#ef4444" />
      <rect x="108" y="28" width="4" height="4" fill="#ef4444" />
    </svg>
  );
}

export function StartScreen() {
  const startGame = useSnakeGame(state => state.startGame);
  const playBackgroundMusic = useAudio(state => state.playBackgroundMusic);
  const [showSettings, setShowSettings] = useState(false);
  const isLandscape = useOrientation();
  const handleStartGame = () => {
    playBackgroundMusic();
    startGame();
  };

  if (isLandscape) {
    return (
      <div className="fixed inset-0 flex flex-row items-center justify-center gap-12 px-12" style={{ backgroundColor: "#1a1d3d" }}>
        {/* Left: title + mascot */}
        <div className="flex flex-col items-center justify-center">
          <div className="text-yellow-400 text-lg font-bold tracking-wider mb-1">BIT</div>
          <div
            className="text-5xl font-bold tracking-wider mb-4"
            style={{
              background: "linear-gradient(180deg, #00d4ff 0%, #ff6b9d 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            NIBBLER
          </div>
          <SnakeMascot size={90} />
        </div>

        {/* Right: buttons */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={handleStartGame}
            className="px-12 py-4 rounded-full text-lg font-bold text-gray-900 hover:scale-105 transition-transform"
            style={{ backgroundColor: "#c3f73a" }}
          >
            Start Game
          </button>
          <button
            onClick={() => setShowSettings(true)}
            className="text-white text-base font-semibold opacity-80 hover:opacity-100"
          >
            Settings
          </button>
        </div>

        <SettingsDialog isOpen={showSettings} onClose={() => setShowSettings(false)} />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center" style={{ backgroundColor: "#1a1d3d" }}>
      <div className="text-center mb-8">
        <div className="text-yellow-400 text-2xl mb-2 font-bold tracking-wider">BIT</div>
        <div
          className="text-7xl font-bold tracking-wider"
          style={{
            background: "linear-gradient(180deg, #00d4ff 0%, #ff6b9d 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          NIBBLER
        </div>
      </div>

      <div className="mb-10">
        <SnakeMascot size={120} />
      </div>

      <button
        onClick={handleStartGame}
        className="px-16 py-5 rounded-full text-xl font-bold text-gray-900 mb-6 hover:scale-105 transition-transform"
        style={{ backgroundColor: "#c3f73a" }}
      >
        Start Game
      </button>

      <button
        onClick={() => setShowSettings(true)}
        className="text-white text-lg font-semibold opacity-80 hover:opacity-100"
      >
        Settings
      </button>

      <SettingsDialog isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}
