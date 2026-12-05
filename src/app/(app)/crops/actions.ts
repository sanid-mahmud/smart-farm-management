"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { CROP_STATUSES } from "@/lib/constants";
import { formObject, zodState, type ActionState } from "@/lib/action-state";

const schema = z.object({
  name: z.string().trim().min(1, "Required"),
  type: z.string().trim().min(1, "Required"),
  area: z.coerce.number().positive("Must be > 0"),
  quantity: z.coerce.number().min(0, "Must be 0 or more"),
  plantationDate: z.coerce.date({ error: "Pick a date" }),
  expectedHarvestDate: z.coerce.date({ error: "Pick a date" }),
  status: z.enum(CROP_STATUSES),
  managerId: z.coerce.number().int().optional().or(z.literal("").transform(() => undefined)),
}).refine((d) => d.expectedHarvestDate >= d.plantationDate, {
  path: ["expectedHarvestDate"], message: "Must be after plantation date",
});

export async function saveCrop(id: number | null, _: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser(["ADMIN", "MANAGER"]);
  const parsed = schema.safeParse(formObject(fd));
  if (!parsed.success) return zodState(parsed.error);
  const data = { ...parsed.data, managerId: parsed.data.managerId || null };

  if (id) await db.crop.update({ where: { id }, data });
  else await db.crop.create({ data });

  revalidatePath("/crops");
  redirect("/crops");
}

export async function deleteCrop(id: number) {
  await requireUser(["ADMIN", "MANAGER"]);
  await db.crop.delete({ where: { id } });
  revalidatePath("/crops");
}
