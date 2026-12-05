import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { ActionForm } from "@/components/action-form";
import { Card, Input, PageHeader, Select, Textarea } from "@/components/ui";
import { Field } from "@/components/field";
import { createTask } from "../actions";

export default async function NewTaskPage() {
  await requireUser(["ADMIN", "MANAGER"]);
  const workers = await db.user.findMany({ where: { role: "WORKER" }, orderBy: { name: "asc" } });
  return (
    <>
      <PageHeader title="Assign task" />
      <Card>
        <ActionForm action={createTask} submitLabel="Assign task" className="max-w-2xl space-y-4">
          <>
              <Field label="Title" name="title"><Input name="title" /></Field>
              <Field label="Description" name="description"><Textarea name="description" /></Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Due date" name="dueDate"><Input name="dueDate" type="date" /></Field>
                <Field label="Assign to" name="assignedToId">
                  <Select name="assignedToId" defaultValue="">
                    <option value="" disabled>Select worker...</option>
                    {workers.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
                  </Select>
                </Field>
              </div>
            </>
</ActionForm>
      </Card>
    </>
  );
}
