import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { DEFAULT_SETTINGS } from "@/lib/data";
import { requireAdminApi } from "@/lib/auth-guard";
import { serializeStringArray, settingsSchema } from "@/lib/validations";

export async function GET() {
  try {
    let settings = await prisma.siteSettings.findUnique({
      where: { id: "default-settings" },
    });

    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: {
          id: "default-settings",
          siteTitle: DEFAULT_SETTINGS.siteTitle,
          siteDescription: DEFAULT_SETTINGS.siteDescription,
          authorName: DEFAULT_SETTINGS.authorName,
          authorTitle: DEFAULT_SETTINGS.authorTitle,
          email: DEFAULT_SETTINGS.email,
          phone: DEFAULT_SETTINGS.phone,
          location: DEFAULT_SETTINGS.location,
          githubUrl: DEFAULT_SETTINGS.githubUrl,
          linkedinUrl: DEFAULT_SETTINGS.linkedinUrl,
          twitterUrl: DEFAULT_SETTINGS.twitterUrl,
          resumeUrl: DEFAULT_SETTINGS.resumeUrl,
          ogImageUrl: DEFAULT_SETTINGS.ogImageUrl,
          aboutHeadline: DEFAULT_SETTINGS.aboutHeadline,
          aboutBio: DEFAULT_SETTINGS.aboutBio,
          aboutHighlights: DEFAULT_SETTINGS.aboutHighlights || "[]",
          seoKeywords: DEFAULT_SETTINGS.seoKeywords,
          canonicalUrl: DEFAULT_SETTINGS.canonicalUrl,
          robotsIndex: true,
          enableCustomCursor: false,
        },
      });
    }

    return NextResponse.json(settings);
  } catch {
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const { error } = await requireAdminApi();
    if (error) return error;

    const json = await req.json();
    const parsed = settingsSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid settings payload" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const payload = {
      siteTitle: d.siteTitle,
      siteDescription: d.siteDescription,
      authorName: d.authorName,
      authorTitle: d.authorTitle,
      email: d.email,
      phone: d.phone || null,
      location: d.location,
      githubUrl: d.githubUrl || null,
      linkedinUrl: d.linkedinUrl || null,
      twitterUrl: d.twitterUrl || null,
      resumeUrl: d.resumeUrl || null,
      ogImageUrl: d.ogImageUrl || null,
      aboutHeadline: d.aboutHeadline || null,
      aboutBio: d.aboutBio || null,
      aboutHighlights: serializeStringArray(d.aboutHighlights),
      seoKeywords: d.seoKeywords || null,
      canonicalUrl: d.canonicalUrl || null,
      robotsIndex: d.robotsIndex,
      enableCustomCursor: d.enableCustomCursor,
    };

    const updated = await prisma.siteSettings.upsert({
      where: { id: "default-settings" },
      update: payload,
      create: { id: "default-settings", ...payload },
    });

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
