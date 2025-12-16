// src/components/auth/auth-guard.js
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function AuthGuard({ children }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return; // Wait for session to load

    if (!session && router.pathname !== "/auth") {
      // Redirect unauthenticated users to /auth
      router.push("/auth");
    } else if (session && router.pathname === "/auth") {
      // Redirect authenticated users away from /auth
      router.push("/");
    }
  }, [session, status, router]);

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  return <>{children}</>;
}