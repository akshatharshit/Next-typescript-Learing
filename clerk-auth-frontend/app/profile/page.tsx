import { currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";

export default async function ProfilePage() {
  const user = await currentUser();

  return (
    <div className="min-h-screen p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Profile</h1>
        <UserButton afterSignOutUrl="/sign-in" />
      </div>

      <div className="mt-8 p-6 rounded-2xl border max-w-xl">
        <p className="text-lg font-semibold">User Info</p>

        <div className="mt-4 space-y-2 text-sm">
          <p>
            <span className="font-medium">Full Name:</span>{" "}
            {user?.fullName || "N/A"}
          </p>

          <p>
            <span className="font-medium">Email:</span>{" "}
            {user?.emailAddresses?.[0]?.emailAddress || "N/A"}
          </p>

          <p>
            <span className="font-medium">Username:</span>{" "}
            {user?.username || "N/A"}
          </p>

          <p>
            <span className="font-medium">UserId:</span> {user?.id}
          </p>
        </div>
      </div>
    </div>
  );
}
