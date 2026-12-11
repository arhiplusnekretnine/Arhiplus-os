import {NextResponse} from "next/server";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
import {requirePermission} from "@/lib/auth";

const schema=z.object({
 contactId:z.string().optional(),
 firstName:z.string().optional(), lastName:z.string().optional(), phone:z.string().optional(), email:z.string().email().optional().or(z.literal("")),
 intent:z.enum(["BUY","SELL","RENT","LANDLORD","GENERAL"]).default("GENERAL"),
 source:z.string().default("PHONE"),
 summary:z.string().min(2,"Unesi šta je klijent rekao."),
 propertyType:z.string().optional(), locations:z.array(z.string()).default([]), propertyTitle:z.string().optional(), propertyCity:z.string().optional(), propertyAddress:z.string().optional(), propertyAreaM2:z.coerce.number().positive().optional(), propertyPrice:z.coerce.number().positive().optional(), propertyRooms:z.coerce.number().positive().optional(),
 budgetMin:z.coerce.number().optional(), budgetMax:z.coerce.number().optional(),
 areaMinM2:z.coerce.number().optional(), areaMaxM2:z.coerce.number().optional(),
 roomsMin:z.coerce.number().optional(), timing:z.string().optional(),
 nextAction:z.string().default("Ponovo kontaktirati klijenta"),
 nextActionAt:z.string().optional(), priority:z.string().default("HIGH")
});
export async function POST(req:Request){
 try{
  const user=await requirePermission("komunikacija"); const d=schema.parse(await req.json());
  const result=await prisma.$transaction(async tx=>{
   let contactId=d.contactId||null;
   if(!contactId && (d.firstName||d.lastName||d.phone)){
    if(!d.firstName?.trim()) throw new Error("Za novi kontakt unesi ime.");
    const normalized=d.phone?.replace(/\D/g,"");
    const existing=normalized?await tx.contact.findFirst({where:{channels:{some:{kind:"PHONE",normalized}}}}):null;
    if(existing) contactId=existing.id;
    else {
     const c=await tx.contact.create({data:{firstName:d.firstName.trim(),lastName:(d.lastName||"").trim(),displayName:[d.firstName.trim(),(d.lastName||"").trim()].filter(Boolean).join(" "),contactType:"PERSON",roles:d.intent==="BUY"?["BUYER"]:d.intent==="SELL"?["SELLER","OWNER"]:d.intent==="LANDLORD"?["LANDLORD","OWNER"]:d.intent==="RENT"?["TENANT"]:[],source:d.source,channels:{create:[...(normalized?[{kind:"PHONE",value:d.phone!,normalized,isPrimary:true}]:[]),...(d.email?[{kind:"EMAIL",value:d.email,normalized:d.email.toLowerCase(),isPrimary:!normalized}]:[])]}}});
     contactId=c.id;
    }
   }
   if(!contactId) throw new Error("Odaberi postojećeg klijenta ili unesi ime novog.");
   const contact=await tx.contact.findUniqueOrThrow({where:{id:contactId}});
   let propertyId:string|null=null;if((d.intent==="SELL"||d.intent==="LANDLORD")&&d.propertyTitle&&d.propertyCity){const property=await tx.property.create({data:{reference:"AR-"+new Date().getFullYear()+"-"+Math.random().toString(36).slice(2,7).toUpperCase(),title:d.propertyTitle,propertyType:d.propertyType||"OTHER",transactionType:d.intent==="LANDLORD"?"RENT":"SALE",city:d.propertyCity,address:d.propertyAddress,areaNetM2:d.propertyAreaM2,rooms:d.propertyRooms,askingPrice:d.propertyPrice,status:"DRAFT",owners:{create:{contactId,isPrimary:true}}}});propertyId=property.id;}const lead=await tx.lead.create({data:{title:d.intent==="BUY"?"Potražnja kupca – "+contact.displayName:d.intent==="SELL"?"Ponuda nekretnine – "+contact.displayName:"Telefonski razgovor – "+contact.displayName,source:d.source,contactId,propertyId,assigneeId:user.id,budgetMin:d.budgetMin,budgetMax:d.budgetMax,nextAction:d.nextAction,nextActionAt:d.nextActionAt?new Date(d.nextActionAt):new Date(Date.now()+86400000),stage:d.intent==="BUY"?"REQUIREMENT_CAPTURED":"CONTACTED"}});
   await tx.activity.create({data:{kind:"PHONE_CALL",direction:"INBOUND",subject:"Telefonski razgovor",summary:d.summary,contactId,leadId:lead.id,actorId:user.id,metadata:{intent:d.intent,propertyType:d.propertyType||null,locations:d.locations,budgetMin:d.budgetMin??null,budgetMax:d.budgetMax??null,areaMinM2:d.areaMinM2??null,areaMaxM2:d.areaMaxM2??null,roomsMin:d.roomsMin??null,timing:d.timing||null}}});
   if(d.intent==="BUY") await tx.buyerRequirement.create({data:{contactId,title:"Potražnja evidentirana telefonom",propertyTypes:d.propertyType?[d.propertyType]:[],locations:d.locations,budgetMin:d.budgetMin,budgetMax:d.budgetMax,areaMinM2:d.areaMinM2,areaMaxM2:d.areaMaxM2,roomsMin:d.roomsMin,timing:d.timing||null}});
   await tx.task.create({data:{title:d.nextAction,description:"Nastavak nakon telefonskog razgovora: "+d.summary,contactId,leadId:lead.id,assigneeId:user.id,dueAt:d.nextActionAt?new Date(d.nextActionAt):new Date(Date.now()+86400000),priority:d.priority}});
   return {contact,lead,propertyId};
  });
  return NextResponse.json({ok:true,...result},{status:201});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Greška spremanja razgovora."},{status:400})}
}