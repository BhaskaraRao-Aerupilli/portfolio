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

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
export const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];
export const ALLOWED_DOC_TYPES = ["application/pdf"];

function hasValidMagicBytes(buffer: Buffer, mediaType: "image" | "video" | "document"): boolean {
  if (buffer.length < 12) return false;

  if (mediaType === "image") {
    const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    const isPng = buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
    const isGif = buffer.toString("ascii", 0, 4) === "GIF8";
    const isWebp =
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP";
    return isJpeg || isPng || isGif || isWebp;
  }

  if (mediaType === "document") {
    return buffer.toString("ascii", 0, 4) === "%PDF";
  }

  // Video: MP4/MOV ("ftyp" at offset 4) or WebM (0x1A 0x45 0xDF 0xA3)
  const isMp4 = buffer.toString("ascii", 4, 8) === "ftyp";
  const isWebm =
    buffer[0] === 0x1a && buffer[1] === 0x45 && buffer[2] === 0xdf && buffer[3] === 0xa3;
  return isMp4 || isWebm;
}

export async function processAndSaveFile(file: File): Promise<UploadResult> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const mimeType = file.type || "application/octet-stream";
  const size = file.size;
  const safeOriginalName = path.basename(file.name).replace(/[^a-zA-Z0-9._-]/g, "_");

  let mediaType: "image" | "video" | "document" = "image";
  if (ALLOWED_VIDEO_TYPES.includes(mimeType)) {
    mediaType = "video";
    if (size > MAX_VIDEO_SIZE) {
      throw new Error(`Video file exceeds the 50MB limit.`);
    }
  } else if (ALLOWED_DOC_TYPES.includes(mimeType)) {
    mediaType = "document";
    if (size > MAX_DOC_SIZE) {
      throw new Error(`Document exceeds the 10MB limit.`);
    }
  } else if (ALLOWED_IMAGE_TYPES.includes(mimeType)) {
    mediaType = "image";
    if (size > MAX_IMAGE_SIZE) {
      throw new Error(`Image file exceeds the 5MB limit.`);
    }
  } else {
    throw new Error(`Unsupported file format: ${mimeType}. Allowed: JPG, PNG, WebP, GIF, MP4, WebM, PDF.`);
  }

  if (!hasValidMagicBytes(buffer, mediaType)) {
    throw new Error("File signature does not match declared file type.");
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (cloudName && apiKey && apiSecret) {
    try {
      const formData = new FormData();
      formData.append("file", new Blob([buffer], { type: mimeType }));
      formData.append("upload_preset", "portfolio_preset");

      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${mediaType}/upload`, {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const json = await res.json();
        return {
          url: json.secure_url,
          originalName: safeOriginalName,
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

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });

  const ext = path.extname(safeOriginalName).toLowerCase() || (mediaType === "video" ? ".mp4" : ".png");
  const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}${ext}`;
  const filePath = path.join(uploadsDir, uniqueName);

  await fs.writeFile(filePath, buffer);

  return {
    url: `/uploads/${uniqueName}`,
    originalName: safeOriginalName,
    mimeType,
    size,
    mediaType,
  };
}
