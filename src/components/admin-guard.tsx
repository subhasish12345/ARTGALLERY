
"use client";

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

// The email of the administrator
export const ADMIN_EMAIL = "sadmisn@gmail.com";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // If not logged in, redirect to login page
        router.push("/login");
      } else if (user.email !== ADMIN_EMAIL) {
        // If logged in but not an admin, redirect to home
        router.push("/");
      }
    }
  }, [user, loading, router]);

  // While checking auth state, show a loader
  if (loading || !user || user.email !== ADMIN_EMAIL) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  // If user is the admin, render the children
  return <>{children}</>;
}
