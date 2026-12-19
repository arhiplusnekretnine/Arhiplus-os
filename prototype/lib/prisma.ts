import { PrismaClient } from "@prisma/client";
const decodeEnv=(encoded:string|undefined)=>encoded?Buffer.from(encoded,'base64').toString('utf8'):undefined;
if(!process.env.DATABASE_URL&&process.env.ARHIPLUS_DATABASE_URL_B64)process.env.DATABASE_URL=decodeEnv(process.env.ARHIPLUS_DATABASE_URL_B64);
if(!process.env.DIRECT_URL&&process.env.ARHIPLUS_DIRECT_URL_B64)process.env.DIRECT_URL=decodeEnv(process.env.ARHIPLUS_DIRECT_URL_B64);
const globalForPrisma=globalThis as unknown as {prisma?:PrismaClient};
export const prisma=globalForPrisma.prisma??new PrismaClient({log:process.env.NODE_ENV==="development"?["error","warn"]:["error"]});
if(process.env.NODE_ENV!=="production") globalForPrisma.prisma=prisma;
