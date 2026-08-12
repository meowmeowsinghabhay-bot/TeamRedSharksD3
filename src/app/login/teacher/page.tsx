"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import ThemeToggle from "@/components/ThemeToggle";

export default function TeacherLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const login = useAuthStore((s) => s.login);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (login(username, password, "teacher")) {
      router.push("/dashboard");
    } else {
      setError("Invalid credentials. Use teacher / teacher123");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-app edu-pattern px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-app-muted hover:text-accent">
            ← Back
          </Link>
          <ThemeToggle />
        </div>

        <div className="rounded-2xl border border-app bg-app-card p-8 shadow-card dark:shadow-card-dark">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-xl dark:bg-amber-900/30">
              🎓
            </div>
            <h1 className="font-display text-2xl font-bold text-app">Teacher Login</h1>
            <p className="mt-1 text-sm text-app-muted">Manage lectures and class materials</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-app">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="teacher"
                className="w-full rounded-lg border border-app bg-app-secondary px-4 py-2.5 text-app outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-app">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-app bg-app-secondary px-4 py-2.5 text-app outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-brand-600 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Sign in as Teacher
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-app-muted">
            Demo: teacher / teacher123
          </p>
        </div>
      </div>
    </div>
  );
}
