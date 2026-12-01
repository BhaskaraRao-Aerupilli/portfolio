import fs from "fs/promises";
import path from "path";

export interface UploadResult {
  url: string;
  originalName: string;
  mimeType: string;
  size: number;
  mediaType: "image" | "video" | "document";
  publicId?: string;
}

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
export const MAX_VIDEO_SIZE = 50 * 1024 * 1024; // 50MB
export const MAX_DOC_SIZE = 10 * 1024 * 1024; // 10MB

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];
export const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime", "video/ogg"];
export const ALLOWED_DOC_TYPES = ["application/pdf"];

export async function processAndSaveFile(file: File): Promise<UploadResult> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const mimeType = file.type || "application/octet-stream";
  const size = file.size;
  const originalName = file.name;

  let mediaType: "image" | "video" | "document" = "image";
  if (ALLOWED_VIDEO_TYPES.includes(mimeType) || file.name.endsWith(".mp4") || file.name.endsWith(".webm")) {
    mediaType = "video";
    if (size > MAX_VIDEO_SIZE) {
      throw new Error(`Video file exceeds the 50MB limit. Current size: ${(size / (1024 * 1024)).toFixed(1)}MB`);
    }
  } else if (ALLOWED_DOC_TYPES.includes(mimeType) || file.name.endsWith(".pdf")) {
    mediaType = "document";
    if (size > MAX_DOC_SIZE) {
      throw new Error(`Document exceeds the 10MB limit.`);
    }
  } else if (ALLOWED_IMAGE_TYPES.includes(mimeType) || /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(file.name)) {
    mediaType = "image";
    if (size > MAX_IMAGE_SIZE) {
      throw new Error(`Image file exceeds the 5MB limit. Current size: ${(size / (1024 * 1024)).toFixed(1)}MB`);
    }
  } else {
    throw new Error(`Unsupported file format: ${mimeType}. Allowed: JPG, PNG, WebP, MP4, WebM, PDF`);
  }

  // Cloudinary Check
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (cloudName && apiKey && apiSecret) {
    try {
      const formData = new FormData();
      formData.append("file", new Blob([buffer], { type: mimeType }));
      formData.append("upload_preset", "portfolio_preset");

      // Direct Cloudinary upload
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${mediaType}/upload`, {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const json = await res.json();
        return {
          url: json.secure_url,
          originalName,
          mimeType,
          size,
          mediaType,
          publicId: json.public_id,
        };
      }
    } catch (err) {
      console.warn("Cloudinary upload failed, falling back to local storage:", err);
    }
  }

  // Local storage save in public/uploads/
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });

  const ext = path.extname(originalName) || (mediaType === "video" ? ".mp4" : ".png");
  const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}${ext}`;
  const filePath = path.join(uploadsDir, uniqueName);

  await fs.writeFile(filePath, buffer);

  return {
    url: `/uploads/${uniqueName}`,
    originalName,
    mimeType,
    size,
    mediaType,
  };
}
