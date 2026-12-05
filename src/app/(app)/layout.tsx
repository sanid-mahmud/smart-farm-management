import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Sidebar } from "@/components/sidebar";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const unread = await db.notification.count({ where: { userId: user.id, read: false } });
  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} unread={unread} />
      <main className="flex-1 overflow-x-hidden p-8">{children}</main>
    </div>
  );
}
