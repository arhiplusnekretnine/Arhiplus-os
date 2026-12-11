import {NextResponse} from "next/server";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {requirePermission} from "@/lib/auth";

const schema=z.object({
 id:z.string().optional(),
 type:z.enum(["AML_KYC","PERSONAL_DATA","SALES_PLAN","AGENCY_AML_RISK","AGENCY_AML_POLICY","AGENCY_AML_APPOINTMENT","AGENCY_AML_TRAINING","AGENCY_AML_INDICATORS","AGENCY_AML_CONTROL","AGENCY_PRIVACY_REGISTER","AGENCY_PRIVACY_POLICY"]),
 title:z.string().min(2),
 status:z.string().optional(),
 contactId:z.string().optional(),
 propertyId:z.string().optional(),
 mandateId:z.string().optional(),
 data:z.record(z.string(),z.any())
}).refine(d=>d.type.startsWith("AGENCY_")||!!(d.contactId||d.propertyId||d.mandateId),{message:"Dosje mora biti povezan s klijentom, nekretninom ili nalogom."});

export async function GET(req:Request){
 try{
  await requirePermission("dokumenti");
  const q=new URL(req.url).searchParams;
  const contactId=q.get("contactId"),propertyId=q.get("propertyId"),mandateId=q.get("mandateId");
  const global=q.get("global")==="1";
  const where=global?{contactId:null,propertyId:null,mandateId:null}:{...(contactId?{contactId}:{}),...(propertyId?{propertyId}:{}),...(mandateId?{mandateId}:{})};
  const [workflows,checklists,mandates,documents]=await Promise.all([
   prisma.dossierWorkflow.findMany({where,orderBy:{updatedAt:"desc"}}),
   prisma.documentChecklist.findMany({where,orderBy:[{required:"desc"},{createdAt:"asc"}]}),
   prisma.mandate.findMany({where:{...(contactId?{contactId}:{}),...(propertyId?{propertyId}:{})},include:{contact:true,property:true},orderBy:{startDate:"desc"}}),
   prisma.documentRecord.findMany({where,orderBy:{createdAt:"desc"}})
  ]);
  return NextResponse.json({workflows,checklists,mandates,documents:documents.map(d=>({...d,sizeBytes:d.sizeBytes?.toString()??null}))});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Greška."},{status:401})}
}

export async function POST(req:Request){
 try{
  const user=await requirePermission("dokumenti");
  const d=schema.parse(await req.json());
  const data={type:d.type,title:d.title,status:d.status||"DRAFT",data:d.data,contactId:d.contactId||null,propertyId:d.propertyId||null,mandateId:d.mandateId||null};
  const row=d.id
   ? await prisma.dossierWorkflow.update({where:{id:d.id},data})
   : await prisma.dossierWorkflow.create({data});
  await prisma.auditLog.create({data:{actorId:user.id,action:d.id?"DOSSIER_WORKFLOW_UPDATED":"DOSSIER_WORKFLOW_CREATED",entityType:"DossierWorkflow",entityId:row.id,metadata:{type:d.type}}});
  return NextResponse.json(row,{status:d.id?200:201});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Greška unosa."},{status:400})}
}
