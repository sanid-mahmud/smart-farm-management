import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate, fmtMoney } from "@/lib/format";
import { ButtonLink, PageHeader, SearchBox, Table, Td } from "@/components/ui";
import { DeleteButton } from "@/components/delete-button";
import { deleteEmployee } from "./actions";

export default async function EmployeesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await requireUser(["ADMIN"]);
  const { q = "" } = await searchParams;
  const list = await db.employee.findMany({
    where: q ? { OR: [{ firstName: { contains: q } }, { lastName: { contains: q } }, { email: { contains: q } }] } : undefined,
    orderBy: { id: "desc" },
  });
  return (
    <>
      <PageHeader title="Employees" subtitle={`${list.length} record(s)`} action={<ButtonLink href="/employees/new">+ Add employee</ButtonLink>} />
      <SearchBox defaultValue={q} placeholder="Search name or email..." />
      <Table head={["ID", "Name", "Email", "Hired", "Salary", ""]} empty={list.length ? undefined : "No employees found."}>
        {list.map((m) => (
          <tr key={m.id}>
            <Td className="font-mono text-xs">E{String(m.id).padStart(4, "0")}</Td>
            <Td className="font-medium">{m.firstName} {m.lastName}</Td>
            <Td>{m.email}</Td>
            <Td>{fmtDate(m.hireDate)}</Td>
            <Td>{fmtMoney(m.salary)}</Td>
            <Td className="flex gap-2">
              <ButtonLink href={`/employees/${m.id}/edit`} variant="ghost">Edit</ButtonLink>
              <DeleteButton action={deleteEmployee.bind(null, m.id)} />
            </Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
