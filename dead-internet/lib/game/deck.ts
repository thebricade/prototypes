import { seededRng } from "@/lib/daily";
import { GAME_CONFIG } from "./config";
import type { Card, Faction } from "./types";

export function buildDeck(seed: string): Card[] {
  const rng = seededRng(seed);

  const factions: Faction[] = [
    ...Array<Faction>(GAME_CONFIG.angelCards).fill("angel"),
    ...Array<Faction>(GAME_CONFIG.devilCards).fill("devil"),
  ];

  const cards: Card[] = factions.map((faction, i) => ({
    id: `card-${i}`,
    faction,
    value:
      Math.floor(
        rng() * (GAME_CONFIG.maxValue - GAME_CONFIG.minValue + 1)
      ) + GAME_CONFIG.minValue,
    flipped: false,
    flipOrder: null,
  }));

  // Fisher-Yates shuffle with seeded RNG
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  return cards;
}
