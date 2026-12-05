import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import { Badge, Card, PageHeader, StatCard } from "@/components/ui";

export default async function DashboardPage() {
  const me = await requireUser();
  const isWorker = me.role === "WORKER";
  const taskScope = me.role === "ADMIN" ? {} : isWorker ? { assignedToId: me.id } : { assignedById: me.id };

  const [pending, completed, unread, recent] = await Promise.all([
    db.task.count({ where: { ...taskScope, status: "PENDING" } }),
    db.task.count({ where: { ...taskScope, status: "COMPLETED" } }),
    db.notification.count({ where: { userId: me.id, read: false } }),
    db.task.findMany({ where: taskScope, orderBy: { id: "desc" }, take: 5, include: { assignedTo: true } }),
  ]);

  const farm = isWorker ? null : await Promise.all([
    db.crop.count(),
    db.livestock.aggregate({ _sum: { quantity: true } }),
    me.role === "ADMIN" ? db.employee.count() : Promise.resolve(null),
  ]);

  return (
    <>
      <PageHeader title={`Welcome, ${me.name}`} subtitle="Here's what's happening on the farm today." />
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {farm && <StatCard label="Crops" value={farm[0]} hint="crop records" />}
        {farm && <StatCard label="Livestock" value={farm[1]._sum.quantity ?? 0} hint="animals in total" />}
        {farm && farm[2] !== null && <StatCard label="Employees" value={farm[2]} />}
        <StatCard label="Pending tasks" value={pending} />
        <StatCard label="Completed tasks" value={completed} />
        <StatCard label="Unread notifications" value={unread} />
      </div>

      <h2 className="mb-3 text-lg font-medium">Recent tasks</h2>
      <Card>
        {recent.length === 0 && <p className="text-sm text-slate-400">No tasks yet.</p>}
        <ul className="divide-y divide-slate-100">
          {recent.map((t) => (
            <li key={t.id} className="flex items-center justify-between py-3 text-sm">
              <Link href={`/tasks/${t.id}`} className="font-medium text-brand-700 hover:underline">{t.title}</Link>
              <span className="flex items-center gap-3 text-slate-500">
                {t.assignedTo.name} · due {fmtDate(t.dueDate)}
                <Badge tone={t.status === "COMPLETED" ? "green" : "amber"}>{t.status === "COMPLETED" ? "Completed" : "Pending"}</Badge>
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
