import { useSnakeGame } from "./lib/stores/useSnakeGame";
import { useOrientation } from "./hooks/use-orientation";
import { StartScreen } from "./components/StartScreen";
import { GameBoard } from "./components/GameBoard";
import { GameHeader } from "./components/GameHeader";
import { GameOverScreen } from "./components/GameOverScreen";
import { PauseOverlay } from "./components/PauseOverlay";
import { DPad } from "./components/DPad";
import { GameLoop } from "./components/GameLoop";
import { KeyboardControlsHandler } from "./components/KeyboardControls";
import { SoundManager } from "./components/SoundManager";
import "@fontsource/inter";

const HEADER_H = 60;
const DPAD_PX = 224;

function GameScreen() {
  const isLandscape = useOrientation();

  return (
    <div className="fixed inset-0" style={{ backgroundColor: "#2d2d2d" }}>
      <GameHeader />

      {isLandscape ? (
        <div
          style={{
            position: "absolute", top: HEADER_H, left: 0, right: 0, bottom: 0,
            paddingBottom: "env(safe-area-inset-bottom, 0px)",
            display: "flex", flexDirection: "row", alignItems: "center",
          }}
        >
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <GameBoard />
          </div>
          <div style={{ width: DPAD_PX, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <DPad />
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "absolute", top: HEADER_H, left: 0, right: 0, bottom: 0,
            paddingBottom: "env(safe-area-inset-bottom, 0px)",
            display: "flex", flexDirection: "column", alignItems: "center",
          }}
        >
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <GameBoard />
          </div>
          <div style={{ height: DPAD_PX, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <DPad />
          </div>
        </div>
      )}

      <PauseOverlay />
    </div>
  );
}

function App() {
  const phase = useSnakeGame(state => state.phase);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative", overflow: "hidden" }}>
      <SoundManager />
      <GameLoop />
      <KeyboardControlsHandler />

      {phase === "menu" && <StartScreen />}

      {(phase === "playing" || phase === "paused") && <GameScreen />}

      {phase === "gameover" && (
        <>
          <GameScreen />
          <GameOverScreen />
        </>
      )}
    </div>
  );
}

export default App;
