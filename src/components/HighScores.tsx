import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ArrowLeft, Trophy, Medal, Trash2 } from "lucide-react";
import { storage } from "../utils/storage";

interface HighScore {
  nickname: string;
  score: number;
  date: string;
}

interface HighScoresProps {
  onBack: () => void;
}

export default function HighScores({ onBack }: HighScoresProps) {
  const [scores, setScores] = useState<HighScore[]>([]);

  const loadScores = () => {
    setScores(storage.getHighScores());
  };

  useEffect(() => {
    loadScores();
  }, []);

  const handleDelete = (index: number) => {
    if (confirm('Delete this record?')) {
      storage.deleteHighScore(index);
      loadScores();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 p-4 text-white overflow-y-auto">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-slate-400 hover:text-white">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Trophy className="text-amber-400" />
            Top Couriers
          </h1>
        </div>

        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-0">
            {scores.length === 0 ? (
              <div className="p-12 text-center text-slate-400">
                <Trophy className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>No records yet. Start delivering!</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-800">
                {scores.map((entry, index) => {
                  const isTop3 = index < 3;
                  const rankColors = [
                    "text-amber-400 bg-amber-400/10 border-amber-400/20",
                    "text-slate-300 bg-slate-300/10 border-slate-300/20",
                    "text-orange-400 bg-orange-400/10 border-orange-400/20"
                  ];

                  return (
                    <div
                      key={`${entry.nickname}-${entry.score}-${index}`}
                      className={`flex items-center justify-between p-4 hover:bg-slate-800/50 transition-colors group ${
                        isTop3 ? "bg-slate-800/30" : ""
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border ${
                            isTop3 ? rankColors[index] : "bg-slate-800 text-slate-500 border-slate-700"
                          }`}
                        >
                          {isTop3 ? <Medal className="h-4 w-4" /> : index + 1}
                        </div>
                        <div>
                          <div className="font-medium text-white">{entry.nickname}</div>
                          <div className="text-xs text-slate-400">{entry.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-xl font-bold text-amber-400">
                          {entry.score.toLocaleString()}
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-slate-600 hover:text-red-400 hover:bg-red-400/10 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => handleDelete(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}