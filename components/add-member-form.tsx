"use client";

import { useActionState } from "react";
import { addMember, type AddMemberState } from "@/lib/actions/groups";

const inputClasses =
  "w-full rounded-md border border-black/[.08] bg-white px-3 py-2 text-sm text-black outline-none focus:border-black/40 dark:border-white/[.145] dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-white/40";

export function AddMemberForm({ groupId }: { groupId: string }) {
  const [state, formAction, isPending] = useActionState<
    AddMemberState,
    FormData
  >(addMember, {});

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <input type="hidden" name="groupId" value={groupId} />
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          name="email"
          type="email"
          required
          placeholder="friend@email.com"
          className={inputClasses}
        />
        <button
          type="submit"
          disabled={isPending}
          className="shrink-0 rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors hover:bg-[#383838] disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-[#ccc]"
        >
          {isPending ? "Adding…" : "Add member"}
        </button>
      </div>
      {state.error && (
        <p className="text-sm text-red-600 dark:text-red-400">{state.error}</p>
      )}
    </form>
  );
}
