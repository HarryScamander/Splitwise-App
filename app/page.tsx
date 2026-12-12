import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50">
        Split expenses with friends, settle up fairly.
      </h1>
      <p className="mt-4 max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Create groups, track shared expenses in any currency, and let
        Splitwise work out exactly who owes whom.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {user ? (
          <Link
            href="/groups"
            className="rounded-full bg-foreground px-6 py-3 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:bg-white dark:text-black dark:hover:bg-[#ccc]"
          >
            Go to your groups
          </Link>
        ) : (
          <>
            <Link
              href="/register"
              className="rounded-full bg-foreground px-6 py-3 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:bg-white dark:text-black dark:hover:bg-[#ccc]"
            >
              Get started
            </Link>
            <Link
              href="/login"
              className="rounded-full border border-black/[.08] px-6 py-3 text-base font-medium text-zinc-950 transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:text-zinc-50 dark:hover:bg-white/[.08]"
            >
              Log in
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
