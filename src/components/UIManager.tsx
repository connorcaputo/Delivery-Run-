import { Button } from "../components/ui/button";
import { Pause, Home, Package, Shield, Zap } from "lucide-react";

interface UIManagerProps {
  score: number;
  bags: number;
  level: number;
  shieldActive: boolean;
  gunActive: boolean;
  gunCooldown: number;
  onExit: () => void;
}

export default function UIManager({ score, bags, level, shieldActive, gunActive, gunCooldown, onExit }: UIManagerProps) {
  return (
    <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start pointer-events-none">
      {/* Left Stats */}
      <div className="space-y-2">
        <div className="bg-slate-900/80 backdrop-blur px-4 py-2 rounded-lg border border-slate-700">
          <div className="text-xs text-slate-400">SCORE</div>
          <div className="text-xl font-bold text-amber-400">{score.toLocaleString()}</div>
        </div>
        
        <div className="bg-slate-900/80 backdrop-blur px-4 py-2 rounded-lg border border-slate-700 flex items-center gap-2">
          <Package className="h-4 w-4 text-amber-600" />
          <div>
            <div className="text-xs text-slate-400">PACKAGES</div>
            <div className="text-lg font-bold text-white">{bags}</div>
          </div>
        </div>

        <div className="bg-slate-900/80 backdrop-blur px-4 py-2 rounded-lg border border-slate-700">
          <div className="text-xs text-slate-400">LEVEL</div>
          <div className="text-lg font-bold text-emerald-400">{level}</div>
        </div>
      </div>

      {/* Right Stats & Controls */}
      <div className="flex flex-col items-end gap-2">
        {/* Powerup Status */}
        <div className="bg-slate-900/80 backdrop-blur px-4 py-2 rounded-lg border border-slate-700 space-y-1">
          {shieldActive && (
            <div className="flex items-center gap-2 text-blue-400">
              <Shield className="h-4 w-4" />
              <span className="text-sm font-bold">SHIELD ACTIVE</span>
            </div>
          )}
          {gunActive && (
            <div className="flex items-center gap-2 text-red-400">
              <Zap className="h-4 w-4" />
              <span className="text-sm font-bold">GUN ACTIVE</span>
            </div>
          )}
          {!shieldActive && !gunActive && bags >= 3 && (
            <div className="text-xs text-slate-400">Press SPACE for Powerup</div>
          )}
        </div>

        {/* Menu Button */}
        <Button 
          variant="outline" 
          size="icon"
          onClick={onExit}
          className="pointer-events-auto bg-slate-900/80 border-slate-700 hover:bg-slate-800"
        >
          <Home className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}