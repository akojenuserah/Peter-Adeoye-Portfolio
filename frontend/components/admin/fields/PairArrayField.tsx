"use client";

import { Plus, Trash2 } from "lucide-react";
import { Controller, type Control } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type PairArrayFieldProps = {
  name: string;
  keys: [string, string];
  keyLabels: [string, string];
  control: Control;
};

export function PairArrayField({ name, keys, keyLabels, control }: PairArrayFieldProps) {
  const [keyA, keyB] = keys;
  const [labelA, labelB] = keyLabels;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const values: Record<string, string>[] = Array.isArray(field.value)
          ? field.value
          : [];

        const update = (index: number, key: string, next: string) => {
          const copy = values.map((item, i) =>
            i === index ? { ...item, [key]: next } : item
          );
          field.onChange(copy);
        };

        const remove = (index: number) => {
          field.onChange(values.filter((_, i) => i !== index));
        };

        return (
          <div className="grid gap-3">
            {values.map((item, index) => (
              <div key={index} className="grid gap-2 rounded-lg border border-border p-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                    #{index + 1}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => remove(index)}
                    aria-label={`Remove item ${index + 1}`}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
                <Input
                  value={item[keyA] ?? ""}
                  placeholder={labelA}
                  onChange={(e) => update(index, keyA, e.target.value)}
                />
                <Input
                  value={item[keyB] ?? ""}
                  placeholder={labelB}
                  onChange={(e) => update(index, keyB, e.target.value)}
                />
              </div>
            ))}
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="w-fit"
              onClick={() => field.onChange([...values, { [keyA]: "", [keyB]: "" }])}
            >
              <Plus className="size-4" /> Add item
            </Button>
          </div>
        );
      }}
    />
  );
}
