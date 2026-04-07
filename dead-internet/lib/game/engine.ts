import type { GameState, Faction, Outcome } from "./types";
import { buildDeck } from "./deck";
import { GAME_CONFIG } from "./config";

export type Action =
  | { type: "FLIP_CARD"; cardId: string }
  | { type: "RESET"; seed: string };

// ─── Init ────────────────────────────────────────────────────────────────────

export function initGame(seed: string): GameState {
  return {
    phase: "role-reveal",
    role: null,
    target: null,
    runningTotal: 0,
    cards: buildDeck(seed),
    outcome: null,
    flipsRemaining: GAME_CONFIG.playableCards,
    totalFlips: 0,
  };
}

// ─── Reducer ─────────────────────────────────────────────────────────────────

export function applyAction(state: GameState, action: Action): GameState {
  if (action.type === "RESET") return initGame(action.seed);
  if (action.type !== "FLIP_CARD") return state;
  if (state.phase === "complete") return state;

  const cardIndex = state.cards.findIndex((c) => c.id === action.cardId);
  if (cardIndex === -1 || state.cards[cardIndex].flipped) return state;

  const totalFlips = state.totalFlips + 1;

  const newCards = state.cards.map((c, i) =>
    i === cardIndex ? { ...c, flipped: true, flipOrder: state.totalFlips } : c
  );
  const flippedCard = newCards[cardIndex];

  // ── Phase 1: role reveal ──────────────────────────────────────────────────
  if (state.phase === "role-reveal") {
    return {
      ...state,
      cards: newCards,
      role: flippedCard.faction,
      phase: "target-reveal",
      totalFlips,
    };
  }

  // ── Phase 2: target reveal ────────────────────────────────────────────────
  if (state.phase === "target-reveal") {
    const target = flippedCard.value;
    // Angel builds up from 0; Devil tears down from the target
    const runningTotal = state.role === "devil" ? target : 0;
    return {
      ...state,
      cards: newCards,
      target,
      runningTotal,
      phase: "playing",
      totalFlips,
    };
  }

  // ── Phase 3: playing ──────────────────────────────────────────────────────
  if (state.phase === "playing") {
    const delta = state.role === "angel" ? flippedCard.value : -flippedCard.value;
    const newTotal = state.runningTotal + delta;
    const flipsRemaining = state.flipsRemaining - 1;

    const won =
      state.role === "angel" ? newTotal === state.target! : newTotal === 0;

    const isComplete = won || flipsRemaining === 0;

    let outcome: Outcome | null = null;
    if (isComplete) {
      if (won) {
        outcome = "win";
      } else if (state.role === "angel") {
        outcome = newTotal > state.target! ? "over" : "under";
      } else {
        // Devil: "over" means still positive (target not fully drained),
        //        "under" means went below zero
        outcome = newTotal > 0 ? "over" : "under";
      }
    }

    return {
      ...state,
      cards: newCards,
      runningTotal: newTotal,
      flipsRemaining,
      totalFlips,
      phase: isComplete ? "complete" : "playing",
      outcome,
    };
  }

  return state;
}
