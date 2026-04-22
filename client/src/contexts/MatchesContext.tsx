import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
  useContext,
} from "react";
import { MatchService } from "../services/matches.service";

type MatchStatus = "upcoming" | "currently" | "finished";

type Match = {
  _id: string;
  teamA: string;
  teamB: string;
  ptsA: number;
  ptsB: number;
  status: MatchStatus;
};

export const MatchesContext = createContext<
  | {
      matches: Match[];
      loading: boolean;
      getMatches: () => Promise<void>;
      createMatch: (
        teamA: string,
        teamB: string,
        status?: MatchStatus,
      ) => Promise<void>;
      startMatch: (id: string) => Promise<void>;
      endMatch: (id: string) => Promise<void>;
      updateMatch: (id: string, ptsA?: number, ptsB?: number) => Promise<void>;
      removeMatch: (id: string) => Promise<void>;
    }
  | undefined
>(undefined);

export function MatchesProvider({ children }: { children: ReactNode }) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  const getMatches = async () => {
    const data = await MatchService.getMatches();
    setMatches(data);
  };

  useEffect(() => {
    (async () => {
      try {
        await getMatches();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const createMatch = async (
    teamA: string,
    teamB: string,
    status: MatchStatus = "upcoming",
  ) => {
    const newMatch = await MatchService.createMatch(teamA, teamB, status);

    setMatches((prev) => [...prev, newMatch]);
  };

  const startMatch = async (id: string) => {
    const updatedMatch = await MatchService.startMatch(id);

    setMatches((prev) =>
      prev.map((match) => (match._id === id ? updatedMatch : match)),
    );
  };

  const endMatch = async (id: string) => {
    const updatedMatch = await MatchService.endMatch(id);

    setMatches((prev) =>
      prev.map((match) => (match._id === id ? updatedMatch : match)),
    );
  };

  const updateMatch = async (id: string, ptsA?: number, ptsB?: number) => {
    const updatedMatch = await MatchService.updateMatch(id, ptsA, ptsB);

    setMatches((prev) =>
      prev.map((match) => (match._id === id ? updatedMatch : match)),
    );
  };

  const removeMatch = async (id: string) => {
    await MatchService.removeMatch(id);

    setMatches((prev) => prev.filter((match) => match._id !== id));
  };

  return (
    <MatchesContext.Provider
      value={{
        matches,
        loading,
        getMatches,
        createMatch,
        startMatch,
        endMatch,
        updateMatch,
        removeMatch,
      }}
    >
      {children}
    </MatchesContext.Provider>
  );
}

export function useMatches() {
  const context = useContext(MatchesContext);

  if (context) {
    return context;
  }

  throw new Error("Must be used within MatchesProvider");
}
