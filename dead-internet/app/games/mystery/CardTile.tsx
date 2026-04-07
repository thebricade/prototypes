"use client";

import type { Card } from "@/lib/game/types";

interface CardTileProps {
  card: Card;
  isRoleCard: boolean;
  isTargetCard: boolean;
  canFlip: boolean;
  showValues: boolean;
  onFlip: () => void;
}

const factionStyle = {
  angel: {
    bg: "bg-[#111a08]",
    border: "border-[#c8ff00]/30",
    text: "text-[#c8ff00]",
    label: "ANGEL",
    symbol: "✦",
  },
  devil: {
    bg: "bg-[#1a0808]",
    border: "border-[#ff4444]/30",
    text: "text-[#ff4444]",
    label: "DEVIL",
    symbol: "▾",
  },
};

export default function CardTile({
  card,
  isRoleCard,
  isTargetCard,
  canFlip,
  showValues,
  onFlip,
}: CardTileProps) {
  // ── Face-down ──────────────────────────────────────────────────────────────
  if (!card.flipped) {
    if (showValues) {
      const s = factionStyle[card.faction];
      return (
        <button
          onClick={canFlip ? onFlip : undefined}
          disabled={!canFlip}
          aria-label="Flip card"
          className={`
            w-full h-full flex flex-col items-center justify-center gap-0.5
            ${s.bg} border border-dashed ${s.border} rounded-lg
            select-none transition-all duration-150 opacity-60
            ${canFlip ? "cursor-pointer hover:opacity-100" : "cursor-not-allowed"}
          `}
        >
          <span className={`text-sm font-mono font-bold leading-none ${s.text}`}>
            {card.value}
          </span>
          <span className={`text-[8px] font-mono ${s.text} opacity-50`}>
            {s.symbol}
          </span>
        </button>
      );
    }

    return (
      <button
        onClick={canFlip ? onFlip : undefined}
        disabled={!canFlip}
        aria-label="Flip card"
        className={`
          w-full h-full flex items-center justify-center
          bg-[#141414] border border-[#2a2a2a] rounded-lg
          font-mono text-[#2a2a2a] text-lg select-none
          transition-all duration-150
          ${
            canFlip
              ? "cursor-pointer hover:border-[#444] hover:bg-[#1a1a1a] hover:text-[#444]"
              : "cursor-not-allowed opacity-30"
          }
        `}
      >
        ?
      </button>
    );
  }

  // ── Face-up ────────────────────────────────────────────────────────────────
  const s = factionStyle[card.faction];
  const badgeLabel = isRoleCard ? "ROLE" : isTargetCard ? "TARGET" : null;

  return (
    <div
      className={`
        w-full h-full flex flex-col items-center justify-center gap-0.5
        ${s.bg} border ${s.border} rounded-lg
        ${isRoleCard || isTargetCard ? "ring-1 ring-white/10" : ""}
      `}
    >
      {/* Top badge */}
      {badgeLabel && (
        <span className="text-[7px] uppercase tracking-widest font-mono text-white/20">
          {badgeLabel}
        </span>
      )}

      {/* Value */}
      <span className={`text-sm font-mono font-bold leading-none ${s.text}`}>
        {card.value}
      </span>

      {/* Faction symbol */}
      <span className={`text-[8px] font-mono ${s.text} opacity-50`}>
        {s.symbol}
      </span>

      {/* Faction label (only on non-role/target cards to avoid clutter) */}
      {!badgeLabel && (
        <span className={`text-[6px] uppercase tracking-widest font-mono ${s.text} opacity-30`}>
          {s.label}
        </span>
      )}
    </div>
  );
}
