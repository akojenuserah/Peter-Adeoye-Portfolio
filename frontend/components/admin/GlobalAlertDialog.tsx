"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAlertStore } from "@/store/use-alert-store";

/**
 * Single global instance rendered once in the root layout. Replaces native
 * confirm()/alert() everywhere via the useAlert() hook + useAlertStore.
 */
export function GlobalAlertDialog() {
  const { open, title, description, confirmLabel, cancelLabel, variant, handleConfirm, handleCancel } =
    useAlertStore();

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) handleCancel();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description ? (
            <AlertDialogDescription>{description}</AlertDialogDescription>
          ) : null}
        </AlertDialogHeader>
        <AlertDialogFooter>
          {cancelLabel ? (
            <AlertDialogCancel onClick={handleCancel}>{cancelLabel}</AlertDialogCancel>
          ) : null}
          <AlertDialogAction variant={variant} onClick={handleConfirm}>
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
