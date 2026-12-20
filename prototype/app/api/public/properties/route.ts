import { NextResponse } from "next/server";
import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
const s3 = () => {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3, AWS_REGION, ARHIPLUS_FILES_BUCKET } = process.env;
  if (!AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY || !AWS_ENDPOINT_URL_S3 || !AWS_REGION || !ARHIPLUS_FILES_BUCKET) return null;
  return { client: new S3Client({ region: AWS_REGION, endpoint: AWS_ENDPOINT_URL_S3, forcePathStyle: true, credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY } }), bucket: ARHIPLUS_FILES_BUCKET };
};

export async function GET() {
  try {
    const rows = await prisma.property.findMany({
      where: { status: "ACTIVE" },
      orderBy: { updatedAt: "desc" },
      take: 100,
      select: { id: true, reference: true, title: true, propertyType: true, transactionType: true, city: true, locality: true, areaNetM2: true, rooms: true, askingPrice: true, currency: true, publicDescription: true, media: { where: { kind: { in: ["IMAGE", "PANORAMA"] } }, orderBy: { createdAt: "asc" }, take: 12, select: { kind: true, originalKey: true, derivativeKey: true } } }
    });
    const store = s3();
    const properties = await Promise.all(rows.map(async p => ({
      id: p.id, reference: p.reference, title: p.title, propertyType: p.propertyType, transactionType: p.transactionType,
      city: p.city, locality: p.locality, areaNetM2: p.areaNetM2 ? Number(p.areaNetM2) : null,
      rooms: p.rooms ? Number(p.rooms) : null, askingPrice: p.askingPrice ? Number(p.askingPrice) : null,
      currency: p.currency, publicDescription: p.publicDescription,
      images: store ? await Promise.all(p.media.filter(m=>m.kind==="IMAGE").map(async m => getSignedUrl(store.client, new GetObjectCommand({ Bucket: store.bucket, Key: m.derivativeKey || m.originalKey, ResponseContentDisposition: "inline" }), { expiresIn: 3600 }))) : [], panoramas: store ? await Promise.all(p.media.filter(m=>m.kind==="PANORAMA").map(async m => getSignedUrl(store.client, new GetObjectCommand({ Bucket: store.bucket, Key: m.originalKey, ResponseContentDisposition: "inline" }), { expiresIn: 3600 }))) : []
    })));
    return NextResponse.json({ properties }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Nije moguće učitati javne oglase." }, { status: 500 });
  }
}
