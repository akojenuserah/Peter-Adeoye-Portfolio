"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiError, NetworkError } from "@/lib/api";
import { useAuthStore } from "@/store/use-auth-store";

// Must match backend/src/modules/auth/password-policy.js exactly.
const PASSWORD_COMPLEXITY_REGEX =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`])\S{8,}$/;
const PASSWORD_REQUIREMENTS_MESSAGE =
  "Password must be at least 8 characters and include an uppercase letter, a number, and a special character, with no spaces";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().regex(PASSWORD_COMPLEXITY_REGEX, PASSWORD_REQUIREMENTS_MESSAGE),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ChangePasswordValues = z.infer<typeof changePasswordSchema>;

/**
 * Blocking page shown right after sign-in whenever the backend reports
 * mustChangePassword: true (a fresh account, or one an admin just reset).
 * Not part of the (dashboard) route group — it must stay reachable even
 * while the dashboard layout is redirecting away from itself.
 */
export default function ChangePasswordPage() {
  const router = useRouter();
  const { email, isAuthenticated, mustChangePassword, setAuth, clearAuth } = useAuthStore();
  const [checking, setChecking] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get<{ email: string; mustChangePassword: boolean }>("/auth/me");
        setAuth(res.email, res.mustChangePassword);
        if (!res.mustChangePassword) {
          router.replace("/admin/hero-about");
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

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordValues>({ resolver: zodResolver(changePasswordSchema) });

  const submit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await api.post("/auth/change-password", values);
      setAuth(email ?? "", false);
      router.push("/admin/hero-about");
    } catch (err) {
      if (err instanceof ApiError) {
        setFormError(err.message);
      } else if (err instanceof NetworkError) {
        setFormError("Could not reach the server. Please try again.");
      } else {
        setFormError("Something went wrong.");
      }
    }
  });

  if (checking || !isAuthenticated || !mustChangePassword) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted">Checking session…</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-sm">
        <h1 className="text-xl font-bold text-foreground">Set a new password</h1>
        <p className="mt-1 text-sm text-muted">
          You must change your password before you can continue.
        </p>

        <form onSubmit={submit} className="mt-6 grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="currentPassword">Current password</Label>
            <Input
              id="currentPassword"
              type="password"
              autoComplete="current-password"
              {...register("currentPassword")}
            />
            {errors.currentPassword ? (
              <p className="text-xs text-destructive">{errors.currentPassword.message}</p>
            ) : null}
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="newPassword">New password</Label>
            <Input
              id="newPassword"
              type="password"
              autoComplete="new-password"
              {...register("newPassword")}
            />
            {errors.newPassword ? (
              <p className="text-xs text-destructive">{errors.newPassword.message}</p>
            ) : (
              <p className="text-xs text-muted">{PASSWORD_REQUIREMENTS_MESSAGE}</p>
            )}
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="confirmPassword">Confirm new password</Label>
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword ? (
              <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
            ) : null}
          </div>

          {formError ? <p className="text-sm text-destructive">{formError}</p> : null}

          <Button type="submit" disabled={isSubmitting} className="mt-2">
            {isSubmitting ? "Saving…" : "Change password"}
          </Button>
        </form>
      </div>
    </main>
  );
}
