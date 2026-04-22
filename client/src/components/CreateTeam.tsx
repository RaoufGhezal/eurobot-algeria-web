import { useState } from "react";
import axios from "axios";
import TextField from "@mui/material/TextField";
import NumberField from "./NumberField";
import Button from "@mui/material/Button";
import { useTeams } from "../contexts/TeamsContext";

export default function CreateTeam() {
  const { createTeam } = useTeams();
  const [name, setName] = useState("");
  const [pts, setPts] = useState(0);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    try {
      setError("");
      await createTeam(name, pts);
      setName("");
      setPts(0);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Unable to create team");
        return;
      }
      setError("Unable to create team");
    }
  };

  return (
    <div className="mb-5 rounded-2xl border border-white/5 bg-[#11161D] p-5 shadow-lg md:p-6">
      <h1 className="mb-4 text-xl font-semibold text-white md:text-2xl">
        Create Team
      </h1>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField
            fullWidth
            label="Name"
            variant="outlined"
            placeholder="Enter the team name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <NumberField
            label="Pts"
            value={pts}
            min={0}
            onValueChange={(val) => setPts(val ?? 0)}
          />
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{
            px: 2.5,
            py: 1.1,
            borderRadius: "12px",
            textTransform: "none",
            fontWeight: 600,
            boxShadow: "none",
          }}
        >
          Create
        </Button>
      </div>
    </div>
  );
}
