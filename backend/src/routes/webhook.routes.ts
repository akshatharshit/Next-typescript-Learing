import { Router } from "express";
import { clerkWebhook } from "../contollers/webhook.controller";

const router = Router();

router.post("/clerk", clerkWebhook);

export default router;
