"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { FieldValues } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { api, ApiError, NetworkError } from "@/lib/api";
import { useAlert } from "@/store/use-alert-store";
import type { EntityConfig } from "@/components/admin/entity-configs";
import { buildFormSchema, buildDefaultValues } from "@/components/admin/form-schema";
import { DynamicField } from "@/components/admin/DynamicField";

function describeError(err: unknown): string {
  if (err instanceof ApiError) return err.message;
  if (err instanceof NetworkError) return err.message;
  return "Something went wrong.";
}

type SingletonEditorProps = {
  config: EntityConfig;
};

/**
 * Generic singleton editor: fetches the single document on mount (GET
 * /content/{path}), then PUTs the whole form back on submit. Shared by both
 * hero-about and contact-info admin pages.
 */
export function SingletonEditor({ config }: SingletonEditorProps) {
  const [loading, setLoading] = useState(true);
  const alert = useAlert();
  const schema = buildFormSchema(config.fields);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FieldValues>({
    resolver: zodResolver(schema),
    defaultValues: buildDefaultValues(config.fields),
  });

  useEffect(() => {
    (async () => {
      try {
        const data = await api.get<Record<string, unknown>>(`/content/${config.entityPath}`);
        reset(buildDefaultValues(config.fields, data));
      } catch (err) {
        toast.error(describeError(err));
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.entityPath]);

  const submit = handleSubmit(async (values) => {
    try {
      await api.put(`/content/${config.entityPath}`, values);
      toast.success(`${config.title} saved.`);
    } catch (err) {
      await alert.error(describeError(err));
    }
  });

  if (loading) {
    return <p className="text-sm text-muted">Loading…</p>;
  }

  return (
    <div className="grid gap-4">
      <h1 className="text-xl font-bold text-foreground">{config.title}</h1>

      <form onSubmit={submit} className="grid max-w-2xl gap-4">
        {config.fields.map((field) => (
          <DynamicField
            key={field.name}
            field={field}
            control={control}
            register={register}
            errors={errors}
          />
        ))}

        <Button type="submit" disabled={isSubmitting} className="w-fit">
          {isSubmitting ? "Saving…" : "Save changes"}
        </Button>
      </form>
    </div>
  );
}
