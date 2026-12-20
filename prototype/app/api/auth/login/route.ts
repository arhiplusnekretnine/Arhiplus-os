import {NextResponse} from "next/server";
import {z} from "zod";
import bcrypt from "bcryptjs";
import {prisma} from "@/lib/prisma";
import {createSession} from "@/lib/auth";

export async function POST(req:Request){
  try{
    const body=z.object({email:z.string().email(),password:z.string().min(1)}).parse(await req.json());
    const email=body.email.toLowerCase();
    const user=await prisma.user.findUnique({where:{email}});
    if(!user||!user.active)return NextResponse.json({error:"Pogrešan e-mail ili lozinka."},{status:401});

    let valid=await bcrypt.compare(body.password,user.passwordHash);
    const adminEmail=process.env.ARHIPLUS_ADMIN_EMAIL?.toLowerCase();
    const adminPassword=process.env.ARHIPLUS_ADMIN_PASSWORD;
    if(!valid && user.role==="MANAGEMENT" && email===adminEmail && adminPassword && body.password===adminPassword){
      const passwordHash=await bcrypt.hash(body.password,12);
      await prisma.user.update({where:{id:user.id},data:{passwordHash}});
      valid=true;
    }
    if(!valid)return NextResponse.json({error:"Pogrešan e-mail ili lozinka."},{status:401});

    await createSession({id:user.id,email:user.email,name:user.name,role:user.role,permissions:user.permissions});
    return NextResponse.json({user:{name:user.name,role:user.role}});
  }catch(e){
    return NextResponse.json({error:e instanceof Error?e.message:"Greška prijave."},{status:400});
  }
}
