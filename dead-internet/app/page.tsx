import GameCard from "@/app/components/GameCard";
import { getTodayKey } from "@/lib/daily";
import MysteryGame from "@/app/games/mystery/MysteryGame";

export default function Home() {
  const today = getTodayKey();

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[#1e1e1e]">
        <h1 className="text-lg font-mono tracking-[0.25em] uppercase text-[#e8e8e8]">
          dead internet
        </h1>
        <span className="text-xs font-mono text-[#444]">{today}</span>
      </header>

      {/* Bento grid */}
      <section className="flex-1 p-4 md:p-6">
        <div
          className="
            grid gap-3 w-full max-w-5xl mx-auto
            grid-cols-2 md:grid-cols-4
            auto-rows-[180px]
          "
        >
          {/* Mystery — spans 2 cols × 2 rows (feature slot) */}
          <GameCard
            title="mystery"
            subtitle="daily puzzle"
            status="available"
            className="col-span-2 row-span-2"
          >
            <MysteryGame seed={today} />
          </GameCard>

          {/* Placeholder slots — future games */}
          <GameCard title="game 02" status="locked" className="col-span-1 row-span-1" />
          <GameCard title="game 03" status="locked" className="col-span-1 row-span-1" />
          <GameCard title="game 04" status="locked" className="col-span-2 row-span-1" />
          <GameCard title="game 05" status="locked" className="col-span-1 row-span-1" />
          <GameCard title="game 06" status="locked" className="col-span-1 row-span-1" />
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-3 border-t border-[#1e1e1e] text-center">
        <span className="text-[10px] font-mono text-[#333] tracking-widest uppercase">
          new puzzles every day
        </span>
      </footer>
    </main>
  );
}
