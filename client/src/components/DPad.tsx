import { useSnakeGame, type Direction } from "@/lib/stores/useSnakeGame";

interface DPadProps {
  className?: string;
}

export function DPad({ className = "" }: DPadProps) {
  const setDirection = useSnakeGame(state => state.setDirection);

  const handleDirection = (direction: Direction) => {
    setDirection(direction);
  };

  return (
    <div className={`flex items-center justify-center select-none ${className}`}>
      <div className="relative w-48 h-48">
        <button
          onClick={() => handleDirection("UP")}
          onTouchStart={(e) => { e.preventDefault(); handleDirection("UP"); }}
          className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-t-2xl flex items-center justify-center active:opacity-70 transition-opacity"
          style={{ backgroundColor: "#d4cfc0" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 8L8 12H16L12 8Z" fill="#6b6458" />
          </svg>
        </button>

        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16"
          style={{ backgroundColor: "#d4cfc0" }}
        />

        <button
          onClick={() => handleDirection("LEFT")}
          onTouchStart={(e) => { e.preventDefault(); handleDirection("LEFT"); }}
          className="absolute top-1/2 left-0 transform -translate-y-1/2 w-16 h-16 rounded-l-2xl flex items-center justify-center active:opacity-70 transition-opacity"
          style={{ backgroundColor: "#d4cfc0" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M8 12L12 8V16L8 12Z" fill="#6b6458" />
          </svg>
        </button>

        <button
          onClick={() => handleDirection("RIGHT")}
          onTouchStart={(e) => { e.preventDefault(); handleDirection("RIGHT"); }}
          className="absolute top-1/2 right-0 transform -translate-y-1/2 w-16 h-16 rounded-r-2xl flex items-center justify-center active:opacity-70 transition-opacity"
          style={{ backgroundColor: "#d4cfc0" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M16 12L12 16V8L16 12Z" fill="#6b6458" />
          </svg>
        </button>

        <button
          onClick={() => handleDirection("DOWN")}
          onTouchStart={(e) => { e.preventDefault(); handleDirection("DOWN"); }}
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-b-2xl flex items-center justify-center active:opacity-70 transition-opacity"
          style={{ backgroundColor: "#d4cfc0" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 16L16 12H8L12 16Z" fill="#6b6458" />
          </svg>
        </button>
      </div>
    </div>
  );
}
