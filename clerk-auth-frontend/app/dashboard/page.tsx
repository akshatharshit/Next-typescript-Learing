"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { UserButton, useAuth, useUser } from "@clerk/nextjs";
import { useUserStore } from "@/store/useUserStore";
import { API_URL } from "../lib/api";

export default function DashboardPage() {
  const { getToken } = useAuth();
  const { user: clerkUser, isLoaded } = useUser();

  const { user: dbUser, setUser, loading, setLoading } = useUserStore();

  const [tokenPreview, setTokenPreview] = useState<string>("");

  useEffect(() => {
    async function loadUser() {
      try {
        setLoading(true);

        const token = await getToken({ template: "default" });

        if (!token) {
          setUser(null);
          setTokenPreview("");
          return;
        }

        // show only first 40 chars for safety
        setTokenPreview(token.slice(0, 40) + "....");

        const res = await fetch(`${API_URL}/api/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (res.ok) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.log(err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [getToken, setUser, setLoading]);

  return (
    <div className="min-h-screen p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <UserButton afterSignOutUrl="/sign-in" />
      </div>

      <p className="mt-6 text-lg">✅ You are signed in successfully.</p>

      <div className="mt-6 flex gap-3">
        <Link
          href="/profile"
          className="px-5 py-2 rounded-xl bg-black text-white"
        >
          Go to Profile →
        </Link>
      </div>

      {/* ================= Clerk Info ================= */}
      <div className="mt-10 p-6 rounded-2xl border max-w-2xl">
        <h2 className="text-xl font-semibold">Clerk User Info</h2>

        {!isLoaded && <p className="mt-3">Loading Clerk user...</p>}

        {isLoaded && clerkUser && (
          <div className="mt-4 space-y-2 text-sm">
            <p>
              <span className="font-medium">Clerk UserId:</span> {clerkUser.id}
            </p>

            <p>
              <span className="font-medium">Full Name:</span>{" "}
              {clerkUser.fullName || "N/A"}
            </p>

            <p>
              <span className="font-medium">Username:</span>{" "}
              {clerkUser.username || "N/A"}
            </p>

            <p>
              <span className="font-medium">Email:</span>{" "}
              {clerkUser.primaryEmailAddress?.emailAddress || "N/A"}
            </p>

            <p>
              <span className="font-medium">Avatar:</span>{" "}
              {clerkUser.imageUrl ? (
                <a
                  href={clerkUser.imageUrl}
                  target="_blank"
                  className="underline"
                >
                  View
                </a>
              ) : (
                "N/A"
              )}
            </p>

            <p className="break-all">
              <span className="font-medium">Auth Token (preview):</span>{" "}
              {tokenPreview || "N/A"}
            </p>
          </div>
        )}
      </div>

      {/* ================= DB User Info ================= */}
      <div className="mt-6 p-6 rounded-2xl border max-w-2xl">
        <h2 className="text-xl font-semibold">DB User (from backend)</h2>

        {loading && <p className="mt-3">Loading DB user...</p>}

        {!loading && !dbUser && (
          <p className="mt-3 text-red-600">
            ❌ DB user not found. (Webhook sync didn’t run for this account)
          </p>
        )}

        {!loading && dbUser && (
          <div className="mt-4 space-y-2 text-sm">
            <p>
              <span className="font-medium">DB _id:</span> {dbUser._id}
            </p>

            <p>
              <span className="font-medium">Role:</span> {dbUser.role}
            </p>

            <p>
              <span className="font-medium">Email:</span> {dbUser.email}
            </p>

            <p>
              <span className="font-medium">Full Name:</span>{" "}
              {dbUser.fullName || "N/A"}
            </p>

            <p>
              <span className="font-medium">Username:</span>{" "}
              {dbUser.username || "N/A"}
            </p>

            <p>
              <span className="font-medium">Avatar:</span>{" "}
              {dbUser.avatar ? (
                <a href={dbUser.avatar} target="_blank" className="underline">
                  View
                </a>
              ) : (
                "N/A"
              )}
            </p>

            <p>
              <span className="font-medium">Clerk UserId:</span>{" "}
              {dbUser.clerkUserId}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
