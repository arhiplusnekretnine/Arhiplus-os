import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
const key=()=>{const s=process.env.AUTH_SECRET||(process.env.ARHIPLUS_AUTH_SECRET_B64?Buffer.from(process.env.ARHIPLUS_AUTH_SECRET_B64,'base64').toString('utf8'):undefined);if(!s||s.length<32)throw new Error("AUTH_SECRET mora imati najmanje 32 znaka.");return new TextEncoder().encode(s)};
export async function createSession(user:{id:string;email:string;name:string;role:string;permissions?:string[]}){const token=await new SignJWT(user).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("12h").sign(key());const jar=await cookies();jar.set("arhiplus_session",token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:43200});}
export async function currentUser(){try{const jar=await cookies();const token=jar.get("arhiplus_session")?.value;if(!token)return null;const {payload}=await jwtVerify(token,key());return payload as {id:string;email:string;name:string;role:string;permissions?:string[]};}catch{return null}}
export async function requireUser(){const u=await currentUser();if(!u||u.role==="CLIENT")throw new Error("UNAUTHORIZED");return u}

export async function requireClientUser(){const u=await currentUser();if(!u||u.role!=="CLIENT")throw new Error("UNAUTHORIZED");return u}

export async function requirePermission(permission:string){const u=await requireUser();if(["MANAGEMENT","ADMIN"].includes(u.role))return u;if(!u.permissions?.includes(permission))throw new Error("Nemate dozvolu za ovaj modul.");return u}

export async function requireAnyPermission(...permissions:string[]){const u=await requireUser();if(["MANAGEMENT","ADMIN"].includes(u.role))return u;if(!permissions.some(p=>u.permissions?.includes(p)))throw new Error("Nemate dozvolu za ovaj modul.");return u}
