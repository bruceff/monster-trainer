// Shared types and constants will live here.
// Prepared for both client and future server.

export interface MonsterBase {
  id: string;
  speciesId: string;
  nickname?: string;
  level: number;
  experience: number;
  // stats, moves, etc. to be expanded
}

export interface PlayerData {
  id: string;
  name: string;
  position: { tileX: number; tileY: number };
  monsters: MonsterBase[];
}
