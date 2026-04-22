import Navbar from "../components/Navbar";
import { useTeams } from "../contexts/TeamsContext";

export default function Leaderboard() {
  const { teams } = useTeams();

  const sorted = [...teams].sort((a, b) => b.pts - a.pts);

  return (
    <div className="min-h-screen">
      <Navbar to="home" />

      <main className="mx-auto w-full max-w-4xl px-4 pt-4 pb-8 md:px-6 md:pt-6">
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#11161D] shadow-lg">
          <div className="border-b border-white/5 bg-white/[0.03] px-4 py-4 sm:px-6">
            <div className="grid grid-cols-12 items-center gap-3 sm:gap-4">
              <div className="col-span-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8FA3B8] sm:col-span-1">
                Rank
              </div>
              <div className="col-span-7 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8FA3B8] sm:col-span-7">
                Team
              </div>
              <div className="col-span-3 text-right text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8FA3B8] sm:col-span-4">
                Points
              </div>
            </div>
          </div>

          {sorted.length === 0 ? (
            <div className="px-6 py-8 text-center text-[#B6C2D1]">
              No teams yet
            </div>
          ) : (
            sorted.map((team, index) => (
              <div
                key={team._id}
                className={`grid grid-cols-12 items-center gap-3 border-b border-white/5 px-4 py-4 transition-colors last:border-0 sm:gap-4 sm:px-6 sm:py-5
                  ${index === 0 ? "bg-yellow-500/[0.08]" : ""}
                  ${index === 1 ? "bg-white/[0.04]" : ""}
                  ${index === 2 ? "bg-amber-600/[0.08]" : ""}
                `}
              >
                <div
                  className={`col-span-2 text-base font-semibold sm:col-span-1
                    ${index === 0 ? "text-yellow-400" : ""}
                    ${index === 1 ? "text-[#D6D9DF]" : ""}
                    ${index === 2 ? "text-amber-500" : ""}
                    ${index > 2 ? "text-[#8FA3B8]" : ""}
                  `}
                >
                  #{index + 1}
                </div>

                <div className="col-span-7 min-w-0 sm:col-span-7">
                  <p className="truncate text-sm font-medium text-white sm:text-base">
                    {team.name}
                  </p>
                </div>

                <div className="col-span-3 text-right text-sm font-semibold text-white sm:col-span-4 sm:text-base">
                  {team.pts}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
