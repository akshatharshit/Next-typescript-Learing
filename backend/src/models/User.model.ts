import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    clerkUserId: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    username: { type: String, default: null },
    fullName: { type: String, default: null },
    avatar: { type: String, default: null },
    role: { type: String, default: "user" }
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
