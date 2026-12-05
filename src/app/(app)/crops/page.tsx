import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import { Badge, ButtonLink, PageHeader, SearchBox, Table, Td } from "@/components/ui";
import { DeleteButton } from "@/components/delete-button";
import { deleteCrop } from "./actions";

const tone = { Planned: "slate", Growing: "blue", Harvested: "green" } as const;

export default async function CropsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await requireUser(["ADMIN", "MANAGER"]);
  const { q = "" } = await searchParams;
  const crops = await db.crop.findMany({
    where: q ? { OR: [{ name: { contains: q } }, { type: { contains: q } }, { status: { contains: q } }] } : undefined,
    include: { manager: true },
    orderBy: { id: "desc" },
  });

  return (
    <>
      <PageHeader title="Crops" subtitle={`${crops.length} record(s)`} action={<ButtonLink href="/crops/new">+ Add crop</ButtonLink>} />
      <SearchBox defaultValue={q} placeholder="Search name, type, status..." />
      <Table head={["ID", "Name", "Type", "Area", "Qty", "Planted", "Harvest", "Status", "Manager", ""]} empty={crops.length ? undefined : "No crops found."}>
        {crops.map((c) => (
          <tr key={c.id}>
            <Td className="font-mono text-xs">C{String(c.id).padStart(4, "0")}</Td>
            <Td className="font-medium">{c.name}</Td>
            <Td>{c.type}</Td>
            <Td>{c.area}</Td>
            <Td>{c.quantity}</Td>
            <Td>{fmtDate(c.plantationDate)}</Td>
            <Td>{fmtDate(c.expectedHarvestDate)}</Td>
            <Td><Badge tone={tone[c.status as keyof typeof tone] ?? "slate"}>{c.status}</Badge></Td>
            <Td>{c.manager?.name ?? "—"}</Td>
            <Td className="flex gap-2">
              <ButtonLink href={`/crops/${c.id}/edit`} variant="ghost">Edit</ButtonLink>
              <DeleteButton action={deleteCrop.bind(null, c.id)} />
            </Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
