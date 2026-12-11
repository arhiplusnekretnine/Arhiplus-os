import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const rows = await prisma.$queryRaw<Array<{table_name:string}>>`SELECT table_name FROM information_schema.tables WHERE table_schema='public' ORDER BY table_name`;
    const counts = await Promise.all(rows.map(async ({table_name}) => {
      const safe = table_name.replace(/"/g, '""');
      const result = await prisma.$queryRawUnsafe<Array<{count: bigint}>>(`SELECT COUNT(*)::bigint AS count FROM "${safe}"`);
      return {table: table_name, rows: Number(result[0]?.count ?? 0)};
    }));
    return NextResponse.json({ok:true,database:"connected",tables:counts});
  } catch (error) {
    return NextResponse.json({ok:false,error:error instanceof Error?error.message:"Database check failed"},{status:500});
  }
}
