import {NextResponse} from "next/server";
import {z} from "zod";
import bcrypt from "bcryptjs";
import {prisma} from "@/lib/prisma";
import {createSession} from "@/lib/auth";
export async function POST(req:Request){try{const body=z.object({email:z.string().email(),password:z.string().min(1)}).parse(await req.json());const user=await prisma.user.findUnique({where:{email:body.email.toLowerCase()}});if(!user||!user.active||!await bcrypt.compare(body.password,user.passwordHash))return NextResponse.json({error:"Pogrešan e-mail ili lozinka."},{status:401});await createSession({id:user.id,email:user.email,name:user.name,role:user.role,permissions:user.permissions});return NextResponse.json({user:{name:user.name,role:user.role}})}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Greška prijave."},{status:400})}}
