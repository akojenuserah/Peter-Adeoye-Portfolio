import { useState } from "react";

import { api, ApiError } from "@/lib/api";
import { useAlert } from "@/store/use-alert-store";

export type UploadedImage = { url: string; publicId: string };

/** Shared upload/delete logic for the image and image[] field editors. */
export function useImageUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const alert = useAlert();

  async function upload(file: File): Promise<UploadedImage | null> {
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      return await api.upload<UploadedImage>("/media/upload", formData);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Could not upload image.";
      await alert.error(message);
      return null;
    } finally {
      setIsUploading(false);
    }
  }

  /** Best-effort cleanup — never blocks the UI on failure. */
  function deleteImage(publicId: string) {
    if (!publicId) return;
    api.delete("/media", { publicId }).catch(() => {
      // Ignore: stale media left behind is not worth blocking the admin over.
    });
  }

  return { upload, deleteImage, isUploading };
}
