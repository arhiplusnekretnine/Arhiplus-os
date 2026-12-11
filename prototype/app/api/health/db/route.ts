import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await prisma.$queryRaw<Array<{ db: string; role: string; contact_table: string | null }>>`
      SELECT current_database() AS db,
             current_user AS role,
             to_regclass('public."Contact"')::text AS contact_table
    `;
    return NextResponse.json({ ok: true, database: rows[0]?.db, role: rows[0]?.role, crmSchemaReady: !!rows[0]?.contact_table });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Database connection failed" }, { status: 503 });
  }
}
