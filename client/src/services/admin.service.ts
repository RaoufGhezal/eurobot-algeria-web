import { api } from "./api";

export const AdminService = {
  enter: async (code: string) => {
    const res = await api.post("/admin", {
      code,
    });
    return res.data;
  },

  check: async () => {
    const res = await api.get("/admin/check");
    return res.data;
  },
};
