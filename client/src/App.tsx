import "./App.css";
import { Route, Routes } from "react-router-dom";
import { AdminProvider } from "./contexts/AdminContext";
import { TeamsProvider } from "./contexts/TeamsContext";
import { MatchesProvider } from "./contexts/MatchesContext";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import Landing from "./pages/Landing";
import Leaderboard from "./pages/Leaderboard";
import Matches from "./pages/Matches";
import EnterAdmin from "./pages/EnterAdmin";
import AdminTeams from "./pages/AdminTeams";
import AdminMatches from "./pages/AdminMatches";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#3b82f6",
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <main className="relative min-h-screen overflow-hidden bg-[#0B0F14] text-[#F5F7FA]">
        <div className="glow-blob glow-blob-1 hidden sm:block" />
        <div className="glow-blob glow-blob-2 hidden sm:block" />

        <AdminProvider>
          <TeamsProvider>
            <MatchesProvider>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/matches" element={<Matches />} />

                <Route element={<PublicRoute />}>
                  <Route path="/admin" element={<EnterAdmin />} />
                </Route>

                <Route element={<ProtectedRoute />}>
                  <Route path="/admin/teams" element={<AdminTeams />} />
                  <Route path="/admin/matches" element={<AdminMatches />} />
                </Route>
              </Routes>
            </MatchesProvider>
          </TeamsProvider>
        </AdminProvider>
      </main>
    </ThemeProvider>
  );
}

export default App;
