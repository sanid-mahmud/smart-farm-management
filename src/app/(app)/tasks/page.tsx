import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import { Badge, ButtonLink, PageHeader, Table, Td } from "@/components/ui";
import { DeleteButton } from "@/components/delete-button";
import { deleteTask } from "./actions";

export default async function TasksPage() {
  const me = await requireUser();
  const where = me.role === "ADMIN" ? {} : me.role === "MANAGER" ? { assignedById: me.id } : { assignedToId: me.id };
  const tasks = await db.task.findMany({ where, include: { assignedBy: true, assignedTo: true }, orderBy: { id: "desc" } });
  const canManage = me.role !== "WORKER";
  const head = ["Title", "Assigned to", "Assigned by", "Due", "Status", ...(canManage ? [""] : [])];

  return (
    <>
      <PageHeader
        title={me.role === "WORKER" ? "My tasks" : "Tasks"}
        subtitle={`${tasks.length} task(s)`}
        action={canManage && <ButtonLink href="/tasks/new">+ Assign task</ButtonLink>}
      />
      <Table head={head} empty={tasks.length ? undefined : "No tasks yet."}>
        {tasks.map((t) => (
          <tr key={t.id}>
            <Td><Link href={`/tasks/${t.id}`} className="font-medium text-brand-700 hover:underline">{t.title}</Link></Td>
            <Td>{t.assignedTo.name}</Td>
            <Td>{t.assignedBy.name}</Td>
            <Td>{fmtDate(t.dueDate)}</Td>
            <Td><Badge tone={t.status === "COMPLETED" ? "green" : "amber"}>{t.status === "COMPLETED" ? "Completed" : "Pending"}</Badge></Td>
            {canManage && <Td><DeleteButton action={deleteTask.bind(null, t.id)} confirmText="Delete this task?" /></Td>}
          </tr>
        ))}
      </Table>
    </>
  );
}
