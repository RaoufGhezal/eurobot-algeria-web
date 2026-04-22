import { api } from "./api";

export const MatchService = {
  getMatches: async () => {
    const res = await api.get("/matches");
    return res.data;
  },

  createMatch: async (
    teamA: string,
    teamB: string,
    status: string = "upcoming",
  ) => {
    const res = await api.post("/matches", {
      teamA,
      teamB,
      status,
    });
    return res.data;
  },

  startMatch: async (id: string) => {
    const res = await api.put(`/matches/${id}/start`);
    return res.data;
  },

  endMatch: async (id: string) => {
    const res = await api.put(`/matches/${id}/end`);
    return res.data;
  },

  updateMatch: async (id: string, ptsA?: number, ptsB?: number) => {
    const payload: Record<string, number | undefined> = {
      ptsA,
      ptsB,
    };

    const res = await api.put(`/matches/${id}/update`, payload);
    return res.data;
  },

  removeMatch: async (id: string) => {
    const res = await api.delete(`/matches/${id}/remove`);
    return res.data;
  },
};
