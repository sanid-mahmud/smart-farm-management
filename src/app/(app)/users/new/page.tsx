import { requireUser } from "@/lib/auth";
import { ActionForm } from "@/components/action-form";
import { Card, Input, PageHeader, Select } from "@/components/ui";
import { Field } from "@/components/field";
import { ROLES } from "@/lib/constants";
import { createUser } from "../actions";

export default async function NewUserPage() {
  await requireUser(["ADMIN"]);
  return (
    <>
      <PageHeader title="New account" />
      <Card>
        <ActionForm action={createUser} submitLabel="Create account" className="grid max-w-3xl gap-4 sm:grid-cols-2">
          <>
              <Field label="Full name" name="name"><Input name="name" /></Field>
              <Field label="Username" name="username"><Input name="username" autoComplete="off" /></Field>
              <Field label="Password" name="password"><Input name="password" type="password" autoComplete="new-password" /></Field>
              <Field label="Role" name="role">
                <Select name="role" defaultValue="WORKER">{ROLES.map((r) => <option key={r}>{r}</option>)}</Select>
              </Field>
            </>
</ActionForm>
      </Card>
    </>
  );
}
