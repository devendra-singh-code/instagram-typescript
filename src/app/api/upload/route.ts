import { NextRequest, NextResponse } from "next/server";
import formidable from "formidable";
import fs from "fs";
import path from "path";
import { Readable } from "stream";
import { IncomingMessage } from "http";
import { getDataFromToken } from "@/helper/getDataFromToken";
import PostModel from "@/models/Post";
import { string } from "zod";
import dbConnect from "@/lib/dbConnect";

export const runtime = "nodejs";

function toIncomingMessage(req: Request, body: Buffer): IncomingMessage {
    const stream = Readable.from(body);
    // @ts-ignore
    stream.headers = Object.fromEntries(req.headers); // Mock headers
    // @ts-ignore
    stream.method = req.method;
    return stream as unknown as IncomingMessage;
}

export async function POST(req: NextRequest) {
    await dbConnect()
    try {
        const author: any = await getDataFromToken(req)
        const arrayBuffer = await req.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const uploadDir = path.join(process.cwd(), "public/uploads");
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

        const form = formidable({
            multiples: false,
            uploadDir: uploadDir,
            keepExtensions: true,
            maxFileSize: 200 * 1024 * 1024, // 200MB
        });


        return await new Promise((resolve, reject) => {
            form.parse(toIncomingMessage(req, buffer), (err, fields: any, files: any) => {
                if (err) return reject(NextResponse.json({ error: err.message }, { status: 500 }));


             // const caption = fields.caption as string || ""; // Read caption
                // const file = files.file as formidable.File;
                // if (!file) return resolve(NextResponse.json({ error: "No file uploaded" }, { status: 400 }));


                // 📌 Access uploaded video
                const videoFile = files.video?.[0] || files.video;
                if (!videoFile) {
                    return new Response(JSON.stringify({ success: false, message: "No video uploaded" }), { status: 400 });
                }

                // 📌 Get public URL for video
                const videoPath = `/uploads/${path.basename(videoFile.filepath)}`;

                // const image = `/uploads/${files.file[0].newFilename}`

                // const text = caption[0]

                // const postCreated = PostModel.create({
                //   author,
                //   image,
                //   caption: text,
                // });

                resolve(
                    NextResponse.json({
                        success: true,
                        message: "Video uploaded successfully",
                        url: `/uploads/${videoFile.newFilename}`,
                    })
                );
            });
        });




    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
