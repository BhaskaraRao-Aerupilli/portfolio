import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    let settings = await prisma.siteSettings.findUnique({
      where: { id: "default-settings" },
    });

    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: {
          id: "default-settings",
          siteTitle: "Portfolio — Cinematic Creative Developer & Cloud Architect",
          siteDescription: "Apple-grade portfolio featuring high performance systems, distributed cloud architecture, and immersive UI/UX experiences.",
          authorName: "Alex Morgan",
          authorTitle: "Staff Software Engineer & Creative Technologist",
          email: "alex.morgan.dev@example.com",
          phone: "+1 (555) 234-5678",
          location: "San Francisco, CA (Open to Worldwide Remote)",
          githubUrl: "https://github.com",
          linkedinUrl: "https://linkedin.com",
          twitterUrl: "https://twitter.com",
          resumeUrl: "/resume.pdf",
          ogImageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
          enableCustomCursor: true,
        },
      });
    }

    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { siteTitle, siteDescription, authorName, authorTitle, email, phone, location, githubUrl, linkedinUrl, twitterUrl, resumeUrl, ogImageUrl, enableCustomCursor } = body;

    const updated = await prisma.siteSettings.upsert({
      where: { id: "default-settings" },
      update: {
        siteTitle,
        siteDescription,
        authorName,
        authorTitle,
        email,
        phone,
        location,
        githubUrl,
        linkedinUrl,
        twitterUrl,
        resumeUrl,
        ogImageUrl,
        enableCustomCursor: Boolean(enableCustomCursor),
      },
      create: {
        id: "default-settings",
        siteTitle,
        siteDescription,
        authorName,
        authorTitle,
        email,
        phone,
        location,
        githubUrl,
        linkedinUrl,
        twitterUrl,
        resumeUrl,
        ogImageUrl,
        enableCustomCursor: Boolean(enableCustomCursor),
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
