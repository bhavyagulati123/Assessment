"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.message || "Login failed.");
      return;
    }

    router.push("/dashboard");
  };

  return (
    <div className="app-shell">
      <main className="mx-auto flex min-h-screen max-w-4xl flex-col px-6 py-12">
        <Link href="/" className="text-sm font-semibold text-[#6d6a63]">
          ← Back to home
        </Link>
        <section className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <h1 className="font-display text-4xl">Welcome back</h1>
            <p className="text-[#6d6a63]">
              Sign in to access your dashboard, update your profile, and keep
              track of tasks.
            </p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="glass rounded-3xl border border-white/60 p-8 shadow-[0_25px_60px_rgba(32,24,20,0.12)]"
          >
            <div className="space-y-5">
              <div>
                <label className="text-sm font-medium">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#e3ddd5] bg-white px-4 py-3 text-sm focus:border-[#ef7a4d] focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#e3ddd5] bg-white px-4 py-3 text-sm focus:border-[#ef7a4d] focus:outline-none"
                  placeholder="Minimum 8 characters"
                />
              </div>
              {error ? (
                <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
                  {error}
                </p>
              ) : null}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-[#1d1d1b] px-5 py-3 text-sm font-semibold text-white hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
              </button>
            </div>
            <p className="mt-6 text-center text-sm text-[#6d6a63]">
              Need an account?{" "}
              <Link href="/register" className="font-semibold text-[#ef7a4d]">
                Create one
              </Link>
            </p>
          </form>
        </section>
      </main>
    </div>
  );
}
