import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

// GET /api/projects
export async function GET() {
  try {
    const projects = await prisma.project.findMany({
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

    if (!title || !description || !coverMediaUrl) {
      return NextResponse.json({ error: "Title, description, and cover media are required." }, { status: 400 });
    }

    let slug = slugify(title);
    const existingSlug = await prisma.project.findUnique({ where: { slug } });
    if (existingSlug) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const project = await prisma.project.create({
      data: {
        title,
        slug,
        subtitle: subtitle || null,
        description,
        longDescription: longDescription || null,
        category: category || "Web Application",
        coverMediaUrl,
        coverMediaType: coverMediaType || "image",
        galleryMedia: typeof galleryMedia === "string" ? galleryMedia : JSON.stringify(galleryMedia || []),
        techStack: typeof techStack === "string" ? techStack : JSON.stringify(techStack || []),
        liveUrl: liveUrl || null,
        githubUrl: githubUrl || null,
        isFeatured: Boolean(isFeatured),
        order: Number(order) || 0,
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("Failed to create project:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
