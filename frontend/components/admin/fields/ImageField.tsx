"use client";

import { Controller, type Control } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { emptyImage, type ImageValue } from "@/components/admin/form-schema";
import { useImageUpload } from "@/components/admin/fields/use-image-upload";

type ImageFieldProps = {
  name: string;
  control: Control;
};

export function ImageField({ name, control }: ImageFieldProps) {
  const { upload, deleteImage, isUploading } = useImageUpload();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const value: ImageValue = field.value ?? emptyImage;

        const handleFile = async (file: File | undefined) => {
          if (!file) return;
          const uploaded = await upload(file);
          if (!uploaded) return;
          if (value.publicId) deleteImage(value.publicId);
          field.onChange({ ...uploaded, alt: value.alt || file.name });
        };

        return (
          <div className="grid gap-2">
            {value.url ? (
              <img
                src={value.url}
                alt={value.alt || "Preview"}
                className="h-40 w-full rounded-lg border border-border object-cover"
              />
            ) : null}
            <Input
              type="file"
              accept="image/*"
              disabled={isUploading}
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <Input
              value={value.alt}
              placeholder="Alt text"
              onChange={(e) => field.onChange({ ...value, alt: e.target.value })}
            />
            {value.url ? (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="w-fit"
                onClick={() => {
                  deleteImage(value.publicId);
                  field.onChange(emptyImage);
                }}
              >
                Remove image
              </Button>
            ) : null}
            {isUploading ? <p className="text-xs text-muted">Uploading…</p> : null}
          </div>
        );
      }}
    />
  );
}
