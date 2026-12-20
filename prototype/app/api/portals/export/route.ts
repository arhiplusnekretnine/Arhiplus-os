import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

export const runtime = "nodejs";

function cell(value: unknown) {
  const s = value == null ? "" : String(value);
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function xml(value: unknown) {
  return String(value ?? "").replace(/[<>&'"]/g, c => ({ "<":"&lt;", ">":"&gt;", "&":"&amp;", "'":"&apos;", '"':"&quot;" }[c]!));
}

export async function GET(req: Request) {
  try {
    await requirePermission("marketing");
    const format = new URL(req.url).searchParams.get("format") === "xml" ? "xml" : "csv";
    const rows = await prisma.property.findMany({
      where: { status: "ACTIVE" },
      orderBy: { updatedAt: "desc" },
      select: {
        reference: true, title: true, propertyType: true, transactionType: true,
        city: true, locality: true, address: true, areaNetM2: true, landAreaM2: true,
        rooms: true, floor: true, condition: true, heating: true, askingPrice: true,
        currency: true, publicDescription: true, updatedAt: true
      }
    });
    if (format === "xml") {
      const body = `<?xml version="1.0" encoding="UTF-8"?>\n<properties generated="${new Date().toISOString()}">\n${rows.map(p => `  <property><reference>${xml(p.reference)}</reference><title>${xml(p.title)}</title><type>${xml(p.propertyType)}</type><transaction>${xml(p.transactionType)}</transaction><city>${xml(p.city)}</city><locality>${xml(p.locality)}</locality><address>${xml(p.address)}</address><area_m2>${xml(p.areaNetM2)}</area_m2><land_area_m2>${xml(p.landAreaM2)}</land_area_m2><rooms>${xml(p.rooms)}</rooms><floor>${xml(p.floor)}</floor><condition>${xml(p.condition)}</condition><heating>${xml(p.heating)}</heating><price>${xml(p.askingPrice)}</price><currency>${xml(p.currency)}</currency><description>${xml(p.publicDescription)}</description><updated_at>${p.updatedAt.toISOString()}</updated_at></property>`).join("\n")}\n</properties>`;
      return new NextResponse(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Content-Disposition": 'attachment; filename="arhiplus-oglasi.xml"', "Cache-Control": "no-store" } });
    }
    const headers = ["reference","title","property_type","transaction_type","city","locality","address","area_m2","land_area_m2","rooms","floor","condition","heating","price","currency","public_description","updated_at"];
    const lines = [headers.join(","), ...rows.map(p => [
      p.reference,p.title,p.propertyType,p.transactionType,p.city,p.locality,p.address,p.areaNetM2,p.landAreaM2,p.rooms,p.floor,p.condition,p.heating,p.askingPrice,p.currency,p.publicDescription,p.updatedAt.toISOString()
    ].map(cell).join(","))];
    return new NextResponse("\uFEFF" + lines.join("\r\n"), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="arhiplus-oglasi.csv"', "Cache-Control": "no-store" } });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Izvoz nije uspio." }, { status: 401 });
  }
}
