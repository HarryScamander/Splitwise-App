"use client";

import { useActionState } from "react";
import {
  changePassword,
  updateName,
  type ChangePasswordState,
  type UpdateNameState,
} from "@/lib/actions/profile";

const inputClasses =
  "w-full rounded-md border border-black/[.08] bg-white px-3 py-2 text-sm text-black outline-none focus:border-black/40 dark:border-white/[.145] dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-white/40";

function Feedback({ error, success }: { error?: string; success?: string }) {
  if (error) {
    return <p className="text-sm text-red-600 dark:text-red-400">{error}</p>;
  }
  if (success) {
    return (
      <p className="text-sm text-green-600 dark:text-green-400">{success}</p>
    );
  }
  return null;
}

export function UpdateNameForm({ currentName }: { currentName: string }) {
  const [state, formAction, isPending] = useActionState<
    UpdateNameState,
    FormData
  >(updateName, {});

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Nickname
        <input
          name="name"
          type="text"
          required
          maxLength={50}
          defaultValue={currentName}
          className={inputClasses}
        />
      </label>
      <Feedback error={state.error} success={state.success} />
      <button
        type="submit"
        disabled={isPending}
        className="self-start rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors hover:bg-[#383838] disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-[#ccc]"
      >
        {isPending ? "Saving…" : "Save nickname"}
      </button>
    </form>
  );
}

export function ChangePasswordForm() {
  const [state, formAction, isPending] = useActionState<
    ChangePasswordState,
    FormData
  >(changePassword, {});

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Current password
        <input
          name="currentPassword"
          type="password"
          required
          autoComplete="current-password"
          className={inputClasses}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        New password
        <input
          name="newPassword"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className={inputClasses}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Confirm new password
        <input
          name="confirmPassword"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className={inputClasses}
        />
      </label>
      <Feedback error={state.error} success={state.success} />
      <button
        type="submit"
        disabled={isPending}
        className="self-start rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors hover:bg-[#383838] disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-[#ccc]"
      >
        {isPending ? "Changing…" : "Change password"}
      </button>
    </form>
  );
}
