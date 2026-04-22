import { Router } from "express";

import {
  getTeams,
  createTeam,
  updateTeam,
  removeTeam,
} from "../controllers/teams.controller";
import { checkAccess } from "../middlewares/admin.middlware";

export let teamRouter = Router();

teamRouter.get("/", getTeams);
teamRouter.post("/", checkAccess, createTeam);
teamRouter.put("/:id/update", checkAccess, updateTeam);
teamRouter.delete("/:id/remove", checkAccess, removeTeam);
