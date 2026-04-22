import Navbar from "../components/Navbar";
import MatchesList from "../components/MatchesList";

export default function Matches() {
  return (
    <div className="min-h-screen">
      <Navbar to="home" />

      <main className="mx-auto w-full max-w-6xl px-4 pt-4 pb-8 md:px-6 md:pt-6">
        <MatchesList isPublic />
      </main>
    </div>
  );
}
