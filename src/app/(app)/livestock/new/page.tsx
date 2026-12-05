import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Card, PageHeader } from "@/components/ui";
import { LivestockForm } from "../livestock-form";

export default async function NewLivestockPage() {
  await requireUser(["ADMIN", "MANAGER"]);
  const managers = await db.user.findMany({ where: { role: "MANAGER" }, select: { id: true, name: true } });
  return (
    <>
      <PageHeader title="Add livestock" />
      <Card><LivestockForm managers={managers} /></Card>
    </>
  );
}
