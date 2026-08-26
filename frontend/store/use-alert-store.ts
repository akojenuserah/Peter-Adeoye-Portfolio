import { create } from "zustand";

export type AlertVariant = "default" | "destructive";

export type AlertOptions = {
  title: string;
  description?: string;
  confirmLabel?: string;
  /** Pass null to render a single-button alert instead of a confirm dialog. */
  cancelLabel?: string | null;
  variant?: AlertVariant;
};

type AlertStoreState = {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel: string;
  cancelLabel?: string;
  variant: AlertVariant;
  resolve: ((confirmed: boolean) => void) | null;
  show: (options: AlertOptions) => Promise<boolean>;
  handleConfirm: () => void;
  handleCancel: () => void;
};

export const useAlertStore = create<AlertStoreState>((set, get) => ({
  open: false,
  title: "",
  description: undefined,
  confirmLabel: "Confirm",
  cancelLabel: "Cancel",
  variant: "default",
  resolve: null,
  show: (options) =>
    new Promise<boolean>((resolve) => {
      set({
        open: true,
        title: options.title,
        description: options.description,
        confirmLabel: options.confirmLabel ?? "Confirm",
        cancelLabel:
          options.cancelLabel === null
            ? undefined
            : options.cancelLabel ?? "Cancel",
        variant: options.variant ?? "default",
        resolve,
      });
    }),
  handleConfirm: () => {
    get().resolve?.(true);
    set({ open: false, resolve: null });
  },
  handleCancel: () => {
    get().resolve?.(false);
    set({ open: false, resolve: null });
  },
}));

/**
 * Replaces native confirm()/alert() across the app. `.delete()` resolves to
 * true/false so callers can gate the actual DELETE request on the user's
 * choice; the informational helpers resolve once the user dismisses them.
 */
export function useAlert() {
  const show = useAlertStore((s) => s.show);

  return {
    delete: (itemLabel = "this item") =>
      show({
        title: "Delete confirmation",
        description: `Are you sure you want to delete ${itemLabel}? This action cannot be undone.`,
        confirmLabel: "Delete",
        cancelLabel: "Cancel",
        variant: "destructive",
      }),
    success: (message: string) =>
      show({
        title: "Success",
        description: message,
        confirmLabel: "OK",
        cancelLabel: null,
      }),
    error: (message: string) =>
      show({
        title: "Error",
        description: message,
        confirmLabel: "OK",
        cancelLabel: null,
        variant: "destructive",
      }),
    info: (message: string) =>
      show({
        title: "Notice",
        description: message,
        confirmLabel: "OK",
        cancelLabel: null,
      }),
  };
}
