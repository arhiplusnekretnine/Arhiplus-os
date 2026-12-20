import {NextResponse} from "next/server";
export async function GET(){return NextResponse.json({
 imageProcessing:true,
 videoProcessing:"browser-ffmpeg",
 ai:!!process.env.AI_GATEWAY_API_KEY,
 smtp:!!process.env.SMTP_HOST&&!!process.env.SMTP_USER&&!!process.env.SMTP_PASS,
 database:!!(process.env.ARHIPLUS_DATABASE_URL_B64||process.env.DATABASE_URL),
 storage:!!(process.env.AWS_ACCESS_KEY_ID&&process.env.AWS_SECRET_ACCESS_KEY&&process.env.AWS_ENDPOINT_URL_S3&&process.env.AWS_REGION&&process.env.ARHIPLUS_FILES_BUCKET)
});}
