import { useState } from "react";
import axios from "axios";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Button from "@mui/material/Button";
import { useTeams } from "../contexts/TeamsContext";
import { useMatches } from "../contexts/MatchesContext";

export default function CreateMatch() {
  const { teams } = useTeams();
  const { createMatch } = useMatches();
  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    try {
      setError("");
      await createMatch(teamA, teamB);
      setTeamA("");
      setTeamB("");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Unable to create match");
        return;
      }
      setError("Unable to create match");
    }
  };

  return (
    <div className="mb-5 rounded-2xl border border-white/5 bg-[#11161D] p-5 shadow-lg md:p-6">
      <h1 className="mb-4 text-xl font-semibold text-white md:text-2xl">
        Create Match
      </h1>

      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormControl fullWidth>
          <InputLabel id="team-a-label">Team A</InputLabel>
          <Select
            labelId="team-a-label"
            id="team-a-select"
            label="Team A"
            value={teamA}
            onChange={(e) => setTeamA(e.target.value)}
          >
            {teams.map((team) => (
              <MenuItem key={team._id} value={team._id}>
                {team.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel id="team-b-label">Team B</InputLabel>
          <Select
            labelId="team-b-label"
            id="team-b-select"
            label="Team B"
            value={teamB}
            onChange={(e) => setTeamB(e.target.value)}
          >
            {teams.map((team) => (
              <MenuItem key={team._id} value={team._id}>
                {team.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}

      <Button
        variant="contained"
        fullWidth
        onClick={handleSubmit}
        sx={{
          py: 1.15,
          borderRadius: "12px",
          textTransform: "none",
          fontWeight: 600,
          boxShadow: "none",
        }}
      >
        Create
      </Button>
    </div>
  );
}
