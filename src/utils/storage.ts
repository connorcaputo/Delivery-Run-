const STORAGE_KEYS = {
  HIGH_SCORES: "gt_high_scores",
  NICKNAME: "gt_nickname",
  TRUCK_CONFIG: "gt_truck_config",
  MAX_LEVEL: "gt_max_level",
  TOTAL_BAGS: "gt_total_bags",
  CLAIMED_REWARDS: "gt_claimed_rewards",
};

export interface HighScore {
  nickname: string;
  score: number;
  date: string;
}

export interface TruckConfig {
  color: string;
  decal: string;
}

export const storage = {
  // High Scores
  getHighScores: (): HighScore[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(STORAGE_KEYS.HIGH_SCORES);
    return data ? JSON.parse(data) : [];
  },

  saveHighScore: (scoreData: HighScore) => {
    const scores = storage.getHighScores();
    scores.push(scoreData);
    scores.sort((a, b) => b.score - a.score);
    localStorage.setItem(STORAGE_KEYS.HIGH_SCORES, JSON.stringify(scores.slice(0, 10)));
  },

  // Nickname
  getNickname: (): string => {
    if (typeof window === "undefined") return "Driver";
    return localStorage.getItem(STORAGE_KEYS.NICKNAME) || "Driver";
  },

  setNickname: (name: string) => {
    localStorage.setItem(STORAGE_KEYS.NICKNAME, name);
  },

  // Truck Config
  getTruckConfig: (): TruckConfig => {
    if (typeof window === "undefined") return { color: "yellow", decal: "flag" };
    const data = localStorage.getItem(STORAGE_KEYS.TRUCK_CONFIG);
    return data ? JSON.parse(data) : { color: "yellow", decal: "flag" };
  },

  setTruckConfig: (config: TruckConfig) => {
    localStorage.setItem(STORAGE_KEYS.TRUCK_CONFIG, JSON.stringify(config));
  },

  // Max Level (for unlocks)
  getMaxLevel: (): number => {
    if (typeof window === "undefined") return 1;
    return parseInt(localStorage.getItem(STORAGE_KEYS.MAX_LEVEL) || "1", 10);
  },

  saveMaxLevel: (level: number) => {
    const current = storage.getMaxLevel();
    if (level > current) {
      localStorage.setItem(STORAGE_KEYS.MAX_LEVEL, level.toString());
    }
  },

  // Total Bags (Pass System)
  getTotalBags: (): number => {
    if (typeof window === "undefined") return 0;
    return parseInt(localStorage.getItem(STORAGE_KEYS.TOTAL_BAGS) || "0", 10);
  },

  addTotalBags: (count: number) => {
    const current = storage.getTotalBags();
    localStorage.setItem(STORAGE_KEYS.TOTAL_BAGS, (current + count).toString());
  },

  // Claimed Rewards
  getClaimedRewards: (): string[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(STORAGE_KEYS.CLAIMED_REWARDS);
    return data ? JSON.parse(data) : [];
  },

  claimReward: (rewardId: string) => {
    const claimed = storage.getClaimedRewards();
    if (!claimed.includes(rewardId)) {
      claimed.push(rewardId);
      localStorage.setItem(STORAGE_KEYS.CLAIMED_REWARDS, JSON.stringify(claimed));
    }
  },
};