export type Faction = "angel" | "devil";

export type Phase =
  | "role-reveal"   // waiting for first flip (sets player role)
  | "target-reveal" // waiting for second flip (sets target number)
  | "playing"       // player flips remaining cards
  | "complete";     // game over

export type Outcome = "win" | "over" | "under";

export interface Card {
  id: string;
  faction: Faction;
  value: number;        // 1–30
  flipped: boolean;
  flipOrder: number | null; // null = face-down; 0 = role card; 1 = target card; 2+ = played
}

export interface GameState {
  phase: Phase;
  role: Faction | null;
  target: number | null;
  runningTotal: number;
  cards: Card[];
  outcome: Outcome | null;
  flipsRemaining: number; // of the 10 playable cards
  totalFlips: number;     // monotonic counter used to set flipOrder
}
