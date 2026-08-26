"use client";

import { Plus, Trash2 } from "lucide-react";
import { Controller, type Control } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type StringArrayFieldProps = {
  name: string;
  itemLabel?: string;
  control: Control;
};

export function StringArrayField({ name, itemLabel = "Item", control }: StringArrayFieldProps) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const values: string[] = Array.isArray(field.value) ? field.value : [];

        const update = (index: number, next: string) => {
          const copy = [...values];
          copy[index] = next;
          field.onChange(copy);
        };

        const remove = (index: number) => {
          field.onChange(values.filter((_, i) => i !== index));
        };

        return (
          <div className="grid gap-2">
            {values.map((value, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={value}
                  onChange={(e) => update(index, e.target.value)}
                  placeholder={`${itemLabel} ${index + 1}`}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(index)}
                  aria-label={`Remove ${itemLabel.toLowerCase()} ${index + 1}`}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="w-fit"
              onClick={() => field.onChange([...values, ""])}
            >
              <Plus className="size-4" /> Add {itemLabel.toLowerCase()}
            </Button>
          </div>
        );
      }}
    />
  );
}
