"use client";

import { useEffect, useState } from "react";

/** Unread badge in the sidebar; refreshes every 10 seconds. */
export function UnreadBadge({ initial }: { initial: number }) {
  const [n, setN] = useState(initial);
  useEffect(() => {
    const t = setInterval(async () => {
      try {
        const r = await fetch("/api/notifications/count", { cache: "no-store" });
        if (r.ok) setN((await r.json()).count);
      } catch {}
    }, 10000);
    return () => clearInterval(t);
  }, []);
  if (!n) return null;
  return <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">{n}</span>;
}
