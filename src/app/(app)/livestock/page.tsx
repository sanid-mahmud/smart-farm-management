import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import { Badge, ButtonLink, PageHeader, SearchBox, Table, Td } from "@/components/ui";
import { DeleteButton } from "@/components/delete-button";
import { deleteLivestock } from "./actions";

const tone = { Healthy: "green", "Under Treatment": "amber", Sick: "red", Quarantined: "red" } as const;

export default async function LivestockPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await requireUser(["ADMIN", "MANAGER"]);
  const { q = "" } = await searchParams;
  const items = await db.livestock.findMany({
    where: q ? { OR: [{ animalType: { contains: q } }, { breed: { contains: q } }, { healthStatus: { contains: q } }] } : undefined,
    include: { manager: true },
    orderBy: { id: "desc" },
  });

  return (
    <>
      <PageHeader title="Livestock" subtitle={`${items.length} record(s)`} action={<ButtonLink href="/livestock/new">+ Add livestock</ButtonLink>} />
      <SearchBox defaultValue={q} placeholder="Search type, breed, health..." />
      <Table head={["ID", "Animal", "Breed", "Qty", "Health", "Last checkup", "Manager", ""]} empty={items.length ? undefined : "No livestock found."}>
        {items.map((l) => (
          <tr key={l.id}>
            <Td className="font-mono text-xs">A{String(l.id).padStart(4, "0")}</Td>
            <Td className="font-medium">{l.animalType}</Td>
            <Td>{l.breed}</Td>
            <Td>{l.quantity}</Td>
            <Td><Badge tone={tone[l.healthStatus as keyof typeof tone] ?? "slate"}>{l.healthStatus}</Badge></Td>
            <Td>{fmtDate(l.lastCheckup)}</Td>
            <Td>{l.manager?.name ?? "—"}</Td>
            <Td className="flex gap-2">
              <ButtonLink href={`/livestock/${l.id}/edit`} variant="ghost">Edit</ButtonLink>
              <DeleteButton action={deleteLivestock.bind(null, l.id)} />
            </Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
