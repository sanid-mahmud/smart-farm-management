"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { ROLES } from "@/lib/constants";
import { formObject, zodState, type ActionState } from "@/lib/action-state";

const schema = z.object({
  name: z.string().trim().min(1, "Required"),
  username: z.string().trim().min(3, "At least 3 characters").regex(/^[a-z0-9_.-]+$/i, "Letters, numbers, . _ - only"),
  password: z.string().min(8, "At least 8 characters"),
  role: z.enum(ROLES),
});

export async function createUser(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser(["ADMIN"]);
  const parsed = schema.safeParse(formObject(fd));
  if (!parsed.success) return zodState(parsed.error);

  const { password, ...rest } = parsed.data;
  if (await db.user.findUnique({ where: { username: rest.username } }))
    return { error: "Username already taken.", fieldErrors: { username: "Already taken" } };

  await db.user.create({ data: { ...rest, passwordHash: await bcrypt.hash(password, 10) } });
  revalidatePath("/users");
  redirect("/users");
}

export async function deleteUser(id: number) {
  const me = await requireUser(["ADMIN"]);
  if (me.id === id) return; // can't delete yourself
  await db.user.delete({ where: { id } });
  revalidatePath("/users");
}
