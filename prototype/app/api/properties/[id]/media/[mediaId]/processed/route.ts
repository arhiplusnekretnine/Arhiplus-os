import {NextResponse} from "next/server";
import {PutObjectCommand,S3Client} from "@aws-sdk/client-s3";
import {prisma} from "@/lib/prisma";
import {requirePermission} from "@/lib/auth";
export const runtime="nodejs";
export const maxDuration=60;
export async function POST(req:Request,{params}:{params:Promise<{id:string;mediaId:string}>}){
 try{
  const user=await requirePermission("nekretnine");
  const {id,mediaId}=await params;
  const media=await prisma.mediaAsset.findFirst({where:{id:mediaId,propertyId:id}});
  if(!media||media.kind!=="VIDEO")return NextResponse.json({error:"Video nije pronađen."},{status:404});
  const form=await req.formData();
  const file=form.get("file");
  if(!(file instanceof File)||file.size<1)return NextResponse.json({error:"Nedostaje obrađeni video."},{status:400});
  if(file.size>100*1024*1024)return NextResponse.json({error:"Obrađeni video prelazi 100 MB."},{status:413});
  if(file.type!=="video/mp4")return NextResponse.json({error:"Dozvoljen je samo MP4 video."},{status:415});
  const {AWS_ACCESS_KEY_ID,AWS_SECRET_ACCESS_KEY,AWS_ENDPOINT_URL_S3,AWS_REGION}=process.env;
  const bucket=process.env.ARHIPLUS_FILES_BUCKET;
  if(!AWS_ACCESS_KEY_ID||!AWS_SECRET_ACCESS_KEY||!AWS_ENDPOINT_URL_S3||!AWS_REGION||!bucket)throw new Error("Privatna pohrana nije podešena.");
  const s3=new S3Client({region:AWS_REGION,endpoint:AWS_ENDPOINT_URL_S3,forcePathStyle:true,credentials:{accessKeyId:AWS_ACCESS_KEY_ID,secretAccessKey:AWS_SECRET_ACCESS_KEY}});
  const key=media.originalKey.replace(/\.[^.]+$/,"")+ "-edited-"+Date.now()+".mp4";
  const bytes=Buffer.from(await file.arrayBuffer());
  await s3.send(new PutObjectCommand({Bucket:bucket,Key:key,Body:bytes,ContentType:"video/mp4",ContentLength:bytes.length}));
  await prisma.mediaAsset.update({where:{id:mediaId},data:{derivativeKey:key,disclosure:"Video je lokalno obrađen besplatnim FFmpeg alatom: rezanje i/ili optimizacija za web objavu."}});
  await prisma.activity.create({data:{kind:"PROPERTY_VIDEO_PROCESSED",subject:"Video obrađen besplatnim FFmpeg alatom",propertyId:id,actorId:user.id,metadata:{mediaId,outputBytes:bytes.length,processor:"ffmpeg.wasm"}}});
  return NextResponse.json({ok:true,sizeBytes:bytes.length,previewUrl:`/api/properties/${id}/media/${mediaId}?variant=processed`});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Greška pri spremanju obrađenog videa."},{status:400});}
}
