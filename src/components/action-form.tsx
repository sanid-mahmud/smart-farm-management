"use client";

import { createContext, useActionState, useEffect, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { btnPrimary } from "./ui";
import type { ActionState } from "@/lib/action-state";

export const FieldErrorsContext = createContext<Record<string, string>>({});

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button className={btnPrimary} disabled={pending}>{pending ? "Saving..." : label}</button>;
}

/** Form wired to a server action. Shows the action's error message and pending state;
 *  <Field name="x"> inside it shows that field's validation error automatically. */
export function ActionForm({
  action, submitLabel = "Save", children, className,
}: {
  action: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  submitLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const lastData = useRef<FormData | null>(null);
  const [state, formAction] = useActionState(async (prev: ActionState, fd: FormData) => {
    lastData.current = fd;
    return action(prev, fd);
  }, undefined);

  // React clears the form after every action; put the typed values back when there is an error.
  useEffect(() => {
    if (!state?.error || !lastData.current || !formRef.current) return;
    for (const [name, value] of lastData.current.entries()) {
      const el = formRef.current.elements.namedItem(name);
      if (typeof value === "string" && el && "value" in el) (el as unknown as HTMLInputElement).value = value;
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className={className ?? "space-y-4"}>
      {state?.error && <p className="col-span-full rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>}
      <FieldErrorsContext.Provider value={state?.fieldErrors ?? {}}>{children}</FieldErrorsContext.Provider>
      <div className="col-span-full"><Submit label={submitLabel} /></div>
    </form>
  );
}
