import { Router } from "express";

import {
  getMatches,
  createMatch,
  updateMatch,
  startMatch,
  endMatch,
  removeMatch,
} from "../controllers/matches.controller";
import { checkAccess } from "../middlewares/admin.middlware";

export let macthRouter = Router();

macthRouter.get("/", getMatches);
macthRouter.post("/", checkAccess, createMatch);
macthRouter.put("/:id/update", checkAccess, updateMatch);
macthRouter.put("/:id/start", checkAccess, startMatch);
macthRouter.put("/:id/end", checkAccess, endMatch);
macthRouter.delete("/:id/remove", checkAccess, removeMatch);
