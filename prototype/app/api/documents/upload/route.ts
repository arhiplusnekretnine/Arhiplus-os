import { NextResponse } from "next/server";
import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_SIZE = 25 * 1024 * 1024;
const ALLOWED = new Set([
  "application/pdf","image/jpeg","image/png","image/webp",
  "application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/plain"
]);
const client = () => {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3, AWS_REGION } = process.env;
  if (!AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY || !AWS_ENDPOINT_URL_S3 || !AWS_REGION) throw new Error("Privatna pohrana dokumenata nije podešena za ovo okruženje.");
  return new S3Client({ region: AWS_REGION, endpoint: AWS_ENDPOINT_URL_S3, forcePathStyle: true, credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY } });
};

export async function POST(req: Request) {
  try {
    const user = await requirePermission("dokumenti");
    const bucket = process.env.ARHIPLUS_FILES_BUCKET;
    if (!bucket) throw new Error("Nedostaje konfiguracija privatnog spremišta.");
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "Odaberi dokument za upload." }, { status: 400 });
    if (!ALLOWED.has(file.type)) return NextResponse.json({ error: "Format nije dozvoljen. Dozvoljeni su PDF, JPG, PNG, WEBP, DOCX, XLSX i TXT." }, { status: 415 });
    if (file.size <= 0 || file.size > MAX_SIZE) return NextResponse.json({ error: "Dokument mora biti manji od 25 MB." }, { status: 413 });
    const title = String(form.get("title") || file.name).trim();
    const category = String(form.get("category") || "Ostalo").trim();
    const contactId = String(form.get("contactId") || "") || undefined;
    const propertyId = String(form.get("propertyId") || "") || undefined;
    const mandateId = String(form.get("mandateId") || "") || undefined;
    if (!contactId && !propertyId && !mandateId) return NextResponse.json({ error: "Poveži dokument s klijentom, nekretninom ili nalogom." }, { status: 400 });
    if (contactId && !await prisma.contact.findUnique({ where: { id: contactId }, select: { id: true } })) throw new Error("Klijent nije pronađen.");
    if (propertyId && !await prisma.property.findUnique({ where: { id: propertyId }, select: { id: true } })) throw new Error("Nekretnina nije pronađena.");
    if (mandateId && !await prisma.mandate.findUnique({ where: { id: mandateId }, select: { id: true } })) throw new Error("Nalog nije pronađen.");

    const safe = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]/g, "-").slice(-100);
    const key = `documents/${new Date().getUTCFullYear()}/${crypto.randomUUID()}-${safe}`;
    await client().send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: Buffer.from(await file.arrayBuffer()), ContentType: file.type, ContentLength: file.size }));
    try {
      const row = await prisma.documentRecord.create({ data: {
        title, category, storageKey: key, mimeType: file.type, sizeBytes: BigInt(file.size),
        restricted: true, status: "RECEIVED",
        contactId: contactId || null, propertyId: propertyId || null, mandateId: mandateId || null
      }});
      await prisma.activity.create({ data: { kind: "DOCUMENT_UPLOADED", subject: "Privatno pohranjen dokument: " + title, contactId, propertyId, actorId: user.id } });
      return NextResponse.json({ ...row, sizeBytes: row.sizeBytes?.toString() ?? null }, { status: 201 });
    } catch (dbError) {
      await client().send(new DeleteObjectCommand({ Bucket: bucket, Key: key })).catch(() => undefined);
      throw dbError;
    }
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Greška pri pohrani dokumenta." }, { status: 400 });
  }
}
