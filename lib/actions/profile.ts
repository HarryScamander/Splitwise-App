"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser, hashPassword, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type UpdateNameState = { error?: string; success?: string };
export type ChangePasswordState = { error?: string; success?: string };

export async function updateName(
  _previousState: UpdateNameState,
  formData: FormData,
): Promise<UpdateNameState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Nickname is required." };
  if (name.length > 50) {
    return { error: "Nickname must be 50 characters or fewer." };
  }

  await prisma.user.update({ where: { id: user.id }, data: { name } });

  revalidatePath("/profile");
  revalidatePath("/", "layout");
  return { success: "Nickname updated." };
}

export async function changePassword(
  _previousState: ChangePasswordState,
  formData: FormData,
): Promise<ChangePasswordState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newPassword = String(formData.get("newPassword") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!currentPassword || !newPassword || !confirmPassword) {
    return { error: "All fields are required." };
  }

  const record = await prisma.user.findUnique({ where: { id: user.id } });
  if (
    !record?.passwordHash ||
    !(await verifyPassword(currentPassword, record.passwordHash))
  ) {
    return { error: "Current password is incorrect." };
  }
  if (newPassword.length < 8) {
    return { error: "New password must be at least 8 characters." };
  }
  if (newPassword !== confirmPassword) {
    return { error: "New passwords do not match." };
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await hashPassword(newPassword) },
  });

  return { success: "Password changed." };
}
