import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AddMemberForm } from "@/components/add-member-form";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function GroupPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const group = await prisma.group.findUnique({
    where: { id },
    include: {
      memberships: {
        include: { user: true },
        orderBy: { joinedAt: "asc" },
      },
    },
  });
  if (!group || !group.memberships.some((m) => m.userId === user.id)) {
    notFound();
  }

  const expensesCount = await prisma.expense.count({
    where: { groupId: group.id },
  });

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10">
      <Link
        href="/groups"
        className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
      >
        ← All groups
      </Link>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
          {group.name}
        </h1>
        <span className="rounded-full bg-black/[.06] px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-white/[.08] dark:text-zinc-300">
          {group.type === "ONE_OFF" ? "One-off" : "Recurring"} ·{" "}
          {group.baseCurrency}
        </span>
      </div>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        {expensesCount} {expensesCount === 1 ? "expense" : "expenses"} recorded
      </p>

      <section className="mt-10 max-w-md">
        <h2 className="text-lg font-semibold tracking-tight text-black dark:text-zinc-50">
          Members
        </h2>
        <ul className="mt-3 flex flex-col divide-y divide-black/[.06] dark:divide-white/[.1]">
          {group.memberships.map((membership) => (
            <li
              key={membership.id}
              className="flex items-center justify-between py-2 text-sm"
            >
              <span className="text-black dark:text-zinc-50">
                {membership.user.name}
                <span className="ml-2 text-zinc-500 dark:text-zinc-400">
                  {membership.user.email}
                </span>
              </span>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {membership.role === "ADMIN" ? "Admin" : "Member"}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <AddMemberForm groupId={group.id} />
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            Members are added by email — they need to have signed up first.
          </p>
        </div>
      </section>
    </div>
  );
}
