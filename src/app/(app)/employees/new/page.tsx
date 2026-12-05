import { requireUser } from "@/lib/auth";
import { Card, PageHeader } from "@/components/ui";
import { EmployeeForm } from "../employee-form";

export default async function NewEmployeePage() {
  await requireUser(["ADMIN"]);
  return (<><PageHeader title="Add employee" /><Card><EmployeeForm /></Card></>);
}
