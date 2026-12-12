import Link from "next/link";
import { redirect } from "next/navigation";
import { CreateGroupForm } from "@/components/create-group-form";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Your groups · Splitwise" };

export default async function GroupsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const memberships = await prisma.groupMember.findMany({
    where: { userId: user.id },
    include: {
      group: {
        include: { memberships: true },
      },
    },
    orderBy: { joinedAt: "asc" },
  });

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
        Your groups
      </h1>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {memberships.length === 0 && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            You are not in any groups yet. Create your first one below.
          </p>
        )}
        {memberships.map(({ group, role }) => (
          <Link
            key={group.id}
            href={`/groups/${group.id}`}
            className="rounded-lg border border-black/[.08] bg-white p-4 transition-colors hover:bg-black/[.02] dark:border-white/[.145] dark:bg-zinc-900 dark:hover:bg-white/[.04]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium text-black dark:text-zinc-50">
                {group.name}
              </span>
              <span className="rounded-full bg-black/[.06] px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-white/[.08] dark:text-zinc-300">
                {role === "ADMIN" ? "Admin" : "Member"}
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {group.type === "ONE_OFF" ? "One-off" : "Recurring"} ·{" "}
              {group.memberships.length}{" "}
              {group.memberships.length === 1 ? "member" : "members"}
            </p>
          </Link>
        ))}
      </div>

      <section className="mt-12 max-w-md">
        <h2 className="text-lg font-semibold tracking-tight text-black dark:text-zinc-50">
          Create a group
        </h2>
        <div className="mt-4">
          <CreateGroupForm />
        </div>
      </section>
    </div>
  );
}
