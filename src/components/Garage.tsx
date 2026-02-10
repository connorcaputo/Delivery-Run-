import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { storage, TruckConfig } from "../utils/storage";
import { TRUCK_COLORS, DECALS } from "../utils/gameConstants";
import { ArrowLeft, Lock, Check, Palette, Sticker } from "lucide-react";
import * as Icons from "lucide-react";

interface GarageProps {
  onBack: () => void;
}

export default function Garage({ onBack }: GarageProps) {
  const [selectedColor, setSelectedColor] = useState("yellow");
  const [selectedDecal, setSelectedDecal] = useState("flag");
  const [currentConfig, setCurrentConfig] = useState<TruckConfig | null>(null);
  const maxLevel = storage.getMaxLevel();

  useEffect(() => {
    const config = storage.getTruckConfig();
    setCurrentConfig(config);
    setSelectedColor(config.color);
    setSelectedDecal(config.decal);
  }, []);

  const handleSave = () => {
    storage.setTruckConfig({ color: selectedColor, decal: selectedDecal });
    onBack();
  };

  const getIconComponent = (iconName: string) => {
    // @ts-ignore
    return Icons[iconName] ? Icons[iconName] : Icons.Star;
  };

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={onBack} className="text-slate-400 hover:text-white">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Menu
          </Button>
          <h1 className="text-2xl font-bold text-white">Truck Garage</h1>
          <div className="w-24" /> {/* Spacer for balance */}
        </div>

        {/* Preview Area */}
        <Card className="bg-slate-900 border-slate-800 overflow-hidden">
          <CardContent className="p-8 flex justify-center items-center bg-gradient-to-b from-slate-800 to-slate-900 min-h-48">
            <div className="relative">
              {/* Truck Body */}
              <div className={`w-32 h-48 rounded-lg shadow-2xl flex flex-col items-center justify-end pb-4 transition-colors duration-300 ${
                TRUCK_COLORS.find(c => c.id === selectedColor)?.value || "bg-yellow-500"
              }`}>
                {/* Cab */}
                <div className="absolute top-0 left-0 w-full h-16 bg-slate-950 rounded-t-lg flex items-center justify-center">
                  <div className="w-10 h-6 bg-sky-400 rounded-sm opacity-80" />
                </div>
                
                {/* Decal */}
                <div className="relative z-10 mb-4">
                  {(() => {
                    const IconComp = getIconComponent(DECALS.find(d => d.id === selectedDecal)?.icon || "Star");
                    return <IconComp className="h-16 w-16 text-white drop-shadow-lg" />;
                  })()}
                </div>

                {/* Wheels */}
                <div className="absolute -bottom-2 left-2 w-6 h-6 bg-gray-900 rounded-full border-2 border-gray-700" />
                <div className="absolute -bottom-2 right-2 w-6 h-6 bg-gray-900 rounded-full border-2 border-gray-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Color Selection */}
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Palette className="mr-2 h-5 w-5 text-amber-500" />
                Paint Job
              </CardTitle>
              <CardDescription className="text-slate-400">Choose your truck's color</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {TRUCK_COLORS.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color.id)}
                    className={`relative h-16 rounded-lg border-2 transition-all ${
                      selectedColor === color.id
                        ? "border-amber-500 ring-2 ring-amber-500/50"
                        : "border-slate-700 hover:border-slate-600"
                    }`}
                  >
                    <div className={`w-full h-full rounded-md ${color.preview}`} />
                    {selectedColor === color.id && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-lg">
                        <Check className="h-6 w-6 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Decal Selection */}
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Sticker className="mr-2 h-5 w-5 text-purple-500" />
                Decals
              </CardTitle>
              <CardDescription className="text-slate-400">
                Unlocked by reaching levels (Current: Lvl {maxLevel})
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-2">
                {DECALS.map((decal) => {
                  const isLocked = maxLevel < decal.unlockLevel;
                  const IconComp = getIconComponent(decal.icon);
                  
                  return (
                    <button
                      key={decal.id}
                      disabled={isLocked}
                      onClick={() => !isLocked && setSelectedDecal(decal.id)}
                      className={`relative h-16 rounded-lg border-2 transition-all flex flex-col items-center justify-center ${
                        isLocked
                          ? "border-slate-800 bg-slate-950 opacity-50 cursor-not-allowed"
                          : selectedDecal === decal.id
                          ? "border-purple-500 bg-purple-500/10 ring-2 ring-purple-500/50"
                          : "border-slate-700 bg-slate-800 hover:border-slate-600 hover:bg-slate-750"
                      }`}
                    >
                      <IconComp className={`h-6 w-6 ${isLocked ? "text-slate-600" : "text-slate-300"}`} />
                      {isLocked && (
                        <Lock className="absolute top-1 right-1 h-3 w-3 text-slate-600" />
                      )}
                      {selectedDecal === decal.id && !isLocked && (
                        <Check className="absolute bottom-1 h-3 w-3 text-purple-400" />
                      )}
                      <span className="text-[10px] text-slate-500 mt-1">
                        Lvl {decal.unlockLevel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Save Button */}
        <div className="flex justify-center">
          <Button 
            onClick={handleSave}
            size="lg"
            className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-12"
          >
            Save Configuration
          </Button>
        </div>
      </div>
    </div>
  );
}