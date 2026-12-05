"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";

export async function markAllRead() {
  const me = await requireUser();
  await db.notification.updateMany({ where: { userId: me.id, read: false }, data: { read: true } });
  revalidatePath("/notifications");
  revalidatePath("/", "layout");
}

/** Mark one as read and go to the related page. */
export async function openNotification(id: number) {
  const me = await requireUser();
  const n = await db.notification.findFirst({ where: { id, userId: me.id } });
  if (!n) return;
  await db.notification.update({ where: { id }, data: { read: true } });
  revalidatePath("/", "layout");
  redirect(n.link ?? "/notifications");
}
