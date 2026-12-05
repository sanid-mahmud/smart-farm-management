import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Card, PageHeader } from "@/components/ui";
import { CropForm } from "../../crop-form";

export default async function EditCropPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser(["ADMIN", "MANAGER"]);
  const { id } = await params;
  const crop = await db.crop.findUnique({ where: { id: Number(id) } });
  if (!crop) notFound();
  const managers = await db.user.findMany({ where: { role: "MANAGER" }, select: { id: true, name: true } });
  return (
    <>
      <PageHeader title={`Edit crop — ${crop.name}`} />
      <Card><CropForm crop={crop} managers={managers} /></Card>
    </>
  );
}
