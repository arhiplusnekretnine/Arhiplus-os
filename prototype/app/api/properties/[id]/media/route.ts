import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_SIZE = 20 * 1024 * 1024;
const ALLOWED = new Set([
  "image/jpeg", "image/png", "image/webp", "image/avif",
  "video/mp4", "video/quicktime", "application/pdf"
]);

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requirePermission("nekretnine");
    const { id } = await params;
    const property = await prisma.property.findUnique({ where: { id }, select: { id: true, reference: true } });
    if (!property) return NextResponse.json({ error: "Nekretnina nije pronađena." }, { status: 404 });
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return NextResponse.json({ error: "Pohrana fotografija nije povezana: nedostaje BLOB_READ_WRITE_TOKEN." }, { status: 503 });
    }
    const form = await req.formData();
    const files = form.getAll("files").filter((x): x is File => x instanceof File);
    if (!files.length) return NextResponse.json({ error: "Odaberi najmanje jednu datoteku." }, { status: 400 });
    if (files.length > 30) return NextResponse.json({ error: "Odjednom možeš dodati najviše 30 datoteka." }, { status: 400 });

    const uploaded = [];
    for (const file of files) {
      if (!ALLOWED.has(file.type)) throw new Error("Nedozvoljen format: " + file.name);
      if (file.size <= 0 || file.size > MAX_SIZE) throw new Error("Datoteka mora biti manja od 20 MB: " + file.name);
      const safeName = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]/g, "-").slice(-100);
      const blob = await put(`properties/${property.reference}/${Date.now()}-${safeName}`, file, {
        access: "public",
        addRandomSuffix: true,
        contentType: file.type,
        token: process.env.BLOB_READ_WRITE_TOKEN
      });
      const kind = file.type.startsWith("image/") ? "IMAGE" : file.type.startsWith("video/") ? "VIDEO" : "DOCUMENT";
      const row = await prisma.mediaAsset.create({
        data: { propertyId: id, kind, originalKey: blob.url, derivativeKey: blob.url, isOriginal: true, rightsStatus: "UNKNOWN" }
      });
      uploaded.push({ ...row, url: blob.url, name: file.name, size: file.size, mimeType: file.type });
    }
    await prisma.activity.create({
      data: { kind: "PROPERTY_MEDIA_UPLOADED", subject: `Dodano ${uploaded.length} datoteka u dosje ${property.reference}`, propertyId: id, actorId: user.id }
    });
    return NextResponse.json({ uploaded }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Greška pri dodavanju datoteka." }, { status: 400 });
  }
}
