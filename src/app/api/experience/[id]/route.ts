import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { role, company, location, startDate, endDate, isCurrent, description, achievements, order } = body;

    const updated = await prisma.experience.update({
      where: { id: params.id },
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
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update experience" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await prisma.experience.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete experience" }, { status: 500 });
  }
}
