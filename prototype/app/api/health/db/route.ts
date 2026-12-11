import { NextResponse } from "next/server";
import { lookup } from "node:dns/promises";
import { createConnection } from "node:net";
import { connect as tlsConnect } from "node:tls";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.DATABASE_URL;
  if (!url) return NextResponse.json({ ok: false, error: "DATABASE_URL missing" }, { status: 503 });
  const host = new URL(url).hostname;
  let dns: unknown;
  try { dns = await lookup(host, { all: true }); }
  catch (error) { dns = { error: error instanceof Error ? error.message : String(error) }; }
  const tcp = await new Promise((resolve) => {
    const socket = createConnection({ host, port: 5432 });
    const finish = (value: unknown) => { socket.destroy(); resolve(value); };
    socket.setTimeout(4000);
    socket.once("connect", () => finish({ connected: true }));
    socket.once("timeout", () => finish({ connected: false, error: "timeout" }));
    socket.once("error", (error) => finish({ connected: false, error: error.message, code: (error as NodeJS.ErrnoException).code }));
  });
  const tls = await new Promise((resolve) => {
    const socket = tlsConnect({ host, port: 5432, servername: host, rejectUnauthorized: true });
    const finish = (value: unknown) => { socket.destroy(); resolve(value); };
    socket.setTimeout(5000);
    socket.once("secureConnect", () => finish({ connected: true, protocol: socket.getProtocol(), authorized: socket.authorized }));
    socket.once("timeout", () => finish({ connected: false, error: "timeout" }));
    socket.once("error", (error) => finish({ connected: false, error: error.message, code: (error as NodeJS.ErrnoException).code }));
  });
  try {
    const rows = await prisma.$queryRaw<Array<{ db: string; role: string; contact_table: string | null }>>`
      SELECT current_database() AS db, current_user AS role,
             to_regclass('public."Contact"')::text AS contact_table
    `;
    return NextResponse.json({ ok: true, database: rows[0]?.db, role: rows[0]?.role, crmSchemaReady: !!rows[0]?.contact_table, dns, tcp, tls });
  } catch (error) {
    return NextResponse.json({ ok: false, host, dns, tcp, tls, error: error instanceof Error ? error.message : "Database connection failed" }, { status: 503 });
  }
}
