"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, register, type AuthState } from "@/lib/actions/auth";

const inputClasses =
  "w-full rounded-md border border-black/[.08] bg-white px-3 py-2 text-sm text-black outline-none focus:border-black/40 dark:border-white/[.145] dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-white/40";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const action = mode === "login" ? login : register;
  const [state, formAction, isPending] = useActionState<AuthState, FormData>(
    action,
    {},
  );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {mode === "register" && (
        <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Name
          <input name="name" type="text" required className={inputClasses} />
        </label>
      )}
      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Email
        <input
          name="email"
          type="email"
          required
          className={inputClasses}
          autoComplete="email"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Password
        <input
          name="password"
          type="password"
          required
          minLength={mode === "register" ? 8 : undefined}
          className={inputClasses}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
        />
      </label>

      {state.error && (
        <p className="text-sm text-red-600 dark:text-red-400">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors hover:bg-[#383838] disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-[#ccc]"
      >
        {isPending
          ? "Please wait…"
          : mode === "login"
            ? "Log in"
            : "Create account"}
      </button>

      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {mode === "login" ? (
          <>
            No account yet?{" "}
            <Link
              href="/register"
              className="font-medium text-zinc-950 underline dark:text-zinc-50"
            >
              Sign up
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-zinc-950 underline dark:text-zinc-50"
            >
              Log in
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
