import { useState } from "react";
import styled from "styled-components";
import StartGame from "./assets/components/StartGame";
import "../src/App.css";
import GamePlay from "./assets/components/GamePlay";

function App() {
  const [isGameStarted, setIsGameStarted] = useState(false);

  const toggleGamePlay = () => {
    setIsGameStarted((prev) => !prev);
  };

  return (
    <>{isGameStarted ? <GamePlay /> : <StartGame toggle={toggleGamePlay} />}</>
  );
}

export default App;
