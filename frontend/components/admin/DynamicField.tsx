"use client";

import type { Control, FieldErrors, FieldValues, UseFormRegister } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { FieldConfig } from "@/components/admin/entity-configs";
import { StringArrayField } from "@/components/admin/fields/StringArrayField";
import { PairArrayField } from "@/components/admin/fields/PairArrayField";
import { ImageField } from "@/components/admin/fields/ImageField";
import { ImageArrayField } from "@/components/admin/fields/ImageArrayField";

type DynamicFieldProps = {
  field: FieldConfig;
  control: Control<FieldValues>;
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
};

/** Dispatches a FieldConfig to the right input renderer, wrapped in a shared label + error row. */
export function DynamicField({ field, control, register, errors }: DynamicFieldProps) {
  const error = errors[field.name];
  const errorMessage = typeof error?.message === "string" ? error.message : undefined;

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={field.name}>
        {field.label}
        {field.required ? <span className="text-destructive"> *</span> : null}
      </Label>

      {field.type === "text" ? (
        <Input id={field.name} {...register(field.name)} />
      ) : null}

      {field.type === "textarea" ? (
        <Textarea id={field.name} rows={4} {...register(field.name)} />
      ) : null}

      {field.type === "string[]" ? (
        <StringArrayField name={field.name} itemLabel={field.itemLabel} control={control} />
      ) : null}

      {field.type === "pair[]" ? (
        <PairArrayField
          name={field.name}
          keys={field.keys}
          keyLabels={field.keyLabels}
          control={control}
        />
      ) : null}

      {field.type === "image" ? <ImageField name={field.name} control={control} /> : null}

      {field.type === "image[]" ? (
        <ImageArrayField name={field.name} control={control} />
      ) : null}

      {errorMessage ? <p className="text-xs text-destructive">{errorMessage}</p> : null}
    </div>
  );
}
