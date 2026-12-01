import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET /api/projects/[id]
export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const project = await prisma.project.findFirst({
      where: {
        OR: [{ id: params.id }, { slug: params.id }],
      },
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json(project);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch project" }, { status: 500 });
  }
}

// PUT /api/projects/[id]
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      title,
      subtitle,
      description,
      longDescription,
      category,
      coverMediaUrl,
      coverMediaType,
      galleryMedia,
      techStack,
      liveUrl,
      githubUrl,
      isFeatured,
      order,
    } = body;

    const updated = await prisma.project.update({
      where: { id: params.id },
      data: {
        title,
        subtitle: subtitle || null,
        description,
        longDescription: longDescription || null,
        category,
        coverMediaUrl,
        coverMediaType,
        galleryMedia: typeof galleryMedia === "string" ? galleryMedia : JSON.stringify(galleryMedia || []),
        techStack: typeof techStack === "string" ? techStack : JSON.stringify(techStack || []),
        liveUrl: liveUrl || null,
        githubUrl: githubUrl || null,
        isFeatured: Boolean(isFeatured),
        order: Number(order) || 0,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Failed to update project:", error);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

// DELETE /api/projects/[id]
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await prisma.project.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    console.error("Failed to delete project:", error);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
