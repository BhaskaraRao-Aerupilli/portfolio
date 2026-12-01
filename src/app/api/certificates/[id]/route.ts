import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET /api/certificates/[id]
export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const cert = await prisma.certificate.findUnique({
      where: { id: params.id },
    });

    if (!cert) {
      return NextResponse.json({ error: "Certificate not found" }, { status: 404 });
    }
    return NextResponse.json(cert);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch certificate" }, { status: 500 });
  }
}

// PUT /api/certificates/[id]
export async function PUT(req: Request, { params }: { params: { id: string } }) {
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

    const updated = await prisma.certificate.update({
      where: { id: params.id },
      data: {
        title,
        issuer,
        issueDate,
        expiryDate: expiryDate || null,
        credentialId: credentialId || null,
        credentialUrl: credentialUrl || null,
        mediaUrl,
        mediaType: mediaType || "image",
        category,
        tags: typeof tags === "string" ? tags : JSON.stringify(tags || []),
        order: Number(order) || 0,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Failed to update certificate:", error);
    return NextResponse.json({ error: "Failed to update certificate" }, { status: 500 });
  }
}

// DELETE /api/certificates/[id]
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await prisma.certificate.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true, message: "Certificate deleted successfully" });
  } catch (error) {
    console.error("Failed to delete certificate:", error);
    return NextResponse.json({ error: "Failed to delete certificate" }, { status: 500 });
  }
}
