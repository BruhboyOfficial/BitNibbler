import { useSnakeGame } from "@/lib/stores/useSnakeGame";
import { useAudio } from "@/lib/stores/useAudio";
import { X } from "lucide-react";

interface SettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsDialog({ isOpen, onClose }: SettingsDialogProps) {
  const { isMuted, toggleMute, isMusicMuted, toggleMusicMute } = useAudio();
  const difficulty = useSnakeGame(state => state.difficulty);
  const setDifficulty = useSnakeGame(state => state.setDifficulty);
  const colorTheme = useSnakeGame(state => state.colorTheme);
  const setColorTheme = useSnakeGame(state => state.setColorTheme);
  const getColors = useSnakeGame(state => state.getColors);
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50 p-4">
      <div className="bg-gray-900 rounded-2xl max-w-md w-full max-h-[90vh] flex flex-col" style={{ border: "3px solid #3b82f6" }}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4 flex-shrink-0">
          <h2 className="text-3xl font-bold text-white">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X size={24} className="text-white" />
          </button>
        </div>
        
        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 pb-6 flex-1">
          {/* Sound Effects Toggle */}
          <div className="mb-4">
            <div className="flex items-center justify-between">
              <span className="text-white text-lg font-semibold">Sound Effects</span>
              <button
                onClick={toggleMute}
                className={`w-14 h-8 rounded-full transition-colors ${
                  isMuted ? "bg-gray-600" : "bg-green-500"
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full transition-transform ${
                    isMuted ? "translate-x-1" : "translate-x-7"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Music Toggle */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <span className="text-white text-lg font-semibold">Music</span>
              <button
                onClick={toggleMusicMute}
                className={`w-14 h-8 rounded-full transition-colors ${
                  isMusicMuted ? "bg-gray-600" : "bg-green-500"
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full transition-transform ${
                    isMusicMuted ? "translate-x-1" : "translate-x-7"
                  }`}
                />
              </button>
            </div>
          </div>
          
          {/* Difficulty */}
          <div className="mb-6">
            <div className="text-white text-lg font-semibold mb-3">Difficulty</div>
            <div className="flex flex-col gap-2">
              {["easy", "normal", "hard"].map((level) => (
                <button
                  key={level}
                  onClick={() => setDifficulty(level as "easy" | "normal" | "hard")}
                  className={`px-4 py-3 rounded-lg font-bold transition-colors ${
                    difficulty === level
                      ? "bg-blue-600 text-white"
                      : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </button>
              ))}
            </div>
            <p className="text-gray-400 text-sm mt-2">
              {difficulty === "easy" && "Slower speed, easier gameplay"}
              {difficulty === "normal" && "Balanced speed and challenge"}
              {difficulty === "hard" && "Fast speed, maximum challenge"}
            </p>
          </div>
          
          {/* Color Theme */}
          <div className="mb-6">
            <div className="text-white text-lg font-semibold mb-3">Color Theme</div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "classic", name: "Classic", snake: "#3b82f6", food: "#ef4444" },
                { id: "neon", name: "Neon", snake: "#22d3ee", food: "#f0abfc" },
                { id: "retro", name: "Retro", snake: "#4ade80", food: "#fbbf24" },
                { id: "monochrome", name: "Mono", snake: "#ffffff", food: "#9ca3af" },
                { id: "sunset", name: "Sunset", snake: "#f97316", food: "#ec4899" },
              ].map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setColorTheme(theme.id as any)}
                  className={`px-3 py-3 rounded-lg font-bold transition-colors ${
                    colorTheme === theme.id
                      ? "bg-blue-600 text-white"
                      : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-2 justify-center">
                    <div className="flex gap-1">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.snake }}></div>
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.food }}></div>
                    </div>
                    <span className="text-sm">{theme.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full px-8 py-4 rounded-full text-lg font-bold text-gray-900 hover:scale-105 transition-transform"
            style={{ backgroundColor: "#c3f73a" }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
