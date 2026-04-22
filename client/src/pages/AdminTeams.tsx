import Navbar from "../components/Navbar";
import CreateTeam from "../components/CreateTeam";
import TeamsList from "../components/TeamsList";

export default function AdminTeams() {
  return (
    <div className="min-h-screen">
      <Navbar to="home" tab="teams" />

      <main className="mx-auto w-full max-w-3xl px-4 pt-4 pb-8 md:px-6 md:pt-6">
        <CreateTeam />
        <TeamsList />
      </main>
    </div>
  );
}
