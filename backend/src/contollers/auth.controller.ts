import { Request, Response } from "express";
import { User } from "../models/User.model";

export async function getMe(req: Request, res: Response) {
  try {
    const clerkUserId = req.userId;

    if (!clerkUserId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
   console.log("🔑 Token userId:", clerkUserId);
    const user = await User.findOne({ clerkUserId });

    if (!user) {
      return res.status(404).json({
        message: "User not found in DB (webhook sync missing)",
      });
    }

    return res.json({
      message: "Authenticated ✅",
      user,
    });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
}
