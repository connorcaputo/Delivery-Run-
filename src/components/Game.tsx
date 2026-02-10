import { useState, useEffect, useRef, useCallback } from "react";
import { Lane, GameObject } from "../types/game";
import { BASE_SPEED, HIGHWAY_SPEED_MULTIPLIER, SPAWN_RATE_BASE, COLORS, DECALS } from "../utils/constants";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Shield, Zap, ArrowLeft, Package, Trash2, Archive } from "lucide-react";
import { storage } from "../utils/storage";

interface GameProps {
  isHighwayMode: boolean;
  onGameOver: (score: number, bags: number) => void;
  onBack: () => void;
}

export default function Game({ isHighwayMode, onGameOver, onBack }: GameProps) {
  const [truckLane, setTruckLane] = useState<Lane>(1);
  const [objects, setObjects] = useState<GameObject[]>([]);
  const [score, setScore] = useState(0);
  const [bags, setBags] = useState(0);
  const [level, setLevel] = useState(1);
  
  // Inventory
  const [inventory, setInventory] = useState({ shields: 0, guns: 0 });
  
  // Active Power-ups
  const [activeShield, setActiveShield] = useState(false);
  const [isRaining, setIsRaining] = useState(false);
  
  const truckConfig = storage.getTruckConfig();
  
  const gameLoopRef = useRef<number>();
  const frameCountRef = useRef(0);
  const speedRef = useRef(BASE_SPEED * (isHighwayMode ? HIGHWAY_SPEED_MULTIPLIER : 1));
  const isPlayingRef = useRef(true);

  // Level progression
  useEffect(() => {
    const newLevel = Math.floor(bags / 5) + 1;
    if (newLevel !== level) {
      setLevel(newLevel);
      const speedMultiplier = Math.min(1 + (newLevel - 1) * 0.1, 3);
      speedRef.current = BASE_SPEED * (isHighwayMode ? HIGHWAY_SPEED_MULTIPLIER : 1) * speedMultiplier;
    }
  }, [bags, level, isHighwayMode]);

  const handleMove = useCallback((direction: 'left' | 'right') => {
    if (!isPlayingRef.current) return;
    setTruckLane((prev) => {
      if (direction === 'left' && prev > 0) return (prev - 1) as Lane;
      if (direction === 'right' && prev < 2) return (prev + 1) as Lane;
      return prev;
    });
  }, []);

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (!isPlayingRef.current) return;
    const key = e.key.toLowerCase();
    if (key === 'arrowleft' || key === 'a') handleMove('left');
    if (key === 'arrowright' || key === 'd') handleMove('right');
    
    if (key === 'q') {
      if (inventory.shields > 0 && !activeShield) {
        setInventory(prev => ({ ...prev, shields: prev.shields - 1 }));
        setActiveShield(true);
      }
    }
    
    if (key === 'w') {
      if (inventory.guns > 0) {
        setInventory(prev => ({ ...prev, guns: prev.guns - 1 }));
        const truckY = window.innerHeight - 200;
        setObjects(prev => [...prev, {
          id: `bullet-${Date.now()}-${Math.random()}`,
          lane: truckLane,
          y: truckY,
          type: 'bullet'
        }]);
      }
    }
  }, [inventory, activeShield, handleMove, truckLane]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    const loop = () => {
      if (!isPlayingRef.current) return;

      frameCountRef.current++;
      
      if (frameCountRef.current % 10 === 0) {
        setScore(s => s + 1);
      }

      // Spawning
      if (!isRaining) {
        const currentSpawnRate = Math.max(20, SPAWN_RATE_BASE - (level * 2));
        if (frameCountRef.current % currentSpawnRate === 0) {
          const lane = Math.floor(Math.random() * 3) as Lane;
          const rand = Math.random();
          
          let type: GameObject['type'] = 'bag';
          
          if (rand < 0.25) type = 'can';
          else if (rand > 0.96) type = 'dumpster';
          else if (rand > 0.94 && rand < 0.96) type = 'shield';
          else if (rand > 0.92 && rand < 0.94) type = 'gun';
          else type = 'bag';

          setObjects(prev => [...prev, {
            id: `${Date.now()}-${Math.random()}`,
            lane,
            y: -100,
            type
          }]);
        }
      }

      // Update Objects & Collision Logic
      setObjects(prev => {
        const objectsToRemove = new Set<string>();
        
        // Move objects
        const movedObjects = prev.map(obj => {
          let speed = speedRef.current;
          // Bags fall faster during rain
          if (obj.type === 'bag' && isRaining) {
            speed *= 1.5;
          }
          
          if (obj.type === 'bullet') {
            return { ...obj, y: obj.y - 15 };
          }
          return { ...obj, y: obj.y + speed };
        });

        const truckY = window.innerHeight - 200;

        // Collision Detection
        movedObjects.forEach(obj => {
          // Bullet vs Can
          if (obj.type === 'bullet') {
            const hitCan = movedObjects.find(o => 
              o.type === 'can' && 
              o.lane === obj.lane && 
              Math.abs(o.y - obj.y) < 40
            );
            if (hitCan) {
              objectsToRemove.add(obj.id);
              objectsToRemove.add(hitCan.id);
            }
          }
          
          // Truck Collision
          else if (obj.y > truckY - 50 && obj.y < truckY + 50) {
            if (obj.lane === truckLane) {
              if (obj.type === 'bag') {
                objectsToRemove.add(obj.id);
                setBags(b => b + 1);
                storage.addTotalBags(1);
              } else if (obj.type === 'shield') {
                objectsToRemove.add(obj.id);
                setInventory(i => ({ ...i, shields: i.shields + 1 }));
              } else if (obj.type === 'gun') {
                objectsToRemove.add(obj.id);
                setInventory(i => ({ ...i, guns: i.guns + 1 }));
              } else if (obj.type === 'can') {
                objectsToRemove.add(obj.id);
                if (activeShield) {
                  setActiveShield(false);
                } else {
                  isPlayingRef.current = false;
                  onGameOver(score, bags);
                }
              } else if (obj.type === 'dumpster') {
                objectsToRemove.add(obj.id);
                setIsRaining(true);
              }
            }
          }
        });

        return movedObjects.filter(obj => 
          !objectsToRemove.has(obj.id) && 
          obj.y < window.innerHeight + 100 && 
          obj.y > -200
        );
      });

      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [level, truckLane, activeShield, score, bags, isRaining, onGameOver]);

  // Rain Effect Logic
  useEffect(() => {
    if (isRaining) {
      const rainInterval = setInterval(() => {
        if (!isPlayingRef.current) {
          clearInterval(rainInterval);
          return;
        }
        // Spawn bags rapidly during rain
        const lane = Math.floor(Math.random() * 3) as Lane;
        setObjects(prev => [...prev, {
          id: `rain-${Date.now()}-${Math.random()}`,
          lane,
          y: -100,
          type: 'bag'
        }]);
      }, 300); // Slightly faster spawn rate

      const timeout = setTimeout(() => {
        setIsRaining(false);
        clearInterval(rainInterval);
      }, 5000);

      return () => {
        clearInterval(rainInterval);
        clearTimeout(timeout);
      };
    }
  }, [isRaining]);

  const currentColorObj = COLORS.find(c => c.id === truckConfig.color);
  const currentDecal = DECALS.find(d => d.id === truckConfig.decal)?.icon;

  // Generate rain drops for visual effect
  const rainDrops = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 2}s`,
    duration: `${0.5 + Math.random() * 0.5}s`
  }));

  return (
    <div className="relative w-full h-screen bg-slate-800 overflow-hidden select-none font-sans">
      {/* Road */}
      <div className="absolute inset-0 bg-slate-700">
        <div className="absolute inset-0 flex">
          <div className="flex-1 border-r border-dashed border-white/30" />
          <div className="flex-1 border-r border-dashed border-white/30" />
          <div className="flex-1" />
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-4 bg-emerald-800" />
        <div className="absolute right-0 top-0 bottom-0 w-4 bg-emerald-800" />
      </div>

      {/* Rain Animation Overlay */}
      {isRaining && (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          {rainDrops.map(drop => (
            <div
              key={drop.id}
              className="absolute w-0.5 h-12 bg-white/40 rounded-full"
              style={{
                left: drop.left,
                top: '-50px',
                animation: `rain ${drop.duration} linear infinite`,
                animationDelay: drop.delay
              }}
            />
          ))}
          <style>{`
            @keyframes rain {
              0% { transform: translateY(-50px); opacity: 0; }
              10% { opacity: 1; }
              90% { opacity: 1; }
              100% { transform: translateY(100vh); opacity: 0; }
            }
          `}</style>
        </div>
      )}

      {/* Street Signs */}
      <div className="absolute top-1/4 left-2 w-2 h-32 bg-zinc-600 rounded origin-bottom -rotate-12 z-0">
        <div className="absolute -top-8 -left-4 w-10 h-10 bg-yellow-400 border-2 border-black rounded flex items-center justify-center text-[8px] font-bold">
          25
        </div>
      </div>
      <div className="absolute top-2/3 right-2 w-2 h-32 bg-zinc-600 rounded origin-bottom rotate-6 z-0">
        <div className="absolute -top-8 -left-4 w-10 h-10 bg-red-500 border-2 border-black rounded flex items-center justify-center text-[8px] font-bold">
          STOP
        </div>
      </div>

      {/* Objects */}
      <div className="absolute inset-0">
        {objects.map((obj) => (
          <div
            key={obj.id}
            className="absolute w-24 h-24 flex items-center justify-center transition-transform"
            style={{
              left: `${obj.lane * 33.33 + 16.66}%`,
              top: obj.y,
              transform: 'translate(-50%, -50%)'
            }}
          >
            {obj.type === 'bag' && (
              <div className={`relative w-16 h-16 bg-emerald-600 rounded-lg border-2 border-emerald-800 flex items-center justify-center shadow-lg ${isRaining ? 'animate-pulse' : ''}`}>
                <Package className="text-emerald-200 h-8 w-8" />
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-2 bg-emerald-500 rounded-t-full" />
                {/* Rain trail effect */}
                {isRaining && (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-1 h-8 bg-white/30 rounded-full blur-sm" />
                )}
              </div>
            )}
            {obj.type === 'can' && (
              <div className="relative w-16 h-16 bg-zinc-600 rounded-full border-4 border-zinc-800 flex items-center justify-center shadow-lg">
                <div className="w-12 h-2 bg-zinc-500 rounded-full absolute top-2" />
                <Trash2 className="text-zinc-300 h-8 w-8" />
              </div>
            )}
            {obj.type === 'shield' && (
              <div className="relative w-16 h-16 bg-blue-500 rounded-full border-2 border-blue-300 flex items-center justify-center shadow-lg animate-bounce">
                <Shield className="text-white h-8 w-8" />
              </div>
            )}
            {obj.type === 'gun' && (
              <div className="relative w-16 h-16 bg-yellow-500 rounded-lg border-2 border-yellow-300 flex items-center justify-center shadow-lg animate-pulse">
                <Zap className="text-black h-8 w-8" />
              </div>
            )}
            {obj.type === 'dumpster' && (
              <div className="relative w-20 h-20 bg-slate-500 rounded-lg border-4 border-slate-700 flex items-center justify-center shadow-2xl">
                <Archive className="text-slate-200 h-10 w-10" />
                <div className="absolute -top-1 w-full h-2 bg-slate-400 rounded-t" />
              </div>
            )}
            {obj.type === 'bullet' && (
              <div className="relative w-8 h-8 bg-yellow-400 rounded-full border-2 border-yellow-200 flex items-center justify-center shadow-lg animate-pulse">
                <Zap className="text-yellow-800 h-5 w-5 fill-yellow-800" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Truck */}
      <div 
        className="absolute bottom-24 w-24 h-32 transition-all duration-200 z-10"
        style={{ left: `${truckLane * 33.33 + 16.66}%`, transform: 'translate(-50%, 0)' }}
      >
        <div 
          className={`relative w-full h-full rounded-lg border-4 border-slate-900 flex items-center justify-center shadow-2xl ${currentColorObj?.class || 'bg-amber-400'}`}
          style={currentColorObj?.style}
        >
          {activeShield && (
            <div className="absolute inset-0 bg-blue-500/30 rounded-lg border-2 border-blue-400 animate-pulse" />
          )}
          <div className="text-4xl z-10">{currentDecal}</div>
        </div>
      </div>

      {/* HUD */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
        <div className="space-y-2">
          <div className="text-3xl font-black text-white drop-shadow-md">{score.toLocaleString()}</div>
          <div className="flex gap-2 items-center flex-wrap">
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-400 border-amber-500/30">
              Lvl {level}
            </Badge>
            <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              {bags} Bags
            </Badge>
          </div>
        </div>

        <div className="flex flex-col gap-2 items-end">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-slate-200 hover:text-white bg-slate-900/50">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <div className="flex flex-col gap-2 items-end">
            <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-700">
              <Shield className={`h-4 w-4 ${activeShield ? 'text-blue-400' : 'text-slate-400'}`} />
              <span className="text-sm font-bold text-white">{inventory.shields}</span>
              <span className="text-xs text-slate-500 ml-1">[Q]</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-700">
              <Zap className="text-yellow-400 h-4 w-4" />
              <span className="text-sm font-bold text-white">{inventory.guns}</span>
              <span className="text-xs text-slate-500 ml-1">[W]</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}