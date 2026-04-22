import Navbar from "../components/Navbar";
import CreateMatch from "../components/CreateMatch";
import MatchesList from "../components/MatchesList";

export default function AdminMatches() {
  return (
    <div className="min-h-screen">
      <Navbar to="home" tab="matches" />

      <main className="mx-auto w-full max-w-6xl px-4 pt-4 pb-8 md:px-6 md:pt-6">
        <CreateMatch />
        <MatchesList />
      </main>
    </div>
  );
}
