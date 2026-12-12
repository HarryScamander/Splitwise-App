"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type CreateGroupState = { error?: string };
export type AddMemberState = { error?: string };

const BASE_CURRENCIES = [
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
] as const;

export async function createGroup(
  _previousState: CreateGroupState,
  formData: FormData,
): Promise<CreateGroupState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const name = String(formData.get("name") ?? "").trim();
  const type = String(formData.get("type") ?? "");
  const baseCurrency = String(formData.get("baseCurrency") ?? "").trim();

  if (!name) return { error: "Group name is required." };
  if (type !== "ONE_OFF" && type !== "RECURRING") {
    return { error: "Group type is invalid." };
  }
  if (!BASE_CURRENCIES.includes(baseCurrency as (typeof BASE_CURRENCIES)[number])) {
    return { error: "Currency is invalid." };
  }

  const group = await prisma.group.create({
    data: {
      name,
      type,
      baseCurrency,
      memberships: {
        create: { userId: user.id, role: "ADMIN" },
      },
    },
  });

  revalidatePath("/groups");
  redirect(`/groups/${group.id}`);
}

export async function addMember(
  _previousState: AddMemberState,
  formData: FormData,
): Promise<AddMemberState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const groupId = String(formData.get("groupId") ?? "");
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  const group = await prisma.group.findUnique({
    where: { id: groupId },
    include: { memberships: true },
  });
  if (!group || !group.memberships.some((m) => m.userId === user.id)) {
    return { error: "Group not found." };
  }

  const memberToAdd = await prisma.user.findUnique({ where: { email } });
  if (!memberToAdd) {
    return { error: "No user with that email has signed up yet." };
  }
  if (group.memberships.some((m) => m.userId === memberToAdd.id)) {
    return { error: `${memberToAdd.name} is already a member.` };
  }

  await prisma.groupMember.create({
    data: { groupId, userId: memberToAdd.id, role: "MEMBER" },
  });

  revalidatePath(`/groups/${groupId}`);
  return {};
}
