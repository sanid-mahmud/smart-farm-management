"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { HEALTH_STATUSES } from "@/lib/constants";
import { formObject, zodState, type ActionState } from "@/lib/action-state";

const schema = z.object({
  animalType: z.string().trim().min(1, "Required"),
  breed: z.string().trim().min(1, "Required"),
  quantity: z.coerce.number().int().min(0, "Must be 0 or more"),
  healthStatus: z.enum(HEALTH_STATUSES),
  lastCheckup: z.coerce.date({ error: "Pick a date" }),
  managerId: z.coerce.number().int().optional().or(z.literal("").transform(() => undefined)),
});

export async function saveLivestock(id: number | null, _: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser(["ADMIN", "MANAGER"]);
  const parsed = schema.safeParse(formObject(fd));
  if (!parsed.success) return zodState(parsed.error);
  const data = { ...parsed.data, managerId: parsed.data.managerId || null };

  if (id) await db.livestock.update({ where: { id }, data });
  else await db.livestock.create({ data });

  revalidatePath("/livestock");
  redirect("/livestock");
}

export async function deleteLivestock(id: number) {
  await requireUser(["ADMIN", "MANAGER"]);
  await db.livestock.delete({ where: { id } });
  revalidatePath("/livestock");
}
