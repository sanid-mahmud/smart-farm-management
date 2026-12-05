"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { formObject, zodState, type ActionState } from "@/lib/action-state";

const schema = z.object({
  firstName: z.string().trim().min(1, "Required"),
  lastName: z.string().trim().min(1, "Required"),
  email: z.string().trim().email("Invalid email"),
  hireDate: z.coerce.date({ error: "Pick a date" }),
  salary: z.coerce.number().min(0, "Must be 0 or more"),
});

export async function saveEmployee(id: number | null, _: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser(["ADMIN"]);
  const parsed = schema.safeParse(formObject(fd));
  if (!parsed.success) return zodState(parsed.error);

  const clash = await db.employee.findUnique({ where: { email: parsed.data.email } });
  if (clash && clash.id !== id) return { error: "An employee with this email already exists.", fieldErrors: { email: "Already in use" } };

  if (id) await db.employee.update({ where: { id }, data: parsed.data });
  else await db.employee.create({ data: parsed.data });

  revalidatePath("/employees");
  redirect("/employees");
}

export async function deleteEmployee(id: number) {
  await requireUser(["ADMIN"]);
  await db.employee.delete({ where: { id } });
  revalidatePath("/employees");
}
