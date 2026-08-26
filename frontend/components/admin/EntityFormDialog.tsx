"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { FieldValues } from "react-hook-form";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { EntityConfig } from "@/components/admin/entity-configs";
import { buildFormSchema, buildDefaultValues } from "@/components/admin/form-schema";
import { DynamicField } from "@/components/admin/DynamicField";

type EntityFormDialogProps = {
  config: EntityConfig;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial?: Record<string, unknown> | null;
  onSubmit: (values: FieldValues) => Promise<void>;
};

/**
 * Generic create/edit form dialog, driven entirely by an EntityConfig's
 * field list. Used for both list entities (AdminEntityManager) and
 * singletons (SingletonEditor) so there is exactly one form implementation.
 */
export function EntityFormDialog({
  config,
  open,
  onOpenChange,
  initial,
  onSubmit,
}: EntityFormDialogProps) {
  const schema = buildFormSchema(config.fields);
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FieldValues>({
    resolver: zodResolver(schema),
    defaultValues: buildDefaultValues(config.fields, initial),
  });

  useEffect(() => {
    if (open) {
      reset(buildDefaultValues(config.fields, initial));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initial]);

  const submit = handleSubmit(async (values) => {
    await onSubmit(values);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{initial ? `Edit ${config.title}` : `New ${config.title}`}</DialogTitle>
        </DialogHeader>

        <form onSubmit={submit} className="grid gap-4">
          {config.fields.map((field) => (
            <DynamicField
              key={field.name}
              field={field}
              control={control}
              register={register}
              errors={errors}
            />
          ))}

          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
