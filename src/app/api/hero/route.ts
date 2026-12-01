import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    let hero = await prisma.heroSection.findUnique({
      where: { id: "default-hero" },
    });

    if (!hero) {
      hero = await prisma.heroSection.create({
        data: {
          id: "default-hero",
          badge: "Crafting Next-Generation Digital Experiences",
          headline: "Engineering Perfection at the Intersection of Design & Performance.",
          subtext: "Senior Full-Stack Engineer & Creative Developer specializing in high-throughput cloud systems, immersive Apple-grade user interfaces, and scalable architectures.",
          bgVideoUrl: "/videos/hero-ambient.mp4",
          posterUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=80",
          primaryCtaText: "Explore Projects",
          primaryCtaLink: "#projects",
          secondaryCtaText: "Get In Touch",
          secondaryCtaLink: "#contact",
          scrubVideoUrl: "",
        },
      });
    }

    return NextResponse.json(hero);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch hero content" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { badge, headline, subtext, bgVideoUrl, posterUrl, primaryCtaText, primaryCtaLink, secondaryCtaText, secondaryCtaLink, scrubVideoUrl } = body;

    const hero = await prisma.heroSection.upsert({
      where: { id: "default-hero" },
      update: {
        badge,
        headline,
        subtext,
        bgVideoUrl: bgVideoUrl || null,
        posterUrl: posterUrl || null,
        primaryCtaText,
        primaryCtaLink,
        secondaryCtaText,
        secondaryCtaLink,
        scrubVideoUrl: scrubVideoUrl || null,
      },
      create: {
        id: "default-hero",
        badge,
        headline,
        subtext,
        bgVideoUrl: bgVideoUrl || null,
        posterUrl: posterUrl || null,
        primaryCtaText,
        primaryCtaLink,
        secondaryCtaText,
        secondaryCtaLink,
        scrubVideoUrl: scrubVideoUrl || null,
      },
    });

    return NextResponse.json(hero);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update hero section" }, { status: 500 });
  }
}
