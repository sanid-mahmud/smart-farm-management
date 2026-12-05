import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Card, PageHeader } from "@/components/ui";
import { LivestockForm } from "../../livestock-form";

export default async function EditLivestockPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser(["ADMIN", "MANAGER"]);
  const { id } = await params;
  const item = await db.livestock.findUnique({ where: { id: Number(id) } });
  if (!item) notFound();
  const managers = await db.user.findMany({ where: { role: "MANAGER" }, select: { id: true, name: true } });
  return (
    <>
      <PageHeader title={`Edit livestock — ${item.animalType}`} />
      <Card><LivestockForm item={item} managers={managers} /></Card>
    </>
  );
}
