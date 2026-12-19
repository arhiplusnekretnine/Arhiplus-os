import {NextResponse} from "next/server";
export async function GET(){return NextResponse.json({cloudinary:!!(process.env.CLOUDINARY_CLOUD_NAME&&process.env.CLOUDINARY_API_KEY&&process.env.CLOUDINARY_API_SECRET),ai:!!process.env.AI_GATEWAY_API_KEY,smtp:!!process.env.SMTP_HOST&&!!process.env.SMTP_USER&&!!process.env.SMTP_PASS});}
