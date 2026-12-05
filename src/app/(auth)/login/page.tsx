import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ActionForm } from "@/components/action-form";
import { Card, Input } from "@/components/ui";
import { Field } from "@/components/field";
import { login } from "./actions";

export default async function LoginPage() {
  if (await getSession()) redirect("/dashboard");
  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-50 p-4">
      <Card className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold">🌱 Farm Manager</h1>
        <p className="mb-6 mt-1 text-sm text-slate-500">Sign in to continue</p>
        <ActionForm action={login} submitLabel="Sign in">
          <>
              <Field label="Username" name="username"><Input name="username" autoComplete="username" autoFocus /></Field>
              <Field label="Password" name="password"><Input name="password" type="password" autoComplete="current-password" /></Field>
            </>
</ActionForm>
      </Card>
    </main>
  );
}
