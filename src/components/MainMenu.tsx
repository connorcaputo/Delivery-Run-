import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Play, Trophy, Wrench, Package, User, Ticket } from "lucide-react";
import { storage } from "../utils/storage";

interface MainMenuProps {
  onStartGame: (isHighway: boolean) => void;
  onHighScores: () => void;
  onCustomize: () => void;
  onPass: () => void;
}

export default function MainMenu({ onStartGame, onHighScores, onCustomize, onPass }: MainMenuProps) {
  const [nickname, setNickname] = useState(storage.getNickname());

  const handleSaveName = () => {
    storage.setNickname(nickname);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-900 border-slate-800 text-white">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 w-20 h-20 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Package className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-4xl font-black tracking-tight">Delivery Run</CardTitle>
          <CardDescription className="text-slate-400 text-base">Endless Delivery</CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Nickname Input */}
          <div className="space-y-2">
            <Label htmlFor="nickname" className="text-slate-300">Driver Name</Label>
            <div className="flex gap-2">
              <Input
                id="nickname"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                onBlur={handleSaveName}
                className="bg-slate-800 border-slate-700 text-white"
                placeholder="Enter name..."
              />
              <Button 
                size="icon" 
                variant="outline" 
                className="border-slate-700"
                onClick={handleSaveName}
              >
                <User className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Play Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => onStartGame(false)}
              className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg shadow-lg shadow-emerald-900/20"
            >
              <Play className="mr-2 h-5 w-5" />
              Play Normal
            </Button>
            <Button
              onClick={() => onStartGame(true)}
              className="w-full h-14 bg-red-600 hover:bg-red-700 text-white font-bold text-lg shadow-lg shadow-red-900/20"
            >
              <Play className="mr-2 h-5 w-5" />
              Play Highway
            </Button>
          </div>

          {/* Secondary Menu - 3 Columns */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            <Button
              onClick={onCustomize}
              variant="outline"
              className="h-12 bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white flex flex-col items-center justify-center gap-1"
            >
              <Wrench className="h-4 w-4" />
              <span className="text-xs">Garage</span>
            </Button>
            <Button
              onClick={onPass}
              variant="outline"
              className="h-12 bg-amber-500/10 border-amber-500/50 text-amber-400 hover:bg-amber-500/20 hover:text-amber-300 flex flex-col items-center justify-center gap-1"
            >
              <Ticket className="h-4 w-4" />
              <span className="text-xs">Pass</span>
            </Button>
            <Button
              onClick={onHighScores}
              variant="outline"
              className="h-12 bg-purple-500/10 border-purple-500/50 text-purple-400 hover:bg-purple-500/20 hover:text-purple-300 flex flex-col items-center justify-center gap-1"
            >
              <Trophy className="h-4 w-4" />
              <span className="text-xs">Rank</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}