import Link from "next/link";
import { SignedIn, SignedOut } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold">Clerk Auth Setup 🚀</h1>

      <SignedOut>
        <div className="mt-6 flex gap-4">
          <Link
            href="/sign-in"
            className="px-5 py-2 rounded-xl bg-black text-white"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="px-5 py-2 rounded-xl border border-black rounded-xl"
          >
            Sign Up
          </Link>
        </div>
      </SignedOut>

      <SignedIn>
        <Link
          href="/dashboard"
          className="mt-6 px-5 py-2 rounded-xl bg-black text-white"
        >
          Go to Dashboard
        </Link>
      </SignedIn>
    </div>
  );
}
