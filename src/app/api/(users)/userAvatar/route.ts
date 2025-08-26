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
import UserModel from "@/models/User";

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
        const user: any = await getDataFromToken(req)
        const arrayBuffer = await req.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const uploadDir = path.join(process.cwd(), "public/uploads");
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

        const form = formidable({
            multiples: false,
            uploadDir: uploadDir,
            keepExtensions: true,
        });


        return await new Promise((resolve, reject) => {
            form.parse(toIncomingMessage(req, buffer), async (err, fields: any, files: any) => {
                if (err) {
                    return reject(
                        NextResponse.json({ error: err.message }, { status: 500 })
                    );
                }

                const fileArray = files.file as formidable.File[] | undefined;
                const file = fileArray?.[0];

                if (!file) {
                    return resolve(
                        NextResponse.json({ error: "No file uploaded" }, { status: 400 })
                    );
                }

                const image = `/uploads/${file.newFilename}`;
                console.log("Uploaded file:", image);

                try {
                    const users = await UserModel.findById(user );
                    if (!users) {
                        return NextResponse.json({ success: false, message: "please login again" })
                    }
                    
                        users.profilePicture = image
                    await users.save()
                    // console.log("userafter", users)
                    

                    resolve(
                        NextResponse.json({
                            success: true,
                            message: "Profile photo uploaded successfully",
                            url: image,
                        })
                    );
                } catch (dbError: any) {
                    reject(
                        NextResponse.json({ error: dbError.message }, { status: 500 })
                    );
                }
            });
        });





    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
