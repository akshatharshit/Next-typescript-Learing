// import { clerkMiddleware, getAuth } from "@clerk/express";
// import { Request, Response, NextFunction } from "express";

// export const requireAuth = [
//   clerkMiddleware(),
//   (req: Request, res: Response, next: NextFunction) => {
//     console.log("AUTH HEADER:", req.headers.authorization);

//     const auth = getAuth(req);
//     console.log("CLERK AUTH:", auth);

//     if (!auth.userId) {
//       return res.status(401).json({ message: "Unauthorized" });
//     }

//     req.userId = auth.userId;
//     next();
//   },
// ];


import { Request, Response, NextFunction } from "express";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { env } from "../config/env";

const clerkIssuer = env.CLERK_ISSUER_URL;
// example: https://moving-bulldog-38.clerk.accounts.dev

if (!clerkIssuer) {
  throw new Error("❌ CLERK_ISSUER_URL missing in backend .env");
}

const JWKS = createRemoteJWKSet(new URL(`${clerkIssuer}/.well-known/jwks.json`));

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Missing token" });
    }

    const token = authHeader.split(" ")[1];

    const { payload } = await jwtVerify(token, JWKS);

    const userId = payload.sub as string;

    if (!userId) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.userId = userId;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
}
