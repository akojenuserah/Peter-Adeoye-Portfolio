import { z } from "zod";

import type { FieldConfig } from "@/components/admin/entity-configs";

export const imageValueSchema = z.object({
  url: z.string(),
  publicId: z.string(),
  alt: z.string(),
});

export type ImageValue = z.infer<typeof imageValueSchema>;

export const emptyImage: ImageValue = { url: "", publicId: "", alt: "" };

/** Builds a zod object schema from a field-config array (see entity-configs.ts). */
export function buildFormSchema(fields: FieldConfig[]) {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const field of fields) {
    switch (field.type) {
      case "text":
      case "textarea":
        shape[field.name] = field.required
          ? z.string().min(1, `${field.label} is required`)
          : z.string();
        break;
      case "string[]":
        shape[field.name] = z.array(z.string());
        break;
      case "image":
        shape[field.name] = imageValueSchema;
        break;
      case "image[]":
        shape[field.name] = z.array(imageValueSchema);
        break;
      case "pair[]": {
        const [keyA, keyB] = field.keys;
        shape[field.name] = z.array(
          z.object({ [keyA]: z.string(), [keyB]: z.string() })
        );
        break;
      }
    }
  }

  return z.object(shape);
}

export type FormValues = Record<string, unknown>;

/** Builds RHF default values for a field-config array, seeded from an existing record if provided. */
export function buildDefaultValues(
  fields: FieldConfig[],
  existing?: Record<string, unknown> | null
): FormValues {
  const defaults: FormValues = {};

  for (const field of fields) {
    const existingValue = existing?.[field.name];
    switch (field.type) {
      case "text":
      case "textarea":
        defaults[field.name] = typeof existingValue === "string" ? existingValue : "";
        break;
      case "string[]":
        defaults[field.name] = Array.isArray(existingValue) ? existingValue : [];
        break;
      case "image":
        defaults[field.name] = existingValue ?? emptyImage;
        break;
      case "image[]":
        defaults[field.name] = Array.isArray(existingValue) ? existingValue : [];
        break;
      case "pair[]":
        defaults[field.name] = Array.isArray(existingValue) ? existingValue : [];
        break;
    }
  }

  return defaults;
}
