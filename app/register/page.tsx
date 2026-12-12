import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Sign up · Splitwise" };

export default async function RegisterPage() {
  if (await getCurrentUser()) redirect("/groups");

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-6 px-4 py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
        Create your account
      </h1>
      <AuthForm mode="register" />
    </div>
  );
}
