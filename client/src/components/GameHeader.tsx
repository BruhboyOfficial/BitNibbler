import { useState } from "react";
import { useSnakeGame } from "@/lib/stores/useSnakeGame";
import { ArrowLeft, Settings, Pause, Play } from "lucide-react";
import { SettingsDialog } from "./SettingsDialog";

export function GameHeader() {
  const lives = useSnakeGame(state => state.lives);
  const score = useSnakeGame(state => state.score);
  const highScore = useSnakeGame(state => state.highScore);
  const isPaused = useSnakeGame(state => state.isPaused);
  const backToMenu = useSnakeGame(state => state.backToMenu);
  const togglePause = useSnakeGame(state => state.togglePause);
  const [showSettings, setShowSettings] = useState(false);
  
  return (
    <div className="fixed top-0 left-0 right-0 bg-gray-900 text-white px-4 flex items-center justify-between z-10" style={{ height: 60 }}>
      {/* Back button */}
      <button 
        onClick={backToMenu}
        className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
      >
        <ArrowLeft size={24} />
      </button>
      
      {/* Lives and Score */}
      <div className="flex items-center gap-6">
        {/* Lives */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-red-500 rounded"></div>
          <span className="text-xl font-bold">{lives}</span>
        </div>
        
        {/* High Score */}
        <div className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9L12 2Z" fill="#fbbf24" />
          </svg>
          <span className="text-xl font-bold">{highScore}</span>
        </div>
      </div>
      
      {/* Pause and Settings buttons */}
      <div className="flex items-center gap-2">
        <button 
          onClick={togglePause}
          className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
        >
          {isPaused ? <Play size={24} className="text-yellow-400" /> : <Pause size={24} className="text-yellow-400" />}
        </button>
        <button 
          onClick={() => setShowSettings(true)}
          className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
        >
          <Settings size={24} className="text-blue-400" />
        </button>
      </div>
      
      {/* Settings Dialog */}
      <SettingsDialog isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}
