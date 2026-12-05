"use client";

import { btnDanger } from "./ui";

export function DeleteButton({ action, label = "Delete", confirmText = "Delete this record? This cannot be undone." }: {
  action: () => Promise<void>; label?: string; confirmText?: string;
}) {
  return (
    <form action={action} onSubmit={(e) => { if (!confirm(confirmText)) e.preventDefault(); }}>
      <button className={`${btnDanger} !px-3 !py-1`}>{label}</button>
    </form>
  );
}
