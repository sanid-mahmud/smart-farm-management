"use client";

import { useContext, type ReactNode } from "react";
import { FieldErrorsContext } from "./action-form";

/** Label + input wrapper. `name` must match the input's name to show its error. */
export function Field({ label, name, children }: { label: string; name: string; children: ReactNode }) {
  const error = useContext(FieldErrorsContext)[name];
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
