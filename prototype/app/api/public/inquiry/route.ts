import {NextResponse} from "next/server";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
export const runtime="nodejs";
const schema=z.object({
 name:z.string().trim().min(2).max(120),
 phone:z.string().trim().min(6).max(40),
 email:z.string().trim().email().optional().or(z.literal("")),
 message:z.string().trim().min(5).max(2000),\n privacyAccepted:z.literal(true),
 propertyId:z.string().optional(),
 reference:z.string().optional()
});
export async function POST(req:Request){
 try{
  const d=schema.parse(await req.json());
  const phone=d.phone.replace(/\D/g,"");
  const email=d.email?d.email.toLowerCase():"";
  const contact=await prisma.$transaction(async tx=>{
   let existing=await tx.contact.findFirst({where:{OR:[{channels:{some:{kind:"PHONE",normalized:phone}}},...(email?[{channels:{some:{kind:"EMAIL",normalized:email}}}]:[])]},select:{id:true,displayName:true}});
   let contactId=existing?.id;
   if(!contactId){
    const parts=d.name.split(/\s+/);const firstName=parts.shift()||d.name;const lastName=parts.join(" ")||"-";
    const created=await tx.contact.create({data:{firstName,lastName,displayName:d.name,contactType:"PERSON",roles:["BUYER"],source:"WEBSITE",channels:{create:[{kind:"PHONE",value:d.phone,normalized:phone,isPrimary:true},...(email?[{kind:"EMAIL",value:d.email || email,normalized:email,isPrimary:false}]:[])]}}});
    contactId=created.id;
   }
   const property=d.propertyId?await tx.property.findFirst({where:{id:d.propertyId,status:"ACTIVE"},select:{id:true,reference:true,title:true}}):null;
   const lead=await tx.lead.create({data:{title:"Upit preko javnog portala"+(property?" – "+property.reference:""),source:"WEBSITE",stage:"NEW",contactId,propertyId:property?.id,nextAction:"Kontaktirati novi upit sa javnog portala"}});
   await tx.activity.create({data:{kind:"PUBLIC_INQUIRY_RECEIVED",subject:"Novi upit sa javnog portala",summary:d.message,contactId,propertyId:property?.id,leadId:lead.id,metadata:{reference:d.reference||property?.reference||null}}});
   return {leadId:lead.id,contactName:existing?.displayName||d.name};
  });
  return NextResponse.json({ok:true,message:"Upit je zaprimljen. Arhiplus agent će vas kontaktirati.",leadId:contact.leadId},{status:201});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Upit nije moguće poslati."},{status:400})}
}
