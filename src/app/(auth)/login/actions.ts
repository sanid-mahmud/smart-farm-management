"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, destroySession } from "@/lib/auth";
import type { ActionState } from "@/lib/action-state";
import type { Role } from "@/lib/constants";

const schema = z.object({ username: z.string().trim().min(1), password: z.string().min(1) });

export async function login(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = schema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: "Enter username and password." };

  const user = await db.user.findUnique({ where: { username: parsed.data.username } });
  const ok = user && (await bcrypt.compare(parsed.data.password, user.passwordHash));
  if (!user || !ok) return { error: "Invalid username or password." };

  await createSession({ id: user.id, name: user.name, role: user.role as Role });
  redirect("/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}
