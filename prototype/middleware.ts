import {NextRequest,NextResponse} from "next/server";
export function middleware(req:NextRequest){
 const host=req.headers.get("host")?.split(":")[0]?.toLowerCase();
 if(host==="portal.arhiplusnekretnine.com"&&req.nextUrl.pathname==="/"){
  const url=req.nextUrl.clone();url.pathname="/nekretnine";return NextResponse.rewrite(url);
 }
 return NextResponse.next();
}
export const config={matcher:["/"]};
