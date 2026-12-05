import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Card, PageHeader } from "@/components/ui";
import { EmployeeForm } from "../../employee-form";

export default async function EditEmployeePage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser(["ADMIN"]);
  const { id } = await params;
  const employee = await db.employee.findUnique({ where: { id: Number(id) } });
  if (!employee) notFound();
  return (<><PageHeader title={`Edit — ${employee.firstName} ${employee.lastName}`} /><Card><EmployeeForm employee={employee} /></Card></>);
}
