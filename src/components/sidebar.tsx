import Link from "next/link";
import { NAV } from "@/config/nav";
import type { SessionUser } from "@/lib/auth";
import { logout } from "@/app/(auth)/login/actions";
import { UnreadBadge } from "./notification-bell";

export function Sidebar({ user, unread }: { user: SessionUser; unread: number }) {
  return (
    <aside className="flex w-60 shrink-0 flex-col bg-brand-900 text-brand-50">
      <div className="px-5 py-5 text-lg font-semibold">🌱 Farm Manager</div>
      <nav className="flex-1 space-y-1 px-3">
        {NAV.filter((n) => n.roles.includes(user.role)).map((n) => (
          <Link key={n.href} href={n.href} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-white/10">
            <span className="w-5 text-center">{n.icon}</span>
            {n.label}
            {n.href === "/notifications" && <UnreadBadge initial={unread} />}
          </Link>
        ))}
      </nav>
      <div className="border-t border-white/10 p-4 text-sm">
        <p className="font-medium">{user.name}</p>
        <p className="mb-3 text-xs capitalize text-brand-100/70">{user.role.toLowerCase()}</p>
        <form action={logout}>
          <button className="w-full rounded-lg bg-white/10 px-3 py-2 text-left hover:bg-white/20">Log out</button>
        </form>
      </div>
    </aside>
  );
}
