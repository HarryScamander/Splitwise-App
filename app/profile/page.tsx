import { redirect } from "next/navigation";
import {
  ChangePasswordForm,
  UpdateNameForm,
} from "@/components/profile-forms";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Profile · Splitwise" };

const sectionClasses =
  "rounded-lg border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-zinc-900";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [groupsCount, expensesPaid] = await Promise.all([
    prisma.groupMember.count({ where: { userId: user.id } }),
    prisma.expense.count({ where: { payerId: user.id } }),
  ]);

  const initials = user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
        Profile
      </h1>

      <div className="mt-6 flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-foreground text-xl font-semibold text-background dark:bg-white dark:text-black">
          {initials}
        </div>
        <div>
          <p className="text-lg font-medium text-black dark:text-zinc-50">
            {user.name}
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {user.email}
          </p>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg border border-black/[.08] bg-white p-4 dark:border-white/[.145] dark:bg-zinc-900">
          <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Member since
          </dt>
          <dd className="mt-1 text-sm font-medium text-black dark:text-zinc-50">
            {user.createdAt
              ? new Date(user.createdAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : "—"}
          </dd>
        </div>
        <div className="rounded-lg border border-black/[.08] bg-white p-4 dark:border-white/[.145] dark:bg-zinc-900">
          <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Groups
          </dt>
          <dd className="mt-1 text-sm font-medium text-black dark:text-zinc-50">
            {groupsCount}
          </dd>
        </div>
        <div className="rounded-lg border border-black/[.08] bg-white p-4 dark:border-white/[.145] dark:bg-zinc-900">
          <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Expenses paid
          </dt>
          <dd className="mt-1 text-sm font-medium text-black dark:text-zinc-50">
            {expensesPaid}
          </dd>
        </div>
      </dl>

      <section className={`mt-8 ${sectionClasses}`}>
        <h2 className="text-lg font-semibold tracking-tight text-black dark:text-zinc-50">
          Nickname
        </h2>
        <div className="mt-4">
          <UpdateNameForm currentName={user.name} />
        </div>
      </section>

      <section className={`mt-6 ${sectionClasses}`}>
        <h2 className="text-lg font-semibold tracking-tight text-black dark:text-zinc-50">
          Password
        </h2>
        <div className="mt-4">
          <ChangePasswordForm />
        </div>
      </section>
    </div>
  );
}
