import { Router } from "express";
import { requireAuth } from "../middlewares/requireAuth";
import { getMe } from "../contollers/auth.controller";

const router = Router();

router.get("/me", requireAuth, getMe);

export default router;
