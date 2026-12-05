import { ActionForm } from "@/components/action-form";
import { Input } from "@/components/ui";
import { Field } from "@/components/field";
import { toInputDate } from "@/lib/format";
import { saveEmployee } from "./actions";
import type { Employee } from "@prisma/client";

export function EmployeeForm({ employee }: { employee?: Employee }) {
  const action = saveEmployee.bind(null, employee?.id ?? null);
  return (
    <ActionForm action={action} submitLabel={employee ? "Update employee" : "Add employee"} className="grid max-w-3xl gap-4 sm:grid-cols-2">
      <>
          <Field label="First name" name="firstName"><Input name="firstName" defaultValue={employee?.firstName} /></Field>
          <Field label="Last name" name="lastName"><Input name="lastName" defaultValue={employee?.lastName} /></Field>
          <Field label="Email" name="email"><Input name="email" type="email" defaultValue={employee?.email} /></Field>
          <Field label="Hire date" name="hireDate"><Input name="hireDate" type="date" defaultValue={employee && toInputDate(employee.hireDate)} /></Field>
          <Field label="Salary (BDT)" name="salary"><Input name="salary" type="number" step="1" defaultValue={employee?.salary} /></Field>
        </>
</ActionForm>
  );
}
