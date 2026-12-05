import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Card, PageHeader, btnGhost } from "@/components/ui";
import { markAllRead, openNotification } from "./actions";

export default async function NotificationsPage() {
  const me = await requireUser();
  const items = await db.notification.findMany({ where: { userId: me.id }, orderBy: { createdAt: "desc" }, take: 100 });
  const unread = items.filter((n) => !n.read).length;

  return (
    <>
      <PageHeader
        title="Notifications"
        subtitle={`${unread} unread`}
        action={unread > 0 && <form action={markAllRead}><button className={btnGhost}>Mark all as read</button></form>}
      />
      <div className="max-w-2xl space-y-2">
        {items.length === 0 && <Card><p className="text-center text-sm text-slate-400">No notifications.</p></Card>}
        {items.map((n) => (
          <form key={n.id} action={openNotification.bind(null, n.id)}>
            <button className={`w-full rounded-xl border p-4 text-left text-sm shadow-sm transition hover:border-brand-600 ${n.read ? "border-slate-200 bg-white text-slate-500" : "border-brand-100 bg-brand-50 font-medium"}`}>
              <span>{n.message}</span>
              <span className="mt-1 block text-xs font-normal text-slate-400">{n.createdAt.toLocaleString("en-GB")}</span>
            </button>
          </form>
        ))}
      </div>
    </>
  );
}
