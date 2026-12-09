import { useEffect, useRef } from "react";
import { useSnakeGame } from "@/lib/stores/useSnakeGame";
import { useAudio } from "@/lib/stores/useAudio";

interface GameBoardProps {
  className?: string;
}

export function GameBoard({ className = "" }: GameBoardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const snake = useSnakeGame(state => state.snake);
  const food = useSnakeGame(state => state.food);
  const gridSize = useSnakeGame(state => state.gridSize);
  const getColors = useSnakeGame(state => state.getColors);
  const { playSuccess } = useAudio();

  const prevFoodRef = useRef(food);

  useEffect(() => {
    if (prevFoodRef.current.x !== food.x || prevFoodRef.current.y !== food.y) {
      playSuccess();
    }
    prevFoodRef.current = food;
  }, [food, playSuccess]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cellSize = canvas.width / gridSize;
    const colors = getColors();

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#1e40af";
    ctx.lineWidth = 1;
    for (let i = 0; i <= gridSize; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    ctx.fillStyle = colors.snake;
    snake.forEach(segment => {
      ctx.fillRect(segment.x * cellSize + 1, segment.y * cellSize + 1, cellSize - 2, cellSize - 2);
    });

    ctx.fillStyle = colors.food;
    ctx.fillRect(food.x * cellSize + 1, food.y * cellSize + 1, cellSize - 2, cellSize - 2);
  }, [snake, food, gridSize, getColors]);

  return (
    <div className={`gameboard-wrap ${className}`}>
      <canvas
        ref={canvasRef}
        width={600}
        height={600}
        className="border-4 border-blue-600"
        style={{
          backgroundColor: "#000000",
          imageRendering: "pixelated",
        }}
      />
    </div>
  );
}
