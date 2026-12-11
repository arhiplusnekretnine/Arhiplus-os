import {PrismaClient,UserRole} from "@prisma/client";
import bcrypt from "bcryptjs";
import {randomBytes} from "node:crypto";
const p=new PrismaClient();
async function main(){
 const email=(process.env.ARHIPLUS_ADMIN_EMAIL||"arhiplus.nekretnine@gmail.com").toLowerCase();
 const existing=await p.user.findUnique({where:{email}});
 if(existing){console.log("ARHIPLUS_ADMIN_EXISTS");return}
 const password=process.env.ARHIPLUS_ADMIN_PASSWORD||randomBytes(24).toString("base64url");
 await p.user.create({data:{email,name:"Arhiplus Uprava",role:UserRole.MANAGEMENT,passwordHash:await bcrypt.hash(password,12)}});
 if(!process.env.ARHIPLUS_ADMIN_PASSWORD)console.log("ARHIPLUS_INITIAL_ADMIN_PASSWORD="+password);
 console.log("ARHIPLUS_ADMIN_CREATED="+email);
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>p.$disconnect());
