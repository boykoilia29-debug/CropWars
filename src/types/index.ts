export interface Building {
  id: string;          // 'coop', 'barn', 'mill'
  level: number;
}

export interface Units {
  chickens: number;
  dogs: number;
}

export interface UserData {
  telegramId: number;
  username: string;
  coins: number;
  energy: number;
  energyLastUpdate: number; // timestamp ms
  buildings: Record<string, Building>;
  units: Units;
  reputation: number;
  defenseLevel: number;
  lastRaidTime: number;
}

export interface RaidRecord {
  id: string;
  attackerId: number;
  defenderId: number;
  attackerUnits: Units;
  result: 'success' | 'fail';
  lootCoins: number;
  timestamp: number;
}