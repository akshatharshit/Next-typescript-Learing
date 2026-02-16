import { Request, Response } from "express";
import { Webhook } from "svix";
import { env } from "../config/env";
import { User } from "../models/User.model";

export async function clerkWebhook(req: Request, res: Response) {
  try {
    // ✅ IMPORTANT: req.body is RAW Buffer (because of express.raw)
    const payload = req.body.toString();

    const svix_id = req.headers["svix-id"] as string;
    const svix_timestamp = req.headers["svix-timestamp"] as string;
    const svix_signature = req.headers["svix-signature"] as string;

    if (!svix_id || !svix_timestamp || !svix_signature) {
      return res.status(400).json({ message: "Missing Svix headers" });
    }

    const wh = new Webhook(env.CLERK_WEBHOOK_SECRET);

    const evt = wh.verify(payload, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as any;

    const eventType = evt.type;
    const data = evt.data;

    console.log("✅ Clerk Webhook Event:", eventType);

    // user.created or user.updated
    if (eventType === "user.created" || eventType === "user.updated") {
      const clerkUserId = data.id;

      const email = data.email_addresses?.[0]?.email_address || "";
      const username = data.username || null;

      const fullName =
        `${data.first_name || ""} ${data.last_name || ""}`.trim() || null;

      const avatar = data.image_url || null;

      await User.findOneAndUpdate(
        { clerkUserId },
        { clerkUserId, email, username, fullName, avatar },
        { upsert: true, new: true }
      );

      return res.status(200).json({ message: "User synced" });
    }

    // user.deleted
    if (eventType === "user.deleted") {
      const clerkUserId = data.id;
      await User.deleteOne({ clerkUserId });

      return res.status(200).json({ message: "User deleted" });
    }

    return res.status(200).json({ message: "Event ignored" });
  } catch (err) {
    console.error("❌ Webhook error:", err);
    return res.status(400).json({ message: "Webhook verification failed" });
  }
}
