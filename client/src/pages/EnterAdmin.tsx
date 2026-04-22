import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useAdmin } from "../contexts/AdminContext";

export default function EnterAdmin() {
  const { enter } = useAdmin();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      setError("");
      await enter(code);
      navigate("/admin/teams");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message || "Unable to enter the admin panel",
        );
        return;
      }
      setError("Unable to enter the admin panel");
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar to="home" />

      <div className="flex min-h-[calc(100vh-88px)] items-center justify-center px-4 pt-4 pb-8 md:pt-6">
        <div className="w-full max-w-md rounded-xl border border-white/5 bg-[#11161D] p-8 shadow-lg">
          <h1 className="text-2xl font-semibold text-white">Admin Panel</h1>

          <p className="mt-2 text-sm text-gray-400">
            Enter the access code to enter the admin panel
          </p>

          <div className="mt-6 flex flex-col gap-4">
            <TextField
              fullWidth
              label="Access code"
              placeholder="Enter access code"
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              error={!!error}
              helperText={error}
            />

            <Button fullWidth variant="contained" onClick={handleSubmit}>
              Enter
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
