import { useState } from "react";
import MainMenu from "@/pages/MainMenu";
import Game from "@/pages/Game";

export type GameState = "menu" | "playing";

export default function App() {
  const [gameState, setGameState] = useState<GameState>("menu");

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden", background: "#000" }}>
      {gameState === "menu" && <MainMenu onPlay={() => setGameState("playing")} />}
      {gameState === "playing" && <Game onMenu={() => setGameState("menu")} />}
    </div>
  );
}
