import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { processAndSaveFile } from "@/lib/upload";

// GET /api/media - list all media files
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const media = await prisma.mediaFile.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(media);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch media library" }, { status: 500 });
  }
}

// POST /api/media - upload image or video file
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const uploadResult = await processAndSaveFile(file);

    const savedMedia = await prisma.mediaFile.create({
      data: {
        name: file.name.replace(/\.[^/.]+$/, ""),
        originalName: uploadResult.originalName,
        url: uploadResult.url,
        publicId: uploadResult.publicId || null,
        mimeType: uploadResult.mimeType,
        size: uploadResult.size,
        mediaType: uploadResult.mediaType,
      },
    });

    return NextResponse.json(savedMedia, { status: 201 });
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: error?.message || "Failed to upload file" }, { status: 400 });
  }
}
