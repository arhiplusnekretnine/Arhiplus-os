import { NextResponse } from "next/server";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 60;
const MAX_SIZE = 20 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg","image/png","image/webp","image/avif","video/mp4","video/quicktime"]);
const client = () => {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3, AWS_REGION } = process.env;
  if (!AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY || !AWS_ENDPOINT_URL_S3 || !AWS_REGION) throw new Error("Privatna pohrana medija nije podešena za ovo okruženje.");
  return new S3Client({ region: AWS_REGION, endpoint: AWS_ENDPOINT_URL_S3, forcePathStyle: true, credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY } });
};
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requirePermission("nekretnine");
    const { id } = await params;
    const property = await prisma.property.findUnique({ where: { id }, select: { id: true, reference: true } });
    if (!property) return NextResponse.json({ error: "Nekretnina nije pronađena." }, { status: 404 });
    const bucket = process.env.ARHIPLUS_FILES_BUCKET;
    if (!bucket) throw new Error("Nedostaje konfiguracija privatnog spremišta.");
    const form = await req.formData();
    const files = form.getAll("files").filter((x): x is File => x instanceof File);
    if (!files.length) return NextResponse.json({ error: "Odaberi najmanje jednu fotografiju ili video." }, { status: 400 });
    if (files.length > 30) return NextResponse.json({ error: "Odjednom možeš dodati najviše 30 datoteka." }, { status: 400 });
    const uploaded = [];
    for (const file of files) {
      if (!ALLOWED.has(file.type)) throw new Error("Nedozvoljen format: " + file.name);
      if (file.size <= 0 || file.size > MAX_SIZE) throw new Error("Datoteka mora biti manja od 20 MB: " + file.name);
      const safe = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]/g,"-").slice(-100);
      const key = `properties/${property.reference}/${crypto.randomUUID()}-${safe}`;
      await client().send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: Buffer.from(await file.arrayBuffer()), ContentType: file.type, ContentLength: file.size }));
      try {
        const row = await prisma.mediaAsset.create({ data: { propertyId:id, kind:file.type.startsWith("image/")?"IMAGE":"VIDEO", originalKey:key, derivativeKey:null, isOriginal:true, rightsStatus:"UNKNOWN" } });
        uploaded.push({ ...row, name:file.name, size:file.size, mimeType:file.type });
      } catch (e) {
        const { DeleteObjectCommand } = await import("@aws-sdk/client-s3");
        await client().send(new DeleteObjectCommand({ Bucket:bucket, Key:key })).catch(()=>undefined);
        throw e;
      }
    }
    await prisma.activity.create({ data:{ kind:"PROPERTY_MEDIA_UPLOADED", subject:`Dodano ${uploaded.length} datoteka u dosje ${property.reference}`, propertyId:id, actorId:user.id }});
    return NextResponse.json({uploaded},{status:201});
  } catch (e) {
    return NextResponse.json({error:e instanceof Error?e.message:"Greška pri dodavanju datoteka."},{status:400});
  }
}
