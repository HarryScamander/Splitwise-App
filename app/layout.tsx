import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { logout } from "@/lib/actions/auth";
import { getCurrentUser } from "@/lib/auth";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Splitwise",
  description: "Split expenses with friends, settle up fairly.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const user = await getCurrentUser();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-black">
        <header className="border-b border-black/[.08] bg-white dark:border-white/[.145] dark:bg-black">
          <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-black dark:text-zinc-50"
            >
              Splitwise
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              {user ? (
                <>
                  <Link
                    href="/groups"
                    className="font-medium text-zinc-700 hover:text-black dark:text-zinc-300 dark:hover:text-white"
                  >
                    Groups
                  </Link>
                  <Link
                    href="/profile"
                    className="font-medium text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                  >
                    {user.name}
                  </Link>
                  <form action={logout}>
                    <button
                      type="submit"
                      className="font-medium text-zinc-700 hover:text-black dark:text-zinc-300 dark:hover:text-white"
                    >
                      Log out
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="font-medium text-zinc-700 hover:text-black dark:text-zinc-300 dark:hover:text-white"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-full bg-foreground px-4 py-1.5 font-medium text-background transition-colors hover:bg-[#383838] dark:bg-white dark:text-black dark:hover:bg-[#ccc]"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </nav>
          </div>
        </header>
        <main className="flex flex-1 flex-col">{children}</main>
      </body>
    </html>
  );
}
