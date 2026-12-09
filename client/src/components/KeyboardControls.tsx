import { useEffect } from "react";
import { useSnakeGame, type Direction } from "@/lib/stores/useSnakeGame";

export function KeyboardControlsHandler() {
  const phase = useSnakeGame(state => state.phase);
  const isPaused = useSnakeGame(state => state.isPaused);
  const setDirection = useSnakeGame(state => state.setDirection);
  const togglePause = useSnakeGame(state => state.togglePause);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Pause/Resume with Space (only when playing)
      if (e.code === "Space" && phase === "playing") {
        e.preventDefault();
        togglePause();
        console.log("Pause toggled");
        return;
      }
      
      // Direction controls only when playing and not paused
      if (phase !== "playing" || isPaused) return;
      
      const directionMap: Record<string, Direction> = {
        ArrowUp: "UP",
        KeyW: "UP",
        ArrowDown: "DOWN",
        KeyS: "DOWN",
        ArrowLeft: "LEFT",
        KeyA: "LEFT",
        ArrowRight: "RIGHT",
        KeyD: "RIGHT",
      };
      
      const direction = directionMap[e.code];
      if (direction) {
        e.preventDefault();
        setDirection(direction);
        console.log("Key pressed:", e.code, "Direction:", direction);
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase, isPaused, setDirection, togglePause]);
  
  return null;
}
