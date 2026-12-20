import {NextResponse} from "next/server";
export const runtime="nodejs";
export async function POST(){return NextResponse.json({error:"Video se obrađuje besplatno u pregledniku putem FFmpeg alata. Koristite modul Obrada medija."},{status:410});}
