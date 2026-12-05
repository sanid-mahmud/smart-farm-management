"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { formObject, zodState, type ActionState } from "@/lib/action-state";

const createSchema = z.object({
  title: z.string().trim().min(1, "Required"),
  description: z.string().trim().min(1, "Required"),
  dueDate: z.coerce.date({ error: "Pick a date" }),
  assignedToId: z.coerce.number({ error: "Choose a worker" }).int(),
});

/** Manager/Admin assigns a task -> worker gets a notification. */
export async function createTask(_: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireUser(["ADMIN", "MANAGER"]);
  const parsed = createSchema.safeParse(formObject(fd));
  if (!parsed.success) return zodState(parsed.error);

  const worker = await db.user.findFirst({ where: { id: parsed.data.assignedToId, role: "WORKER" } });
  if (!worker) return { error: "Choose a valid worker.", fieldErrors: { assignedToId: "Invalid worker" } };

  const task = await db.task.create({ data: { ...parsed.data, assignedById: me.id } });
  await db.notification.create({
    data: { userId: worker.id, message: `New task assigned: ${task.title}`, link: `/tasks/${task.id}` },
  });

  revalidatePath("/tasks");
  redirect("/tasks");
}

const submitSchema = z.object({ text: z.string().trim().min(1, "Write what you did") });

/** Worker submits work -> task completed, assigner gets a notification. */
export async function submitTask(taskId: number, _: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireUser(["WORKER"]);
  const parsed = submitSchema.safeParse(formObject(fd));
  if (!parsed.success) return zodState(parsed.error);

  const task = await db.task.findFirst({ where: { id: taskId, assignedToId: me.id } });
  if (!task) return { error: "Task not found." };
  if (task.status === "COMPLETED") return { error: "This task is already completed." };

  await db.$transaction([
    db.taskSubmission.create({ data: { taskId, workerId: me.id, text: parsed.data.text } }),
    db.task.update({ where: { id: taskId }, data: { status: "COMPLETED" } }),
    db.notification.create({
      data: { userId: task.assignedById, message: `Task submitted: ${task.title} by ${me.name}`, link: `/tasks/${taskId}` },
    }),
  ]);

  revalidatePath("/tasks");
  revalidatePath(`/tasks/${taskId}`);
  redirect(`/tasks/${taskId}`);
}

export async function deleteTask(id: number) {
  const me = await requireUser(["ADMIN", "MANAGER"]);
  await db.task.deleteMany({ where: { id, ...(me.role === "MANAGER" ? { assignedById: me.id } : {}) } });
  revalidatePath("/tasks");
}
