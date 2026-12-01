import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth-guard";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validations";

// GET /api/contact - Admin view all messages
export async function GET() {
  try {
    const { error } = await requireAdminApi();
    if (error) return error;

    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(messages);
  } catch {
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}

// POST /api/contact - Public contact submission (rate limited + validated)
export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const { allowed, retryAfterSec } = checkRateLimit(`contact:${ip}`, 5, 60_000);
    if (!allowed) {
      return NextResponse.json(
        { error: `Too many requests. Please try again in ${retryAfterSec}s.` },
        { status: 429 }
      );
    }

    const json = await req.json();
    const parsed = contactSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid contact form input." },
        { status: 400 }
      );
    }

    const saved = await prisma.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject || null,
        message: parsed.data.message,
      },
    });

    return NextResponse.json(
      { success: true, message: "Thank you! Your message has been received.", id: saved.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to submit message." }, { status: 500 });
  }
}

// DELETE /api/contact?id=... - Admin delete message
export async function DELETE(req: Request) {
  try {
    const { error } = await requireAdminApi();
    if (error) return error;

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "Message ID is required." }, { status: 400 });

    await prisma.contactMessage.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete message" }, { status: 500 });
  }
}

// PATCH /api/contact - Mark as read
export async function PATCH(req: Request) {
  try {
    const { error } = await requireAdminApi();
    if (error) return error;

    const body = await req.json();
    const { id, isRead } = body;
    if (!id || typeof id !== "string") {
      return NextResponse.json({ error: "Message ID is required." }, { status: 400 });
    }

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { isRead: Boolean(isRead) },
    });

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Failed to update status" }, { status: 500 });
  }
}
