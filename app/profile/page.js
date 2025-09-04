"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/signin");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <p className="text-sky-400 text-lg">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto bg-gray-900 p-8 rounded-2xl shadow-xl text-center space-y-6">
      <h1 className="text-3xl font-bold text-sky-400">Your Profile</h1>
      <img
        src={session.user.image}
        alt={session.user.name}
        className="w-24 h-24 rounded-full mx-auto border-4 border-sky-500"
      />
      <div className="space-y-2">
        <p className="text-xl font-semibold text-white">{session.user.name}</p>
        <p className="text-gray-400">{session.user.email}</p>
      </div>
    </div>
  );
}
