"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { FieldValues } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { api, ApiError, NetworkError } from "@/lib/api";
import { useAlert } from "@/store/use-alert-store";
import type { EntityConfig } from "@/components/admin/entity-configs";
import { EntityFormDialog } from "@/components/admin/EntityFormDialog";

type Item = Record<string, unknown> & { _id: string };

function describeError(err: unknown): string {
  if (err instanceof ApiError) return err.message;
  if (err instanceof NetworkError) return err.message;
  return "Something went wrong.";
}

/** Renders a plain-text cell, coping with values that aren't strings (arrays, images, etc). */
function displayValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (Array.isArray(value)) return `${value.length} item${value.length === 1 ? "" : "s"}`;
  return "";
}

type AdminEntityManagerProps = {
  config: EntityConfig;
};

/**
 * Generic list-entity CRUD manager: table, create/edit dialog, delete with
 * confirmation, and up/down reorder buttons. One instance of this component
 * (parameterized by an EntityConfig) replaces what would otherwise be 6
 * near-identical admin pages.
 */
export function AdminEntityManager({ config }: AdminEntityManagerProps) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Item | null>(null);
  const alert = useAlert();

  const columns = config.columns ?? [config.fields[0]?.name].filter(Boolean);

  async function load() {
    setLoading(true);
    try {
      const data = await api.get<Item[]>(`/content/${config.entityPath}`);
      setItems(data);
    } catch (err) {
      toast.error(describeError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.entityPath]);

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(item: Item) {
    setEditing(item);
    setDialogOpen(true);
  }

  async function handleSubmit(values: FieldValues) {
    try {
      if (editing) {
        await api.put(`/content/${config.entityPath}/${editing._id}`, values);
        toast.success(`${config.title} updated.`);
      } else {
        await api.post(`/content/${config.entityPath}`, values);
        toast.success(`${config.title} created.`);
      }
      setDialogOpen(false);
      await load();
    } catch (err) {
      await alert.error(describeError(err));
    }
  }

  async function handleDelete(item: Item) {
    const label = String(columns.map((c) => item[c]).find(Boolean) ?? "this item");
    const confirmed = await alert.delete(label);
    if (!confirmed) return;

    try {
      await api.delete(`/content/${config.entityPath}/${item._id}`);
      toast.success("Deleted.");
      await load();
    } catch (err) {
      await alert.error(describeError(err));
    }
  }

  async function handleMove(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;

    const reordered = [...items];
    [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
    setItems(reordered);

    try {
      await api.patch<Item[]>(`/content/${config.entityPath}/reorder`, {
        orderedIds: reordered.map((item) => item._id),
      });
    } catch (err) {
      toast.error(describeError(err));
      await load();
    }
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-foreground">{config.title}</h1>
        <Button onClick={openCreate}>
          <Plus className="size-4" /> Add new
        </Button>
      </div>

      {loading ? <p className="text-sm text-muted">Loading…</p> : null}

      {!loading && items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted">
          No {config.title.toLowerCase()} yet.
        </p>
      ) : null}

      {!loading && items.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-background-soft text-xs uppercase tracking-wide text-muted">
              <tr>
                {columns.map((col) => (
                  <th key={col} className="px-4 py-3 font-semibold">
                    {col}
                  </th>
                ))}
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={item._id} className="border-t border-border">
                  {columns.map((col) => (
                    <td key={col} className="px-4 py-3">
                      {displayValue(item[col])}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleMove(index, -1)}
                        disabled={index === 0}
                        aria-label="Move up"
                      >
                        <ArrowUp className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleMove(index, 1)}
                        disabled={index === items.length - 1}
                        aria-label="Move down"
                      >
                        <ArrowDown className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => openEdit(item)} aria-label="Edit">
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(item)}
                        aria-label="Delete"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <EntityFormDialog
        config={config}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        initial={editing}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
