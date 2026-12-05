import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import { Badge, ButtonLink, PageHeader, Table, Td } from "@/components/ui";
import { DeleteButton } from "@/components/delete-button";
import { deleteUser } from "./actions";

const tone = { ADMIN: "red", MANAGER: "blue", WORKER: "green" } as const;

export default async function UsersPage() {
  const me = await requireUser(["ADMIN"]);
  const users = await db.user.findMany({ orderBy: { id: "asc" } });
  return (
    <>
      <PageHeader title="User accounts" subtitle="People who can log in to the system" action={<ButtonLink href="/users/new">+ New account</ButtonLink>} />
      <Table head={["Name", "Username", "Role", "Created", ""]}>
        {users.map((u) => (
          <tr key={u.id}>
            <Td className="font-medium">{u.name}</Td>
            <Td>{u.username}</Td>
            <Td><Badge tone={tone[u.role as keyof typeof tone]}>{u.role}</Badge></Td>
            <Td>{fmtDate(u.createdAt)}</Td>
            <Td>{u.id !== me.id && <DeleteButton action={deleteUser.bind(null, u.id)} confirmText={`Delete account "${u.username}"? Their tasks will be removed too.`} />}</Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
