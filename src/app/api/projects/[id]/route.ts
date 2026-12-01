import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession, requireAdminApi } from "@/lib/auth-guard";
import { projectSchema, serializeStringArray } from "@/lib/validations";

// GET /api/projects/[id]
export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const adminSession = await getAdminSession();
    const project = await prisma.project.findFirst({
      where: {
        OR: [{ id: params.id }, { slug: params.id }],
        ...(adminSession ? {} : { status: "PUBLISHED" }),
      },
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json(project);
  } catch {
    return NextResponse.json({ error: "Failed to fetch project" }, { status: 500 });
  }
}

// PUT /api/projects/[id]
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const { error } = await requireAdminApi();
    if (error) return error;

    const json = await req.json();
    const parsed = projectSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid project payload" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const updated = await prisma.project.update({
      where: { id: params.id },
      data: {
        title: data.title,
        subtitle: data.subtitle || null,
        description: data.description,
        longDescription: data.longDescription || null,
        problemStatement: data.problemStatement || null,
        solution: data.solution || null,
        architecture: data.architecture || null,
        features: serializeStringArray(data.features),
        challenges: data.challenges || null,
        contribution: data.contribution || null,
        category: data.category,
        coverMediaUrl: data.coverMediaUrl,
        coverMediaType: data.coverMediaType,
        galleryMedia:
          typeof data.galleryMedia === "string"
            ? data.galleryMedia
            : JSON.stringify(data.galleryMedia || []),
        techStack: serializeStringArray(data.techStack),
        liveUrl: data.liveUrl || null,
        githubUrl: data.githubUrl || null,
        isFeatured: data.isFeatured,
        status: data.status,
        order: data.order,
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
    const { error } = await requireAdminApi();
    if (error) return error;

    await prisma.project.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    console.error("Failed to delete project:", error);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
