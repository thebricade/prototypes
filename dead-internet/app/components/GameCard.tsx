"use client";

import { ReactNode } from "react";

export type GameStatus = "locked" | "available" | "complete";

interface GameCardProps {
  title: string;
  subtitle?: string;
  status?: GameStatus;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}

const statusStyles: Record<GameStatus, string> = {
  locked: "opacity-40 cursor-not-allowed",
  available: "cursor-pointer hover:border-[#c8ff00] hover:shadow-[0_0_18px_rgba(200,255,0,0.12)] transition-all duration-200",
  complete: "border-[#c8ff00]/40",
};

const statusBadge: Record<GameStatus, { label: string; color: string } | null> = {
  locked: { label: "locked", color: "text-[#555]" },
  available: null,
  complete: { label: "done", color: "text-[#c8ff00]" },
};

export default function GameCard({
  title,
  subtitle,
  status = "available",
  children,
  className = "",
  onClick,
}: GameCardProps) {
  const badge = statusBadge[status];

  return (
    <div
      onClick={status === "available" ? onClick : undefined}
      className={`
        relative flex flex-col
        bg-[#141414] border border-[#2a2a2a] rounded-2xl p-4
        ${statusStyles[status]}
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h2 className="text-xs uppercase tracking-widest text-[#555] font-mono">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[11px] text-[#444] mt-0.5 font-mono">{subtitle}</p>
          )}
        </div>
        {badge && (
          <span className={`text-[10px] uppercase tracking-widest font-mono ${badge.color}`}>
            {badge.label}
          </span>
        )}
      </div>

      {/* Game content area */}
      <div className="flex-1 flex items-center justify-center min-h-[120px]">
        {children ?? (
          <span className="text-[#333] text-xs font-mono">coming soon</span>
        )}
      </div>
    </div>
  );
}
