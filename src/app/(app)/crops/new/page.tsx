import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Card, PageHeader } from "@/components/ui";
import { CropForm } from "../crop-form";

export default async function NewCropPage() {
  await requireUser(["ADMIN", "MANAGER"]);
  const managers = await db.user.findMany({ where: { role: "MANAGER" }, select: { id: true, name: true } });
  return (
    <>
      <PageHeader title="Add crop" />
      <Card><CropForm managers={managers} /></Card>
    </>
  );
}
