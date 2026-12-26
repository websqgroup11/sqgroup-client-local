"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/lib/api/auth";
import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import Image from "next/image";
import profileImg from '../../../public/assets/profile/profileImage.png';
import Link from "next/link";

export function DashboardUserMenu() {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");
  const {user, isAuthenticated, isLoading} = useAuth();

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setError("");

    try {
      await logoutUser();
      router.replace("/signin");
      router.refresh();
    } catch (logoutError) {
      setError(
        logoutError instanceof Error
          ? logoutError.message
          : "Unable to log out. Please try again.",
      );
      setLoggingOut(false);
    }
  }

  return (
    <div className="relative flex items-center gap-3">
      <Link href={'/dashboard/user-profile/information'} className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
            <Image src={profileImg.src} alt="SQ User" width={100} height={100} className="w-8 h-8 rounded-full"></Image>
        </div>
        { isAuthenticated && user ?(
          <div className="hidden sm:block">
          <div className="text-sm font-semibold text-slate-900 capitalize">{user.name}</div>
          <div className="text-xs text-slate-500 capitalize">
            {<h2>
              {user?.role
                ?.split("_")
                .map(
                  (word) =>
                    word.charAt(0).toUpperCase() +
                    word.slice(1).toLowerCase()
                )
                .join(" ")}
            </h2>}
          </div>
        </div>
        ): ""
          
        }
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
        aria-label="Log out"
        className="rounded-lg cursor-pointer text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-wait disabled:opacity-60"
      >
         <div className="flex items-center gap-3 rounded-lg border w-full border-slate-200 px-4 py-2">
            <LogOut className="w-5 stroke-violet-500"></LogOut>
            <h2 className="text-violet-500">Log Out</h2>
          </div>
      </button>
      {error && (
        <span
          role="alert"
          className="absolute right-0 top-full z-10 mt-2 whitespace-nowrap rounded-md bg-red-50 px-3 py-2 text-xs text-red-700 shadow"
        >
          {error}
        </span>
      )}
    </div>
  );
}
