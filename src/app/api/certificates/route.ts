import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET /api/certificates
export async function GET() {
  try {
    const certificates = await prisma.certificate.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json(certificates);
  } catch (error) {
    console.error("Failed to fetch certificates:", error);
    return NextResponse.json({ error: "Failed to fetch certificates" }, { status: 500 });
  }
}

// POST /api/certificates
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      title,
      issuer,
      issueDate,
      expiryDate,
      credentialId,
      credentialUrl,
      mediaUrl,
      mediaType,
      category,
      tags,
      order,
    } = body;

    if (!title || !issuer || !issueDate || !mediaUrl) {
      return NextResponse.json({ error: "Title, issuer, issue date, and media file/URL are required." }, { status: 400 });
    }

    const certificate = await prisma.certificate.create({
      data: {
        title,
        issuer,
        issueDate,
        expiryDate: expiryDate || null,
        credentialId: credentialId || null,
        credentialUrl: credentialUrl || null,
        mediaUrl,
        mediaType: mediaType || "image",
        category: category || "Cloud & Infrastructure",
        tags: typeof tags === "string" ? tags : JSON.stringify(tags || []),
        order: Number(order) || 0,
      },
    });

    return NextResponse.json(certificate, { status: 201 });
  } catch (error) {
    console.error("Failed to create certificate:", error);
    return NextResponse.json({ error: "Failed to create certificate" }, { status: 500 });
  }
}
