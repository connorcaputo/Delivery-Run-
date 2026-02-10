export const COLORS = [
  { id: 'red', name: 'Fire Engine Red', class: 'bg-red-500' },
  { id: 'blue', name: 'Ocean Blue', class: 'bg-blue-500' },
  { id: 'green', name: 'Forest Green', class: 'bg-emerald-500' },
  { id: 'yellow', name: 'School Bus Yellow', class: 'bg-amber-400' },
  { id: 'black', name: 'Midnight Black', class: 'bg-slate-900' },
  { id: 'white', name: 'Cloud White', class: 'bg-slate-100' },
  { id: 'neon-blue', name: 'Neon Blue', class: 'bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]' },
  { id: 'neon-pink', name: 'Neon Pink', class: 'bg-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.8)]' },
  { id: 'neon-green', name: 'Neon Green', class: 'bg-lime-400 shadow-[0_0_15px_rgba(163,230,53,0.8)]' },
  { id: 'striped', name: 'Hazard Stripe', class: 'bg-[repeating-linear-gradient(45deg,#f59e0b,#f59e0b_10px,#000_10px,#000_20px)]' },
  { 
    id: 'tiedye', 
    name: 'Tie-Dye', 
    class: '',
    style: { background: 'radial-gradient(circle at 30% 30%, #ef4444, #3b82f6, #22c55e, #eab308)' }
  },
];

export const DECALS = [
  { id: 'none', name: 'None', icon: '' },
  { id: 'flag-us', name: 'USA Flag', icon: '🇺🇸' },
  { id: 'flag-ca', name: 'Canada Flag', icon: '🇨🇦' },
  { id: 'flag-jp', name: 'Japan Flag', icon: '🇯🇵' },
  { id: 'flag-br', name: 'Brazil Flag', icon: '🇧🇷' },
  { id: 'football', name: 'Football', icon: '🏈' },
  { id: 'basketball', name: 'Basketball', icon: '🏀' },
  { id: 'soccer', name: 'Soccer', icon: '⚽' },
  { id: 'chess', name: 'Chess', icon: '♟️' },
  { id: 'dog', name: 'Dog', icon: '🐕' },
  { id: 'cat', name: 'Cat', icon: '🐈' },
  { id: 'guitar', name: 'Guitar', icon: '🎸' },
  { id: 'piano', name: 'Piano', icon: '🎹' },
  { id: 'cola', name: 'Cola', icon: '🥤' },
  { id: 'burger', name: 'Burger', icon: '🍔' },
  { id: 'pizza', name: 'Pizza', icon: '🍕' },
];

export const PASS_REWARDS = [
  { id: 'red', type: 'color', cost: 0 },
  { id: 'blue', type: 'color', cost: 5 },
  { id: 'green', type: 'color', cost: 10 },
  { id: 'yellow', type: 'color', cost: 15 },
  { id: 'flag-us', type: 'decal', cost: 20 },
  { id: 'flag-ca', type: 'decal', cost: 25 },
  { id: 'flag-jp', type: 'decal', cost: 30 },
  { id: 'black', type: 'color', cost: 35 },
  { id: 'white', type: 'color', cost: 40 },
  { id: 'football', type: 'decal', cost: 50 },
  { id: 'basketball', type: 'decal', cost: 60 },
  { id: 'neon-blue', type: 'color', cost: 70 },
  { id: 'neon-pink', type: 'color', cost: 80 },
  { id: 'chess', type: 'decal', cost: 90 },
  { id: 'dog', type: 'decal', cost: 100 },
  { id: 'cat', type: 'decal', cost: 110 },
  { id: 'neon-green', type: 'color', cost: 120 },
  { id: 'guitar', type: 'decal', cost: 130 },
  { id: 'piano', type: 'decal', cost: 140 },
  { id: 'striped', type: 'color', cost: 150 },
  { id: 'cola', type: 'decal', cost: 160 },
  { id: 'burger', type: 'decal', cost: 170 },
  { id: 'pizza', type: 'decal', cost: 180 },
  { id: 'soccer', type: 'decal', cost: 190 },
  { id: 'tiedye', type: 'color', cost: 200 },
];

export const BASE_SPEED = 5;
export const HIGHWAY_SPEED_MULTIPLIER = 1.5;
export const SPAWN_RATE_BASE = 60;