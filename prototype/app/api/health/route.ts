import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const encoded = process.env.ARHIPLUS_DATABASE_URL_B64 || "";
  const decoded = encoded ? Buffer.from(encoded, "base64").toString("utf8") : "";
  const host = decoded.match(/@([^/]+)/)?.[1] || null;
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json(
      { status: "ok", database: "connected", configured: !!encoded, host },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    const e = error as { name?: string; code?: string; message?: string };
    return NextResponse.json(
      { status: "error", database: "unavailable", configured: !!encoded, host, errorName: e.name || "Error", errorCode: e.code || null, error: (e.message || "Connection failed").slice(0, 320) },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
