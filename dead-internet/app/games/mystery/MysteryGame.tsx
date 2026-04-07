"use client";

import { useReducer, useCallback } from "react";
import { initGame, applyAction } from "@/lib/game/engine";
import type { Action } from "@/lib/game/engine";
import Board from "./Board";

interface MysteryGameProps {
  seed: string;
}

function gameReducer(state: ReturnType<typeof initGame>, action: Action) {
  return applyAction(state, action);
}

// ─── HUD helpers ─────────────────────────────────────────────────────────────

const phasePrompt: Record<string, string> = {
  "role-reveal": "flip any card to reveal your role",
  "target-reveal": "flip another card to set your target",
  playing: "flip cards to reach your target",
  complete: "",
};

const outcomeStyle = {
  win: { label: "you win", color: "text-[#c8ff00]" },
  over: { label: "over", color: "text-[#ff4444]" },
  under: { label: "under", color: "text-[#ff4444]" },
};

const roleStyle = {
  angel: { label: "ANGEL", color: "text-[#c8ff00]" },
  devil: { label: "DEVIL", color: "text-[#ff4444]" },
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function MysteryGame({ seed }: MysteryGameProps) {
  const [state, dispatch] = useReducer(gameReducer, seed, initGame);

  const handleFlip = useCallback(
    (cardId: string) => dispatch({ type: "FLIP_CARD", cardId }),
    []
  );

  const handleReset = useCallback(
    () => dispatch({ type: "RESET", seed }),
    [seed]
  );

  // Derive IDs of the two setup cards
  const roleCard = state.cards.find((c) => c.flipOrder === 0) ?? null;
  const targetCard = state.cards.find((c) => c.flipOrder === 1) ?? null;

  const canFlip = state.phase === "role-reveal" ||
    state.phase === "target-reveal" ||
    state.phase === "playing";

  return (
    <div className="flex flex-col gap-2 w-full px-1">
      {/* ── HUD ─────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-widest">
        {/* Left: role badge or prompt */}
        {state.role ? (
          <span className={roleStyle[state.role].color}>
            {roleStyle[state.role].label}
          </span>
        ) : (
          <span className="text-[#333]">—</span>
        )}

        {/* Center: target + running total */}
        {state.phase === "playing" || state.phase === "complete" ? (
          <span className="text-[#555]">
            {state.runningTotal}
            <span className="text-[#333]"> / </span>
            {state.target}
          </span>
        ) : state.phase === "target-reveal" && state.role ? (
          <span className="text-[#333]">target: ?</span>
        ) : null}

        {/* Right: cards remaining or outcome */}
        {state.phase === "complete" && state.outcome ? (
          <span className={outcomeStyle[state.outcome].color}>
            {outcomeStyle[state.outcome].label}
          </span>
        ) : state.phase === "playing" ? (
          <span className="text-[#333]">{state.flipsRemaining} left</span>
        ) : (
          <span className="text-[#333]">—</span>
        )}
      </div>

      {/* ── Board ───────────────────────────────────────────────────────── */}
      <Board
        cards={state.cards}
        roleCardId={roleCard?.id ?? null}
        targetCardId={targetCard?.id ?? null}
        canFlip={canFlip}
        showValues={state.phase === "playing" || state.phase === "complete"}
        onFlip={handleFlip}
      />

      {/* ── Footer: prompt or result ─────────────────────────────────────── */}
      <div className="flex items-center justify-between text-[8px] font-mono text-[#333] uppercase tracking-widest">
        {state.phase !== "complete" ? (
          <span>{phasePrompt[state.phase]}</span>
        ) : (
          <span>
            {state.outcome === "win"
              ? "souls saved — the timeline holds"
              : state.role === "angel"
              ? `missed by ${Math.abs(state.runningTotal - state.target!)}`
              : `missed by ${Math.abs(state.runningTotal)}`}
          </span>
        )}

        {/* Dev reset — useful during prototyping */}
        <button
          onClick={handleReset}
          className="text-[#222] hover:text-[#444] transition-colors cursor-pointer uppercase tracking-widest"
        >
          reset
        </button>
      </div>
    </div>
  );
}
