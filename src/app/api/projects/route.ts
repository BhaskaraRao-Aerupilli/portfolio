import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";
import { getAdminSession, requireAdminApi } from "@/lib/auth-guard";
import { projectSchema, serializeStringArray } from "@/lib/validations";

// GET /api/projects
export async function GET() {
  try {
    const adminSession = await getAdminSession();
    const projects = await prisma.project.findMany({
      where: adminSession ? undefined : { status: "PUBLISHED" },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json(projects);
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

// POST /api/projects
export async function POST(req: Request) {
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
    let slug = slugify(data.title);
    const existingSlug = await prisma.project.findUnique({ where: { slug } });
    if (existingSlug) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const project = await prisma.project.create({
      data: {
        title: data.title,
        slug,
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

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("Failed to create project:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
