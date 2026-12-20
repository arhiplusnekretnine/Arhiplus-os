import { NextResponse } from "next/server";
import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";
export const runtime = "nodejs";
export async function GET(req:Request,{params}:{params:Promise<{id:string;mediaId:string}>}) {
 try {
  await requirePermission("nekretnine");
  const {id,mediaId}=await params;
  const media=await prisma.mediaAsset.findFirst({where:{id:mediaId,propertyId:id}});
  if(!media)return NextResponse.json({error:"Datoteka nije pronađena."},{status:404});
  const {AWS_ACCESS_KEY_ID,AWS_SECRET_ACCESS_KEY,AWS_ENDPOINT_URL_S3,AWS_REGION}=process.env;
  const bucket=process.env.ARHIPLUS_FILES_BUCKET;
  if(!AWS_ACCESS_KEY_ID||!AWS_SECRET_ACCESS_KEY||!AWS_ENDPOINT_URL_S3||!AWS_REGION||!bucket)throw new Error("Privatna pohrana nije podešena.");
  const s3=new S3Client({region:AWS_REGION,endpoint:AWS_ENDPOINT_URL_S3,forcePathStyle:true,credentials:{accessKeyId:AWS_ACCESS_KEY_ID,secretAccessKey:AWS_SECRET_ACCESS_KEY}});
  const variant=new URL(req.url).searchParams.get("variant");
  const key=variant==="processed"?(media.derivativeKey||media.originalKey):media.originalKey;
  const url=await getSignedUrl(s3,new GetObjectCommand({Bucket:bucket,Key:key}),{expiresIn:300});
  return NextResponse.redirect(url,{status:302,headers:{"Cache-Control":"no-store"}});
 } catch(e) { return NextResponse.json({error:e instanceof Error?e.message:"Greška pri otvaranju datoteke."},{status:400}); }
}