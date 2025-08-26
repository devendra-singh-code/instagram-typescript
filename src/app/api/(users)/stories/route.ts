import { NextRequest, NextResponse } from "next/server";
import formidable from "formidable";
import fs from "fs";
import path from "path";
import { Readable } from "stream";
import { IncomingMessage } from "http";
import { getDataFromToken } from "@/helper/getDataFromToken";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import StoryModel from "@/models/Stories";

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
  await dbConnect();
  try {
    const createdBy: any = await getDataFromToken(req);
    const arrayBuffer = await req.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (!createdBy) {
      return NextResponse.json(
        { success: false, message: "plz login..." },
        { status: 401 }
      );
    }

    const user = await UserModel.findById(createdBy);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found..." },
        { status: 401 }
      );
    }

    const uploadDir = path.join(process.cwd(), "public/uploads");
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    const form = formidable({
      multiples: false,
      uploadDir: uploadDir,
      keepExtensions: true,
      maxFileSize: 200 * 1024 * 1024, // 200MB
    });

    return await new Promise((resolve, reject) => {
      form.parse(
        toIncomingMessage(req, buffer),
        async (err, fields: any, files: any) => {
          if (err)
            return reject(
              NextResponse.json({ error: err.message }, { status: 500 })
            );

          const content = Array.isArray(fields.content)
            ? fields.content[0]
            : fields.content || "";
          const file = Array.isArray(files.file) ? files.file[0] : files.file;

          if (!file) {
            let storyData: any = { content, video: "", image: "" };

            const data = await StoryModel.findOneAndUpdate(
              { createdBy },
              storyData,
              { new: true, upsert: true }
            );

            resolve(
              NextResponse.json(
                { success: true, data, message: "story updated or created" },
                { status: 201 }
              )
            );
          }

          if (file) {
            const mimeType = (file.mimetype || "").toLowerCase();

            let userStories: any = { createdBy, content: "" };

            if (mimeType.startsWith("image/")) {
              userStories.image = `/uploads/${file.newFilename}`;
              userStories.video = "";
            } else if (mimeType.startsWith("video/")) {
              userStories.video = `/uploads/${file.newFilename}`;
              userStories.image = "";
            } else {
              return resolve(
                NextResponse.json(
                  { error: "Unsupported file type" },
                  { status: 400 }
                )
              );
            }

            const data = await StoryModel.findOneAndUpdate(
              { createdBy },
              userStories,
              { new: true, upsert: true }
            );

            resolve(
              NextResponse.json({
                success: true,
                message: "File uploaded successfully",
                url: `/uploads/${file.newFilename}`,
                data,
              })
            );
          }
        }
      );
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  await dbConnect();
  try {
    const id: any = await getDataFromToken(request);

    if (!id) {
      return NextResponse.json(
        { success: false, message: "plz login..." },
        { status: 401 }
      );
    }

    const user = await UserModel.findById(id);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found..." },
        { status: 401 }
      );
    }

    const data = await StoryModel.find()
      .populate("createdBy", "profilePicture")
      .sort({ createdAt: -1 });

    if (!data) {
      return NextResponse.json(
        { success: false, message: "Stories not found..." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { success: true, data, message: "Stories  found..." },
      { status: 201 }
    );
  } catch (error) {
    console.log("Error in get stories route ", error);
    return NextResponse.json(
      { success: false, message: "Error to fetching stories" },
      { status: 501 }
    );
  }
}
