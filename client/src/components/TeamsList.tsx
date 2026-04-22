import { useState } from "react";
import { useTeams } from "../contexts/TeamsContext";
import NumberField from "./NumberField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";

export default function TeamsList() {
  const { teams, updateTeam, removeTeam } = useTeams();
  const [pts, setPts] = useState<Record<string, number>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = async (id: string) => {
    try {
      setErrors((prev) => ({ ...prev, [id]: "" }));
      await updateTeam(id, pts[id]);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setErrors((prev) => ({
          ...prev,
          [id]: err.response?.data?.message || "Unable to update team",
        }));
        return;
      }
      setErrors((prev) => ({ ...prev, [id]: "Unable to update team" }));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await removeTeam(id);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setErrors((prev) => ({
          ...prev,
          [id]: err.response?.data?.message || "Unable to delete team",
        }));
        return;
      }
      setErrors((prev) => ({ ...prev, [id]: "Unable to delete team" }));
    }
  };

  if (teams.length === 0) {
    return (
      <div className="rounded-2xl border border-white/5 bg-[#11161D] p-6 text-center shadow-lg">
        <p className="text-[#B6C2D1]">No teams yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-white">
        Teams ({teams.length})
      </h2>

      <div className="space-y-3">
        {teams.map((team) => {
          const currentPts = pts[team._id] ?? team.pts;
          const changed = currentPts !== team.pts;

          return (
            <div
              key={team._id}
              className="rounded-2xl border border-white/5 bg-[#11161D] px-4 py-3 shadow-lg transition-colors duration-200 hover:bg-[#161C24]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-medium text-white">
                    {team.name}
                  </p>

                  {errors[team._id] && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors[team._id]}
                    </p>
                  )}
                </div>

                <IconButton
                  color="error"
                  size="small"
                  onClick={() => handleDelete(team._id)}
                  className="shrink-0"
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </div>

              <div className="mt-3 flex items-end gap-2">
                <div className="w-24">
                  <NumberField
                    label="Pts"
                    value={currentPts}
                    min={0}
                    onValueChange={(val) =>
                      setPts((prev) => ({
                        ...prev,
                        [team._id]: val ?? team.pts,
                      }))
                    }
                    size="small"
                  />
                </div>

                <Button
                  variant="contained"
                  size="small"
                  disabled={!changed}
                  onClick={() => handleSave(team._id)}
                  sx={{
                    minHeight: 40,
                    px: 2,
                    borderRadius: "10px",
                    boxShadow: "none",
                  }}
                >
                  Save
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
