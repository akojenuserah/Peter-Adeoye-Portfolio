"use client";

import { Plus, Trash2 } from "lucide-react";
import { Controller, type Control } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ImageValue } from "@/components/admin/form-schema";
import { useImageUpload } from "@/components/admin/fields/use-image-upload";

type ImageArrayFieldProps = {
  name: string;
  control: Control;
};

export function ImageArrayField({ name, control }: ImageArrayFieldProps) {
  const { upload, deleteImage, isUploading } = useImageUpload();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const values: ImageValue[] = Array.isArray(field.value) ? field.value : [];

        const update = (index: number, next: ImageValue) => {
          field.onChange(values.map((item, i) => (i === index ? next : item)));
        };

        const remove = (index: number) => {
          const target = values[index];
          if (target?.publicId) deleteImage(target.publicId);
          field.onChange(values.filter((_, i) => i !== index));
        };

        const addFromFile = async (file: File | undefined) => {
          if (!file) return;
          const uploaded = await upload(file);
          if (!uploaded) return;
          field.onChange([...values, { ...uploaded, alt: file.name }]);
        };

        return (
          <div className="grid gap-3">
            {values.map((image, index) => (
              <div key={image.publicId || index} className="grid gap-2 rounded-lg border border-border p-3">
                <div className="flex items-start justify-between gap-2">
                  <img
                    src={image.url}
                    alt={image.alt || "Preview"}
                    className="h-28 w-full rounded-lg object-cover"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => remove(index)}
                    aria-label={`Remove image ${index + 1}`}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
                <Input
                  value={image.alt}
                  placeholder="Alt text"
                  onChange={(e) => update(index, { ...image, alt: e.target.value })}
                />
              </div>
            ))}
            <Input
              type="file"
              accept="image/*"
              disabled={isUploading}
              onChange={(e) => addFromFile(e.target.files?.[0])}
            />
            {isUploading ? (
              <p className="flex items-center gap-1 text-xs text-muted">
                <Plus className="size-3" /> Uploading…
              </p>
            ) : null}
          </div>
        );
      }}
    />
  );
}
