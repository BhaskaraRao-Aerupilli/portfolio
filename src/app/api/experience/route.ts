import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const items = await prisma.experience.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json(items);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch experience" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { role, company, location, startDate, endDate, isCurrent, description, achievements, order } = body;

    const item = await prisma.experience.create({
      data: {
        role,
        company,
        location: location || null,
        startDate,
        endDate: isCurrent ? "Present" : endDate || null,
        isCurrent: Boolean(isCurrent),
        description,
        achievements: typeof achievements === "string" ? achievements : JSON.stringify(achievements || []),
        order: Number(order) || 0,
      },
    });
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create experience" }, { status: 500 });
  }
}
