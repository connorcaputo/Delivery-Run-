import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { storage } from "../utils/storage";
import { ArrowLeft, Lock, Check, Gift, Truck as TruckIcon } from "lucide-react";
import { TRUCK_COLORS, DECALS } from "../utils/gameConstants";

interface PassTier {
  id: string;
  bagsRequired: number;
  rewardType: "color" | "decal";
  rewardId: string;
  rewardName: string;
}

const PASS_TIERS: PassTier[] = [
  { id: "tier1", bagsRequired: 10, rewardType: "decal", rewardId: "shield", rewardName: "Shield Decal" },
  { id: "tier2", bagsRequired: 25, rewardType: "color", rewardId: "red", rewardName: "Fire Engine Red" },
  { id: "tier3", bagsRequired: 50, rewardType: "decal", rewardId: "heart", rewardName: "Heart Decal" },
  { id: "tier4", bagsRequired: 100, rewardType: "color", rewardId: "green", rewardName: "Eco Green" },
  { id: "tier5", bagsRequired: 200, rewardType: "decal", rewardId: "crown", rewardName: "Crown Decal" },
];

interface TruckPassProps {
  onBack: () => void;
}

export default function TruckPass({ onBack }: TruckPassProps) {
  const [totalBags, setTotalBags] = useState(0);
  const [claimedRewards, setClaimedRewards] = useState<string[]>([]);

  useEffect(() => {
    setTotalBags(storage.getTotalBags());
    setClaimedRewards(storage.getClaimedRewards());
  }, []);

  const handleClaim = (tier: PassTier) => {
    storage.claimReward(tier.id);
    setClaimedRewards([...claimedRewards, tier.id]);
  };

  const getProgress = () => {
    if (PASS_TIERS.length === 0) return 0;
    const maxBags = PASS_TIERS[PASS_TIERS.length - 1].bagsRequired;
    return Math.min((totalBags / maxBags) * 100, 100);
  };

  const getNextReward = () => {
    return PASS_TIERS.find(t => !claimedRewards.includes(t.id));
  };

  const nextReward = getNextReward();

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={onBack} className="text-slate-400 hover:text-white">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <h1 className="text-2xl font-bold text-white">Driver Rewards</h1>
          <div className="w-20" />
        </div>

        {/* Progress Overview */}
        <Card className="bg-gradient-to-br from-amber-900/20 to-slate-900 border-amber-700/50">
          <CardHeader>
            <CardTitle className="text-amber-400 flex items-center">
              <Gift className="mr-2 h-5 w-5" />
              Career Progress
            </CardTitle>
            <CardDescription className="text-slate-300">
              Collect bags across all runs to unlock exclusive items.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <div className="text-sm text-slate-400">Total Bags Collected</div>
                <div className="text-4xl font-bold text-white">{totalBags}</div>
              </div>
              {nextReward && (
                <div className="text-right">
                  <div className="text-sm text-amber-400">Next Reward</div>
                  <div className="text-sm text-white">{nextReward.bagsRequired - totalBags} bags to go</div>
                </div>
              )}
            </div>
            
            {/* Custom Progress Bar */}
            <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-500 ease-out"
                style={{ width: `${getProgress()}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Tiers List */}
        <div className="space-y-4">
          {PASS_TIERS.map((tier, index) => {
            const isUnlocked = totalBags >= tier.bagsRequired;
            const isClaimed = claimedRewards.includes(tier.id);
            
            // Get visual details for the reward
            let rewardVisual: React.ReactNode;
            if (tier.rewardType === "color") {
              const colorData = TRUCK_COLORS.find(c => c.id === tier.rewardId);
              rewardVisual = (
                <div className={`w-8 h-8 rounded-md border-2 border-slate-600 ${colorData?.preview || "bg-gray-500"}`} />
              );
            } else {
              // Simplified icon representation
              rewardVisual = (
                <div className="w-8 h-8 rounded-md bg-slate-800 flex items-center justify-center border border-slate-600">
                  <TruckIcon className="h-4 w-4 text-slate-400" />
                </div>
              );
            }

            return (
              <Card 
                key={tier.id} 
                className={`transition-all ${
                  isClaimed 
                    ? "bg-slate-900/50 border-slate-800 opacity-60" 
                    : isUnlocked 
                    ? "bg-slate-900 border-amber-600/50 shadow-lg shadow-amber-900/10" 
                    : "bg-slate-900/50 border-slate-800"
                }`}
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      {rewardVisual}
                      {isClaimed && (
                        <div className="absolute -top-1 -right-1 bg-green-500 rounded-full p-0.5">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      )}
                      {!isUnlocked && (
                        <div className="absolute inset-0 bg-slate-950/60 rounded-md flex items-center justify-center">
                          <Lock className="h-4 w-4 text-slate-500" />
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <div className="font-semibold text-white flex items-center gap-2">
                        {tier.rewardName}
                        {isClaimed && <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">Claimed</span>}
                      </div>
                      <div className="text-sm text-slate-400">
                        {tier.bagsRequired} Bags Required
                      </div>
                    </div>
                  </div>

                  <Button
                    disabled={!isUnlocked || isClaimed}
                    onClick={() => handleClaim(tier)}
                    variant={isUnlocked && !isClaimed ? "default" : "secondary"}
                    className={isUnlocked && !isClaimed ? "bg-amber-500 hover:bg-amber-600 text-black" : ""}
                  >
                    {isClaimed ? "Claimed" : isUnlocked ? "Claim" : "Locked"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}