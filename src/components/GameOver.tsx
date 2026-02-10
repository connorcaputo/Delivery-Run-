import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Trophy, RotateCcw, Home } from "lucide-react";
import { storage } from "../utils/storage";

interface GameOverProps {
  score: number;
  bagsCollected: number;
  onRestart: () => void;
  onMenu: () => void;
}

export default function GameOver({ score, bagsCollected, onRestart, onMenu }: GameOverProps) {
  const nickname = storage.getNickname();
  
  // Save score on mount
  useEffect(() => {
    storage.saveHighScore({
      nickname,
      score,
      date: new Date().toLocaleDateString()
    });
  }, [score, nickname]);

  const highScores = storage.getHighScores();
  const isHighScore = highScores.length > 0 && score >= highScores[0].score;

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-900 border-slate-800 text-white">
        <CardHeader className="text-center">
          <div className={`mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center ${
            isHighScore ? 'bg-amber-500/20' : 'bg-red-500/20'
          }`}>
            <Trophy className={`h-8 w-8 ${isHighScore ? 'text-amber-500' : 'text-red-500'}`} />
          </div>
          <CardTitle className="text-3xl">
            {isHighScore ? "New Record!" : "Delivery Complete"}
          </CardTitle>
          <CardDescription className="text-slate-400">
            {isHighScore ? "You've topped the charts!" : "Good run, courier."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-slate-800 rounded-lg p-4">
              <div className="text-sm text-slate-400">Score</div>
              <div className="text-2xl font-bold text-amber-400">{score.toLocaleString()}</div>
            </div>
            <div className="bg-slate-800 rounded-lg p-4">
              <div className="text-sm text-slate-400">Packages</div>
              <div className="text-2xl font-bold text-emerald-400">{bagsCollected}</div>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              onClick={onRestart}
              className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            >
              <RotateCcw className="mr-2 h-5 w-5" />
              Drive Again
            </Button>
            <Button
              onClick={onMenu}
              variant="outline"
              className="w-full h-12 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <Home className="mr-2 h-5 w-5" />
              Main Menu
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}