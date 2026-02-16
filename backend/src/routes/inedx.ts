import { Router } from "express";
import authRoutes from "./auth.routes";
import webhookRoutes from "./webhook.routes";

const router = Router();

router.use("/api", authRoutes);
router.use("/api/webhooks", webhookRoutes);

export default router;
