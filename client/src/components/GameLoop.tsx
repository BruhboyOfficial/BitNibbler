import { useEffect, useRef } from "react";
import { useSnakeGame } from "@/lib/stores/useSnakeGame";

export function GameLoop() {
  const phase = useSnakeGame(state => state.phase);
  const gameSpeed = useSnakeGame(state => state.gameSpeed);
  const isPaused = useSnakeGame(state => state.isPaused);
  const moveSnake = useSnakeGame(state => state.moveSnake);
  const intervalRef = useRef<number | null>(null);
  
  useEffect(() => {
    if (phase === "playing" && !isPaused) {
      // Clear any existing interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      
      // Start game loop
      intervalRef.current = window.setInterval(() => {
        moveSnake();
      }, gameSpeed);
      
      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    } else {
      // Clear interval when not playing or paused
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
  }, [phase, isPaused, gameSpeed, moveSnake]);
  
  return null;
}
