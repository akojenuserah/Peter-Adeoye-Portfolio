"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/use-auth-store";
import { listEntityConfigs, singletonEntityConfigs } from "@/components/admin/entity-configs";

const NAV_ITEMS = [
  ...singletonEntityConfigs.map((c) => ({ href: `/admin/${c.entityPath}`, label: c.title })),
  ...listEntityConfigs.map((c) => ({ href: `/admin/${c.entityPath}`, label: c.title })),
];

/**
 * Protected shell for every /admin/(dashboard) page. Auth is checked
 * client-side against GET /auth/me — the session cookie is httpOnly and
 * belongs to the backend's own origin, so there's nothing for a Next.js
 * server component to gain by checking it server-side here.
 */
export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { email, isAuthenticated, mustChangePassword, setAuth, clearAuth } = useAuthStore();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get<{ email: string; mustChangePassword: boolean }>("/auth/me");
        setAuth(res.email, res.mustChangePassword);
        if (res.mustChangePassword) {
          router.replace("/admin/change-password");
          return;
        }
      } catch {
        clearAuth();
        router.replace("/admin/login");
      } finally {
        setChecking(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleLogout() {
    try {
      await api.post("/auth/logout");
    } finally {
      clearAuth();
      router.replace("/admin/login");
    }
  }

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted">Checking session…</p>
      </main>
    );
  }

  if (!isAuthenticated || mustChangePassword) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8">
        <aside className="w-56 shrink-0">
          <p className="mb-4 text-sm font-semibold text-foreground">{email}</p>
          <nav className="grid gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? "bg-foreground text-background"
                    : "text-muted hover:bg-black/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button variant="ghost" className="mt-6 w-full justify-start" onClick={handleLogout}>
            <LogOut className="size-4" /> Log out
          </Button>
        </aside>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
