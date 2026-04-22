import { useState } from "react";
import axios from "axios";
import { useMatches } from "../contexts/MatchesContext";
import { useTeams } from "../contexts/TeamsContext";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import NumberField from "./NumberField";
import Button from "@mui/material/Button";

export default function MatchesList({ isPublic }: { isPublic?: boolean }) {
  const { matches, updateMatch, removeMatch, startMatch, endMatch } =
    useMatches();
  const { teams, getTeams } = useTeams();
  const [pts, setPts] = useState<
    Record<string, { ptsA?: number; ptsB?: number }>
  >({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const getTeamName = (id: string) =>
    teams.find((t) => t._id === id)?.name ?? id;

  const sorted = [...matches].sort((a, b) => {
    const order = { currently: 0, upcoming: 1, finished: 2 };
    return order[a.status] - order[b.status];
  });

  if (matches.length === 0) {
    return (
      <div className="rounded-2xl border border-white/5 bg-[#11161D] p-6 text-center shadow-lg">
        <p className="text-[#B6C2D1]">No matches yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {sorted.map((match) => {
        const ptsA = pts[match._id]?.ptsA ?? match.ptsA;
        const ptsB = pts[match._id]?.ptsB ?? match.ptsB;
        const changed = ptsA !== match.ptsA || ptsB !== match.ptsB;

        const handleSave = async () => {
          try {
            setErrors((p) => ({ ...p, [match._id]: "" }));
            await updateMatch(match._id, ptsA, ptsB);
            await getTeams();
          } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
              setErrors((p) => ({
                ...p,
                [match._id]:
                  err.response?.data?.message || "Unable to update match",
              }));
              return;
            }
            setErrors((p) => ({ ...p, [match._id]: "Unable to update match" }));
          }
        };

        const handleDelete = async () => {
          try {
            await removeMatch(match._id);
          } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
              setErrors((p) => ({
                ...p,
                [match._id]:
                  err.response?.data?.message || "Unable to delete match",
              }));
              return;
            }
            setErrors((p) => ({ ...p, [match._id]: "Unable to delete match" }));
          }
        };

        const handleStart = async () => {
          try {
            await startMatch(match._id);
          } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
              setErrors((p) => ({
                ...p,
                [match._id]:
                  err.response?.data?.message || "Unable to start match",
              }));
              return;
            }
            setErrors((p) => ({ ...p, [match._id]: "Unable to start match" }));
          }
        };

        const handleEnd = async () => {
          try {
            await endMatch(match._id);
          } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
              setErrors((p) => ({
                ...p,
                [match._id]:
                  err.response?.data?.message || "Unable to end match",
              }));
              return;
            }
            setErrors((p) => ({ ...p, [match._id]: "Unable to end match" }));
          }
        };

        return (
          <div
            key={match._id}
            className="rounded-2xl border border-white/5 bg-[#11161D] p-5 shadow-lg md:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              {match.status === "upcoming" && (
                <div className="w-fit rounded-full bg-orange-500/15 px-2.5 py-1 text-xs font-medium text-orange-300 ring-1 ring-orange-500/20">
                  Upcoming
                </div>
              )}
              {match.status === "currently" && (
                <div className="w-fit rounded-full bg-green-500/15 px-2.5 py-1 text-xs font-medium text-green-300 ring-1 ring-green-500/20">
                  Live
                </div>
              )}
              {match.status === "finished" && (
                <div className="w-fit rounded-full bg-red-500/15 px-2.5 py-1 text-xs font-medium text-red-300 ring-1 ring-red-500/20">
                  Finished
                </div>
              )}

              {!isPublic && (
                <IconButton color="error" size="small" onClick={handleDelete}>
                  <DeleteIcon fontSize="small" />
                </IconButton>
              )}
            </div>

            <div className="mb-4">
              <div className="grid grid-cols-3 items-end gap-2">
                <NumberField
                  label={getTeamName(match.teamA)}
                  min={0}
                  size="small"
                  value={ptsA}
                  disabled={isPublic}
                  onValueChange={(val) =>
                    setPts((p) => ({
                      ...p,
                      [match._id]: { ...p[match._id], ptsA: val ?? match.ptsA },
                    }))
                  }
                />

                <div className="pb-2 text-center">
                  <p className="text-xl font-semibold text-[#8FA3B8]">vs</p>
                </div>

                <NumberField
                  label={getTeamName(match.teamB)}
                  min={0}
                  size="small"
                  value={ptsB}
                  disabled={isPublic}
                  onValueChange={(val) =>
                    setPts((p) => ({
                      ...p,
                      [match._id]: { ...p[match._id], ptsB: val ?? match.ptsB },
                    }))
                  }
                />
              </div>
            </div>

            {errors[match._id] && (
              <p className="mb-3 text-xs text-red-400">{errors[match._id]}</p>
            )}

            {!isPublic && (
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="contained"
                  color="success"
                  disabled={
                    match.status === "finished" || match.status === "currently"
                  }
                  onClick={handleStart}
                  sx={{
                    flex: 1,
                    minWidth: 88,
                    borderRadius: "12px",
                    textTransform: "none",
                    fontWeight: 600,
                    boxShadow: "none",
                  }}
                >
                  Start
                </Button>

                <Button
                  variant="contained"
                  color="error"
                  disabled={match.status === "finished"}
                  onClick={handleEnd}
                  sx={{
                    flex: 1,
                    minWidth: 88,
                    borderRadius: "12px",
                    textTransform: "none",
                    fontWeight: 600,
                    boxShadow: "none",
                  }}
                >
                  End
                </Button>

                <Button
                  variant="contained"
                  disabled={!changed}
                  onClick={handleSave}
                  sx={{
                    flex: 1,
                    minWidth: 88,
                    borderRadius: "12px",
                    textTransform: "none",
                    fontWeight: 600,
                    boxShadow: "none",
                  }}
                >
                  Save
                </Button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
