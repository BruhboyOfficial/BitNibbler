import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
export type GamePhase = "menu" | "playing" | "paused" | "gameover";
export type Difficulty = "easy" | "normal" | "hard";
export type ColorTheme = "classic" | "neon" | "retro" | "monochrome" | "sunset";

export interface Position {
  x: number;
  y: number;
}

export interface ColorScheme {
  snake: string;
  food: string;
}

interface SnakeGameState {
  phase: GamePhase;
  snake: Position[];
  direction: Direction;
  nextDirection: Direction;
  food: Position;
  score: number;
  highScore: number;
  lives: number;
  gridSize: number;
  gameSpeed: number;
  difficulty: Difficulty;
  isPaused: boolean;
  colorTheme: ColorTheme;
  
  // Actions
  startGame: () => void;
  resetGame: () => void;
  respawnSnake: () => void;
  setDirection: (direction: Direction) => void;
  moveSnake: () => void;
  endGame: () => void;
  backToMenu: () => void;
  setDifficulty: (difficulty: Difficulty) => void;
  togglePause: () => void;
  setColorTheme: (theme: ColorTheme) => void;
  getColors: () => ColorScheme;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
];
const INITIAL_DIRECTION: Direction = "RIGHT";
const INITIAL_LIVES = 3;

const DIFFICULTY_SPEEDS = {
  easy: 200,
  normal: 150,
  hard: 100,
};

const COLOR_THEMES: Record<ColorTheme, ColorScheme> = {
  classic: { snake: "#3b82f6", food: "#ef4444" }, // Blue & Red
  neon: { snake: "#22d3ee", food: "#f0abfc" }, // Cyan & Pink
  retro: { snake: "#4ade80", food: "#fbbf24" }, // Green & Yellow
  monochrome: { snake: "#ffffff", food: "#9ca3af" }, // White & Gray
  sunset: { snake: "#f97316", food: "#ec4899" }, // Orange & Magenta
};

function getRandomFood(snake: Position[], gridSize: number): Position {
  let food: Position;
  let isOnSnake = true;
  
  while (isOnSnake) {
    food = {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize),
    };
    
    isOnSnake = snake.some(segment => segment.x === food.x && segment.y === food.y);
  }
  
  return food!;
}

export const useSnakeGame = create<SnakeGameState>()(
  subscribeWithSelector((set, get) => ({
    phase: "menu",
    snake: INITIAL_SNAKE,
    direction: INITIAL_DIRECTION,
    nextDirection: INITIAL_DIRECTION,
    food: getRandomFood(INITIAL_SNAKE, GRID_SIZE),
    score: 0,
    highScore: parseInt(localStorage.getItem("snakeHighScore") || "0"),
    lives: INITIAL_LIVES,
    gridSize: GRID_SIZE,
    gameSpeed: 150,
    difficulty: (localStorage.getItem("snakeDifficulty") as Difficulty) || "normal",
    isPaused: false,
    colorTheme: (localStorage.getItem("snakeColorTheme") as ColorTheme) || "classic",
    
    startGame: () => {
      const { difficulty } = get();
      const initialSnake = INITIAL_SNAKE;
      const initialSpeed = DIFFICULTY_SPEEDS[difficulty];
      set({
        phase: "playing",
        snake: initialSnake,
        direction: INITIAL_DIRECTION,
        nextDirection: INITIAL_DIRECTION,
        food: getRandomFood(initialSnake, GRID_SIZE),
        score: 0,
        lives: INITIAL_LIVES,
        gameSpeed: initialSpeed,
        isPaused: false,
      });
    },
    
    resetGame: () => {
      const { difficulty } = get();
      const initialSnake = INITIAL_SNAKE;
      const initialSpeed = DIFFICULTY_SPEEDS[difficulty];
      set({
        phase: "playing",
        snake: initialSnake,
        direction: INITIAL_DIRECTION,
        nextDirection: INITIAL_DIRECTION,
        food: getRandomFood(initialSnake, GRID_SIZE),
        score: 0,
        lives: INITIAL_LIVES,
        gameSpeed: initialSpeed,
        isPaused: false,
      });
    },
    
    respawnSnake: () => {
      const { difficulty } = get();
      const initialSnake = INITIAL_SNAKE;
      const initialSpeed = DIFFICULTY_SPEEDS[difficulty];
      set({
        phase: "playing",
        snake: initialSnake,
        direction: INITIAL_DIRECTION,
        nextDirection: INITIAL_DIRECTION,
        food: getRandomFood(initialSnake, GRID_SIZE),
        // Preserve current lives and score
        // Reset speed to difficulty base speed
        gameSpeed: initialSpeed,
      });
    },
    
    setDirection: (newDirection: Direction) => {
      const { direction } = get();
      
      // Prevent 180 degree turns
      const opposites: Record<Direction, Direction> = {
        UP: "DOWN",
        DOWN: "UP",
        LEFT: "RIGHT",
        RIGHT: "LEFT",
      };
      
      if (opposites[direction] !== newDirection) {
        set({ nextDirection: newDirection });
      }
    },
    
    moveSnake: () => {
      const { snake, nextDirection, food, gridSize, score, lives, highScore } = get();
      
      // Update direction
      set({ direction: nextDirection });
      
      const head = snake[0];
      let newHead: Position;
      
      // Calculate new head position based on direction
      switch (nextDirection) {
        case "UP":
          newHead = { x: head.x, y: head.y - 1 };
          break;
        case "DOWN":
          newHead = { x: head.x, y: head.y + 1 };
          break;
        case "LEFT":
          newHead = { x: head.x - 1, y: head.y };
          break;
        case "RIGHT":
          newHead = { x: head.x + 1, y: head.y };
          break;
      }
      
      // Check wall collision
      if (newHead.x < 0 || newHead.x >= gridSize || newHead.y < 0 || newHead.y >= gridSize) {
        const newLives = lives - 1;
        set({ lives: newLives });
        if (newLives <= 0) {
          get().endGame();
        } else {
          get().respawnSnake();
        }
        return;
      }
      
      // Check self collision
      if (snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        const newLives = lives - 1;
        set({ lives: newLives });
        if (newLives <= 0) {
          get().endGame();
        } else {
          get().respawnSnake();
        }
        return;
      }
      
      // Check food collision
      const ateFood = newHead.x === food.x && newHead.y === food.y;
      
      let newSnake: Position[];
      if (ateFood) {
        // Grow snake
        newSnake = [newHead, ...snake];
        const newScore = score + 10;
        const newHighScore = Math.max(highScore, newScore);
        
        // Save high score to localStorage
        localStorage.setItem("snakeHighScore", newHighScore.toString());
        
        // Increase speed slightly
        const newSpeed = Math.max(50, get().gameSpeed - 2);
        
        set({
          snake: newSnake,
          food: getRandomFood(newSnake, gridSize),
          score: newScore,
          highScore: newHighScore,
          gameSpeed: newSpeed,
        });
      } else {
        // Move snake
        newSnake = [newHead, ...snake.slice(0, -1)];
        set({ snake: newSnake });
      }
    },
    
    endGame: () => {
      set({ phase: "gameover" });
    },
    
    backToMenu: () => {
      set({ phase: "menu", isPaused: false });
    },
    
    setDifficulty: (difficulty: Difficulty) => {
      localStorage.setItem("snakeDifficulty", difficulty);
      set({ difficulty });
    },
    
    togglePause: () => {
      const { phase, isPaused } = get();
      if (phase === "playing") {
        set({ isPaused: !isPaused });
      }
    },
    
    setColorTheme: (theme: ColorTheme) => {
      localStorage.setItem("snakeColorTheme", theme);
      set({ colorTheme: theme });
    },
    
    getColors: () => {
      const { colorTheme } = get();
      return COLOR_THEMES[colorTheme];
    },
  }))
);
