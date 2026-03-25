import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  if (!json || typeof json !== "object") {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const body = json as Record<string, unknown>;
  const email = body.email;
  const password = body.password;

  if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
    return Response.json(
      { error: "Email and password are required" },
      { status: 400 },
    );
  }

  try {
    const existing = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existing) {
      return Response.json(
        { error: "User already exists" },
        { status: 409 },
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: { email, passwordHash },
      select: { id: true, email: true },
    });

    return Response.json({ data: user }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/signup] failed:", err);
    const message = err instanceof Error ? err.message : String(err);
    if (
      message.includes("P1001") ||
      message.includes("Can't reach database server") ||
      message.includes("kind: Closed") ||
      message.includes("Closed") ||
      message.includes("ECONNREFUSED") ||
      message.includes("ENOTFOUND")
    ) {
      return Response.json(
        {
          error:
            "Database connection failed. Make sure PostgreSQL is running and DATABASE_URL is correct.",
        },
        { status: 500 },
      );
    }

    return Response.json({ error: "Signup failed" }, { status: 500 });
  }
}

