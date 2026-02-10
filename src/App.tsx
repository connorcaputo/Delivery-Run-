import { useState } from "react";
import MainMenu from "./components/MainMenu";
import Game from "./components/Game";
import GameOver from "./components/GameOver";
import Garage from "./components/Garage";
import TruckPass from "./components/TruckPass";
import HighScores from "./components/HighScores";
import { GameState } from "./types/game";

function App() {
  const [gameState, setGameState] = useState<GameState>({
    screen: 'menu',
    isHighwayMode: false,
    score: 0,
    level: 0,
    bagsCollected: 0,
    checksCollected: 0,
    gameActive: false
  });

  const handleStartGame = (isHighway: boolean) => {
    setGameState({
      screen: 'game',
      isHighwayMode: isHighway,
      score: 0,
      level: 1,
      bagsCollected: 0,
      checksCollected: 0,
      gameActive: true
    });
  };

  const handleGameOver = (score: number, bags: number) => {
    setGameState(prev => ({
      ...prev,
      screen: 'gameOver',
      score,
      bagsCollected: bags,
      gameActive: false
    }));
  };

  const renderScreen = () => {
    switch (gameState.screen) {
      case 'menu':
        return (
          <MainMenu 
            onStartGame={handleStartGame} 
            onHighScores={() => setGameState(prev => ({ ...prev, screen: 'highScores' }))}
            onCustomize={() => setGameState(prev => ({ ...prev, screen: 'customize' }))}
            onPass={() => setGameState(prev => ({ ...prev, screen: 'pass' }))}
          />
        );
      case 'game':
        return (
          <Game 
            isHighwayMode={gameState.isHighwayMode} 
            onGameOver={handleGameOver}
            onBack={() => setGameState(prev => ({ ...prev, screen: 'menu' }))}
          />
        );
      case 'gameOver':
        return (
          <GameOver 
            score={gameState.score} 
            bagsCollected={gameState.bagsCollected}
            onRestart={() => handleStartGame(gameState.isHighwayMode)}
            onMenu={() => setGameState(prev => ({ ...prev, screen: 'menu' }))}
          />
        );
      case 'customize':
        return <Garage onBack={() => setGameState(prev => ({ ...prev, screen: 'menu' }))} />;
      case 'pass':
        return <TruckPass onBack={() => setGameState(prev => ({ ...prev, screen: 'menu' }))} />;
      case 'highScores':
        return <HighScores onBack={() => setGameState(prev => ({ ...prev, screen: 'menu' }))} />;
      default:
        return <MainMenu onStartGame={handleStartGame} onHighScores={() => {}} onCustomize={() => {}} onPass={() => {}} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans">
      {renderScreen()}
    </div>
  );
}

export default App;