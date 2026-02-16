import dotenv from "dotenv";
dotenv.config();

export const env = {
  PORT: process.env.PORT || "5000",
  CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY || "",

  // Step 3 (DB + Webhooks)
  MONGO_URI: process.env.MONGO_URI || "",
  CLERK_WEBHOOK_SECRET: process.env.CLERK_WEBHOOK_SECRET || "",
  CLERK_ISSUER_URL: process.env.CLERK_ISSUER_URL || "",
}
