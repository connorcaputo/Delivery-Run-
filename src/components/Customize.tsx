import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { ArrowLeft, Lock, Check } from "lucide-react";
import { storage } from "../utils/storage";
import { TRUCK_COLORS, DECALS, PASS_REWARDS } from "../utils/constants";
import { TruckConfig } from "../types/game";

interface CustomizeProps {
  onBack: () => void;
}

export default function Customize({ onBack }: CustomizeProps) {
  const [nickname, setNickname] = useState(storage.getNickname());
  const [selectedColor, setSelectedColor] = useState(storage.getTruckConfig().color);
  const [selectedDecal, setSelectedDecal] = useState(storage.getTruckConfig().decal);
  const passProgress = storage.getPassProgress();

  const handleSave = () => {
    storage.setNickname(nickname);
    storage.setTruckConfig({ color: selectedColor, decal: selectedDecal });
    onBack();
  };

  const handleClaim = (level: number, cost: number) => {
    if (passProgress.checks >= cost && !passProgress.claimedLevels.includes(level)) {
      storage.claimReward(level);
      window.location.reload(); // Simple reload to refresh state
    }
  };

  const isRewardClaimed = (level: number) => passProgress.claimedLevels.includes(level);
  const canClaimReward = (level: number, cost: number) => passProgress.checks >= cost && !isRewardClaimed(level);

  return (
    <div className="min-h-screen bg-slate-950 p-4 text-white overflow-y-auto">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-slate-400 hover:text-white">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold">Garage & Pass</h1>
        </div>

        {/* Truck Pass Section */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-amber-400">Truck Pass</CardTitle>
            <CardDescription>
              Collect checks in-game to unlock rewards. Current Checks: <span className="text-white font-bold">{passProgress.checks}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {PASS_REWARDS.map((reward) => {
                const isClaimed = isRewardClaimed(reward.level);
                const canClaim = canClaimReward(reward.level, reward.cost);
                
                let rewardName = "";
                if (reward.type === 'color') {
                  const c = TRUCK_COLORS.find(col => col.id === reward.id);
                  rewardName = c ? c.name : "Color";
                } else {
                  const d = DECALS.find(dec => dec.id === reward.id);
                  rewardName = d ? d.name : "Decal";
                }

                return (
                  <div 
                    key={reward.level} 
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      isClaimed 
                        ? 'bg-emerald-900/20 border-emerald-800' 
                        : canClaim 
                          ? 'bg-amber-900/20 border-amber-800' 
                          : 'bg-slate-800 border-slate-700 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center font-bold">
                        {reward.level}
                      </div>
                      <div>
                        <div className="font-medium">{rewardName}</div>
                        <div className="text-xs text-slate-400">Cost: {reward.cost} Checks</div>
                      </div>
                    </div>
                    <div>
                      {isClaimed ? (
                        <div className="flex items-center gap-1 text-emerald-400 text-sm font-medium">
                          <Check className="h-4 w-4" /> Claimed
                        </div>
                      ) : canClaim ? (
                        <Button 
                          size="sm" 
                          className="bg-amber-500 hover:bg-amber-600 text-black font-bold"
                          onClick={() => handleClaim(reward.level, reward.cost)}
                        >
                          Claim
                        </Button>
                      ) : (
                        <Lock className="h-4 w-4 text-slate-500" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Truck Preview */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle>Truck Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center mb-6">
              <div className={`relative w-32 h-40 ${selectedColor} rounded-lg border-4 border-slate-900 flex items-center justify-center`}>
                <div className="text-5xl">{DECALS.find(d => d.id === selectedDecal)?.icon}</div>
                <div className="absolute bottom-0 left-2 w-6 h-6 bg-black rounded-full"></div>
                <div className="absolute bottom-0 right-2 w-6 h-6 bg-black rounded-full"></div>
              </div>
            </div>

            {/* Color Selection */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-slate-400">Paint Job</h3>
              <div className="flex flex-wrap gap-2">
                {TRUCK_COLORS.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color.value)}
                    className={`w-10 h-10 rounded-lg border-2 transition-all ${
                      selectedColor === color.value 
                        ? 'border-white scale-110' 
                        : 'border-transparent hover:scale-105'
                    } ${color.value}`}
                  />
                ))}
              </div>
            </div>

            {/* Decal Selection */}
            <div className="space-y-3 mt-6">
              <h3 className="text-sm font-medium text-slate-400">Decals</h3>
              <div className="grid grid-cols-4 gap-2">
                {DECALS.map((decal) => (
                  <button
                    key={decal.id}
                    onClick={() => setSelectedDecal(decal.id)}
                    className={`h-16 rounded-lg border-2 flex items-center justify-center text-2xl transition-all ${
                      selectedDecal === decal.id 
                        ? 'border-white bg-slate-800' 
                        : 'border-slate-700 bg-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    {decal.icon}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Button 
          onClick={handleSave}
          className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 font-bold"
        >
          Save Configuration
        </Button>
      </div>
    </div>
  );
}