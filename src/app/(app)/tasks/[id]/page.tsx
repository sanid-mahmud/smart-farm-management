import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import { ActionForm } from "@/components/action-form";
import { Badge, ButtonLink, Card, PageHeader, Textarea } from "@/components/ui";
import { Field } from "@/components/field";
import { submitTask } from "../actions";

export default async function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const me = await requireUser();
  const { id } = await params;
  const task = await db.task.findUnique({
    where: { id: Number(id) },
    include: { assignedBy: true, assignedTo: true, submissions: { include: { worker: true }, orderBy: { id: "desc" } } },
  });
  if (!task) notFound();

  // Access: admin sees all, manager their own, worker only tasks assigned to them.
  const allowed = me.role === "ADMIN" || task.assignedById === me.id || task.assignedToId === me.id;
  if (!allowed) notFound();

  const done = task.status === "COMPLETED";
  return (
    <>
      <PageHeader title={task.title} action={<ButtonLink href="/tasks" variant="ghost">← Back</ButtonLink>} />
      <div className="grid max-w-3xl gap-4">
        <Card>
          <div className="mb-3 flex items-center gap-3">
            <Badge tone={done ? "green" : "amber"}>{done ? "Completed" : "Pending"}</Badge>
            <span className="text-sm text-slate-500">Due {fmtDate(task.dueDate)}</span>
          </div>
          <p className="whitespace-pre-wrap text-sm">{task.description}</p>
          <p className="mt-4 text-xs text-slate-500">
            Assigned by {task.assignedBy.name} to {task.assignedTo.name} on {fmtDate(task.createdAt)}
          </p>
        </Card>

        {task.submissions.map((s) => (
          <Card key={s.id}>
            <p className="mb-1 text-xs text-slate-500">Submitted by {s.worker.name} on {fmtDate(s.createdAt)}</p>
            <p className="whitespace-pre-wrap text-sm">{s.text}</p>
          </Card>
        ))}

        {me.role === "WORKER" && !done && (
          <Card>
            <h2 className="mb-3 font-medium">Submit your work</h2>
            <ActionForm action={submitTask.bind(null, task.id)} submitLabel="Submit task">
              <Field label="Details" name="text"><Textarea name="text" placeholder="Describe what you completed..." /></Field>
</ActionForm>
          </Card>
        )}
      </div>
    </>
  );
}
