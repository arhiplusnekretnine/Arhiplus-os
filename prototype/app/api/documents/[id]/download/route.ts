import { NextResponse } from "next/server";
import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

export const runtime = "nodejs";
const client = () => {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3, AWS_REGION } = process.env;
  if (!AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY || !AWS_ENDPOINT_URL_S3 || !AWS_REGION) throw new Error("Privatna pohrana dokumenata nije podešena.");
  return new S3Client({ region: AWS_REGION, endpoint: AWS_ENDPOINT_URL_S3, forcePathStyle: true, credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY } });
};
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requirePermission("dokumenti");
    const { id } = await params;
    const row = await prisma.documentRecord.findUnique({ where: { id } });
    if (!row) return NextResponse.json({ error: "Dokument nije pronađen." }, { status: 404 });
    const bucket = process.env.ARHIPLUS_FILES_BUCKET;
    if (!bucket) throw new Error("Nedostaje konfiguracija privatnog spremišta.");
    const url = await getSignedUrl(client(), new GetObjectCommand({
      Bucket: bucket, Key: row.storageKey,
      ResponseContentDisposition: `attachment; filename*=UTF-8''${encodeURIComponent(row.title)}`,
      ResponseContentType: row.mimeType || "application/octet-stream"
    }), { expiresIn: 300 });
    return NextResponse.redirect(url, { status: 302, headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Greška pri preuzimanju." }, { status: 400 });
  }
}
