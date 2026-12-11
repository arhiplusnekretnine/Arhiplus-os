import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
export const dynamic="force-dynamic";
export async function GET(){
 try{
  const columns=await prisma.$queryRaw<Array<{table_name:string,column_name:string,data_type:string}>>`SELECT table_name,column_name,data_type FROM information_schema.columns WHERE table_schema='public' ORDER BY table_name,ordinal_position`;
  const grouped:Record<string,Array<{column:string,type:string}>>={};
  for(const c of columns){(grouped[c.table_name]??=[]).push({column:c.column_name,type:c.data_type})}
  return NextResponse.json({ok:true,database:"connected",tables:grouped});
 }catch(e){return NextResponse.json({ok:false,error:e instanceof Error?e.message:"DB query failed"},{status:500})}
}
