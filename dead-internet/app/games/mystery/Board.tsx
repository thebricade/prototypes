"use client";

import type { Card } from "@/lib/game/types";
import CardTile from "./CardTile";

interface BoardProps {
  cards: Card[];
  roleCardId: string | null;
  targetCardId: string | null;
  canFlip: boolean;
  showValues: boolean;
  onFlip: (cardId: string) => void;
}

export default function Board({
  cards,
  roleCardId,
  targetCardId,
  canFlip,
  showValues,
  onFlip,
}: BoardProps) {
  return (
    // 4 columns × 3 rows
    <div className="grid grid-cols-4 gap-1.5 w-full" style={{ gridTemplateRows: "repeat(3, 1fr)" }}>
      {cards.map((card) => (
        <div key={card.id} className="h-16">
          <CardTile
            card={card}
            isRoleCard={card.id === roleCardId}
            isTargetCard={card.id === targetCardId}
            canFlip={canFlip && !card.flipped}
            showValues={showValues}
            onFlip={() => onFlip(card.id)}
          />
        </div>
      ))}
    </div>
  );
}
