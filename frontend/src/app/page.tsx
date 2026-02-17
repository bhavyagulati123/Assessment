"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="app-shell">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">
        <nav className="flex items-center justify-between">
          <span className="text-xl font-semibold uppercase tracking-[0.2em] text-[#3b2f2a]">
            Atlas Workspace
          </span>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-full border border-[#1d1d1b] px-5 py-2 text-sm font-medium hover:border-transparent hover:bg-[#1d1d1b] hover:text-white"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-[#ef7a4d] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d85f32]"
            >
              Register
            </Link>
          </div>
        </nav>

        <section className="mt-16 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-[#6d6a63]">
              Assessment Dashboard
            </p>
            <h1 className="font-display text-4xl leading-tight md:text-5xl">
              A crisp workspace for authenticated teams, tasks, and profile
              management.
            </h1>
            <p className="max-w-xl text-lg text-[#6d6a63]">
              Atlas Workspace ties together secure login, profile management, and
              a task board with search and filters. Built for speed, clarity,
              and a production-ready structure.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/register"
                className="rounded-full bg-[#1d1d1b] px-6 py-3 text-sm font-semibold text-white hover:bg-black"
              >
                Get started
              </Link>
              <Link
                href="/login"
                className="rounded-full border border-[#1d1d1b] px-6 py-3 text-sm font-semibold hover:bg-white"
              >
                I already have an account
              </Link>
            </div>
          </div>
          <div className="glass rounded-[32px] border border-white/60 p-8 shadow-[0_25px_70px_rgba(32,24,20,0.12)]">
            <div className="space-y-6">
              <div className="flex items-center justify-between text-sm text-[#6d6a63]">
                <span>Project pulse</span>
                <span className="rounded-full bg-[#f6f1ea] px-3 py-1 text-xs">
                  Live
                </span>
              </div>
              <div className="space-y-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm font-semibold">Onboarding audit</p>
                  <p className="text-xs text-[#6d6a63]">
                    Review permissions &amp; sign-up flow
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm font-semibold">Dashboard build</p>
                  <p className="text-xs text-[#6d6a63]">
                    Search, filter, and CRUD polish
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm font-semibold">Release prep</p>
                  <p className="text-xs text-[#6d6a63]">
                    JWT auth &amp; deployment checks
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-dashed border-[#ef7a4d]/50 p-4 text-xs text-[#6d6a63]">
                Secure auth, server validation, and a clean API surface ready for
                scale.
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
