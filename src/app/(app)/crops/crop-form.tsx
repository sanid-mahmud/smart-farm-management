import { ActionForm } from "@/components/action-form";
import { Input, Select } from "@/components/ui";
import { Field } from "@/components/field";
import { CROP_STATUSES } from "@/lib/constants";
import { toInputDate } from "@/lib/format";
import { saveCrop } from "./actions";
import type { Crop } from "@prisma/client";

export function CropForm({ crop, managers }: { crop?: Crop; managers: { id: number; name: string }[] }) {
  const action = saveCrop.bind(null, crop?.id ?? null);
  return (
    <ActionForm action={action} submitLabel={crop ? "Update crop" : "Add crop"} className="grid max-w-3xl gap-4 sm:grid-cols-2">
      <>
          <Field label="Crop name" name="name"><Input name="name" defaultValue={crop?.name} /></Field>
          <Field label="Crop type" name="type"><Input name="type" defaultValue={crop?.type} placeholder="Cereal, Vegetable..." /></Field>
          <Field label="Area (acres)" name="area"><Input name="area" type="number" step="0.01" defaultValue={crop?.area} /></Field>
          <Field label="Quantity" name="quantity"><Input name="quantity" type="number" step="0.01" defaultValue={crop?.quantity} /></Field>
          <Field label="Plantation date" name="plantationDate"><Input name="plantationDate" type="date" defaultValue={crop && toInputDate(crop.plantationDate)} /></Field>
          <Field label="Expected harvest" name="expectedHarvestDate"><Input name="expectedHarvestDate" type="date" defaultValue={crop && toInputDate(crop.expectedHarvestDate)} /></Field>
          <Field label="Status" name="status">
            <Select name="status" defaultValue={crop?.status ?? "Planned"}>{CROP_STATUSES.map((s) => <option key={s}>{s}</option>)}</Select>
          </Field>
          <Field label="Managed by" name="managerId">
            <Select name="managerId" defaultValue={crop?.managerId ?? ""}>
              <option value="">— Unassigned —</option>
              {managers.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </Select>
          </Field>
        </>
</ActionForm>
  );
}
