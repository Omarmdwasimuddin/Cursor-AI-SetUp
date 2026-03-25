import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

export async function POST(req: Request) {
  const secret = process.env.JWT_SECRET;
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    return Response.json(
      { error: "Server configuration error" },
      { status: 500 },
    );
  }
  if (!secret) {
    return Response.json(
      { error: "Server configuration error" },
      { status: 500 },
    );
  }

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
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, passwordHash: true },
    });

    if (!user) {
      return Response.json(
        { error: "Invalid credentials" },
        { status: 401 },
      );
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.passwordHash,
    );

    if (!passwordMatches) {
      return Response.json(
        { error: "Invalid credentials" },
        { status: 401 },
      );
    }

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      secret,
      { expiresIn: "7d" },
    );

    return Response.json(
      {
        data: {
          token,
          user: { id: user.id, email: user.email },
        },
      },
      { status: 200 },
    );
  } catch (err) {
    console.error("[POST /api/login] failed:", err);
    const message = err instanceof Error ? err.message : JSON.stringify(err);

    if (
      message.includes("P1001") ||
      message.includes("Can't reach database server") ||
      message.includes("kind: Closed") ||
      message.includes("ECONNRESET") ||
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

    return Response.json(
      { error: "Login failed" },
      { status: 500 },
    );
  }
}

