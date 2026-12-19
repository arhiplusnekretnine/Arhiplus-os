import {NextResponse} from "next/server";
import {PutObjectCommand,S3Client} from "@aws-sdk/client-s3";
import {prisma} from "@/lib/prisma";
import {requirePermission} from "@/lib/auth";
export const runtime="nodejs";
export async function POST(req:Request,{params}:{params:Promise<{id:string}>}){
 try{
  const user=await requirePermission("nekretnine");
  const {id}=await params;
  const property=await prisma.property.findUnique({where:{id},select:{id:true,reference:true}});
  if(!property)return NextResponse.json({error:"Nekretnina nije pronađena."},{status:404});
  const fd=await req.formData();const file=fd.get("file");
  if(!(file instanceof File))return NextResponse.json({error:"Odaberi 360° panoramsku fotografiju."},{status:400});
  if(!file.type.startsWith("image/")||file.size>40*1024*1024)return NextResponse.json({error:"Dozvoljena je slikovna datoteka do 40 MB."},{status:400});
  const {AWS_ACCESS_KEY_ID,AWS_SECRET_ACCESS_KEY,AWS_ENDPOINT_URL_S3,AWS_REGION,ARHIPLUS_FILES_BUCKET}=process.env;
  if(!AWS_ACCESS_KEY_ID||!AWS_SECRET_ACCESS_KEY||!AWS_ENDPOINT_URL_S3||!AWS_REGION||!ARHIPLUS_FILES_BUCKET)throw new Error("Privatna pohrana nije podešena.");
  const client=new S3Client({region:AWS_REGION,endpoint:AWS_ENDPOINT_URL_S3,forcePathStyle:true,credentials:{accessKeyId:AWS_ACCESS_KEY_ID,secretAccessKey:AWS_SECRET_ACCESS_KEY}});
  const ext=file.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g,"")||"jpg";
  const key="properties/"+id+"/panorama/"+Date.now()+"-"+crypto.randomUUID()+"."+ext;
  await client.send(new PutObjectCommand({Bucket:ARHIPLUS_FILES_BUCKET,Key:key,Body:Buffer.from(await file.arrayBuffer()),ContentType:file.type,Metadata:{originalName:encodeURIComponent(file.name)}}));
  const media=await prisma.mediaAsset.create({data:{propertyId:id,kind:"PANORAMA",originalKey:key,rightsStatus:"AGENCY_OWNED",disclosure:"360° panorama uploaded by Arhiplus. Original file retained."}});
  await prisma.activity.create({data:{kind:"PANORAMA_UPLOADED",subject:"Dodana 360° panorama za "+property.reference,propertyId:id,actorId:user.id}});
  return NextResponse.json({id:media.id},{status:201});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Greška pri uploadu panorame."},{status:400})}
}
