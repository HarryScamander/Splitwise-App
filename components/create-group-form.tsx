"use client";

import { useActionState } from "react";
import { createGroup, type CreateGroupState } from "@/lib/actions/groups";

const CURRENCIES = [
  "USD",
  "EUR",
  "GBP",
  "CNY",
  "JPY",
  "KHR",
  "THB",
  "VND",
  "SGD",
  "AUD",
];

const inputClasses =
  "w-full rounded-md border border-black/[.08] bg-white px-3 py-2 text-sm text-black outline-none focus:border-black/40 dark:border-white/[.145] dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-white/40";

export function CreateGroupForm() {
  const [state, formAction, isPending] = useActionState<
    CreateGroupState,
    FormData
  >(createGroup, {});

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Group name
        <input
          name="name"
          type="text"
          required
          placeholder="Trip to Angkor Wat"
          className={inputClasses}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Type
          <select name="type" defaultValue="ONE_OFF" className={inputClasses}>
            <option value="ONE_OFF">One-off (trip, event)</option>
            <option value="RECURRING">Recurring (flat, household)</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Base currency
          <select
            name="baseCurrency"
            defaultValue="USD"
            className={inputClasses}
          >
            {CURRENCIES.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </label>
      </div>

      {state.error && (
        <p className="text-sm text-red-600 dark:text-red-400">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="self-start rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors hover:bg-[#383838] disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-[#ccc]"
      >
        {isPending ? "Creating…" : "Create group"}
      </button>
    </form>
  );
}
