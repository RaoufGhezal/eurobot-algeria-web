import { Router } from "express";

import { enterAdmin, checkAdmin } from "../controllers/admin.controller";
import { checkAccess } from "../middlewares/admin.middlware";

export let adminRouter = Router();

adminRouter.post("/", enterAdmin);
adminRouter.get("/check", checkAccess, checkAdmin);
