import { ActionForm } from "@/components/action-form";
import { Input, Select } from "@/components/ui";
import { Field } from "@/components/field";
import { HEALTH_STATUSES } from "@/lib/constants";
import { toInputDate } from "@/lib/format";
import { saveLivestock } from "./actions";
import type { Livestock } from "@prisma/client";

export function LivestockForm({ item, managers }: { item?: Livestock; managers: { id: number; name: string }[] }) {
  const action = saveLivestock.bind(null, item?.id ?? null);
  return (
    <ActionForm action={action} submitLabel={item ? "Update" : "Add livestock"} className="grid max-w-3xl gap-4 sm:grid-cols-2">
      <>
          <Field label="Animal type" name="animalType"><Input name="animalType" defaultValue={item?.animalType} placeholder="Cow, Goat..." /></Field>
          <Field label="Breed" name="breed"><Input name="breed" defaultValue={item?.breed} /></Field>
          <Field label="Quantity" name="quantity"><Input name="quantity" type="number" defaultValue={item?.quantity} /></Field>
          <Field label="Health status" name="healthStatus">
            <Select name="healthStatus" defaultValue={item?.healthStatus ?? "Healthy"}>{HEALTH_STATUSES.map((s) => <option key={s}>{s}</option>)}</Select>
          </Field>
          <Field label="Last checkup" name="lastCheckup"><Input name="lastCheckup" type="date" defaultValue={item && toInputDate(item.lastCheckup)} /></Field>
          <Field label="Managed by" name="managerId">
            <Select name="managerId" defaultValue={item?.managerId ?? ""}>
              <option value="">— Unassigned —</option>
              {managers.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </Select>
          </Field>
        </>
</ActionForm>
  );
}
