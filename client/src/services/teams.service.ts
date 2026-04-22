import { api } from "./api";

export const TeamService = {
  getTeams: async () => {
    const res = await api.get("/teams");
    return res.data;
  },

  createTeam: async (name: string, pts: number = 0) => {
    const res = await api.post("/teams", {
      name,
      pts,
    });
    return res.data;
  },

  updateTeam: async (id: string, pts: number) => {
    const res = await api.put(`/teams/${id}/update`, {
      pts,
    });
    return res.data;
  },

  removeTeam: async (id: string) => {
    const res = await api.delete(`/teams/${id}/remove`);
    return res.data;
  },
};
