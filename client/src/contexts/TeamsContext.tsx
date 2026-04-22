import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
  useContext,
} from "react";
import { TeamService } from "../services/teams.service";

type Team = {
  _id: string;
  name: string;
  pts: number;
};

export const TeamsContext = createContext<
  | {
      teams: Team[];
      loading: boolean;
      getTeams: () => Promise<void>;
      createTeam: (name: string, pts?: number) => Promise<void>;
      updateTeam: (id: string, pts: number) => Promise<void>;
      removeTeam: (id: string) => Promise<void>;
    }
  | undefined
>(undefined);

export function TeamsProvider({ children }: { children: ReactNode }) {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  const getTeams = async () => {
    const data = await TeamService.getTeams();
    setTeams(data);
  };

  useEffect(() => {
    (async () => {
      try {
        await getTeams();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const createTeam = async (name: string, pts: number = 0) => {
    const newTeam = await TeamService.createTeam(name, pts);
    setTeams((prev) => [...prev, newTeam]);
  };

  const updateTeam = async (id: string, pts: number) => {
    const updatedTeam = await TeamService.updateTeam(id, pts);

    setTeams((prev) =>
      prev.map((team) => (team._id === id ? updatedTeam : team)),
    );
  };

  const removeTeam = async (id: string) => {
    await TeamService.removeTeam(id);

    setTeams((prev) => prev.filter((team) => team._id !== id));
  };

  return (
    <TeamsContext.Provider
      value={{
        teams,
        loading,
        getTeams,
        createTeam,
        updateTeam,
        removeTeam,
      }}
    >
      {children}
    </TeamsContext.Provider>
  );
}

export function useTeams() {
  const context = useContext(TeamsContext);

  if (context) {
    return context;
  }

  throw new Error("Must be used within TeamsProvider");
}
