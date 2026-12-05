import type { ZodError } from "zod";

export type ActionState = { error?: string; fieldErrors?: Record<string, string> } | undefined;

export function zodState(err: ZodError): ActionState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of err.issues) {
    const k = String(issue.path[0] ?? "form");
    fieldErrors[k] ??= issue.message;
  }
  return { error: "Please fix the highlighted fields.", fieldErrors };
}

export function formObject(fd: FormData) {
  return Object.fromEntries(fd.entries()) as Record<string, string>;
}
