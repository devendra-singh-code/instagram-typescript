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
import { uploadCloudinary } from "@/helper/cloudinary";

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
      form.parse(toIncomingMessage(req, buffer), async (err, fields: any, files: any) => {
        if (err) return reject(NextResponse.json({ error: err.message }, { status: 500 }));


        // const caption = fields.caption as string || ""; // Read caption
        // const file = files.file as formidable.File ;

        const caption = Array.isArray(fields.caption) ? fields.caption[0] : fields.caption || "";
        const file = Array.isArray(files.file) ? files.file[0] : files.file;

        // if (!file) return resolve(NextResponse.json({ error: "No file uploaded" }, { status: 400 }));

        if (!file) {
          let storyData: any = {author, content: caption, video: "", image: "", caption: "" };
          const data = await PostModel.create(storyData)

          resolve(
            NextResponse.json(
              { success: true, data, message: "story updated or created" },
              { status: 201 }
            )
          );
        }

 if (file) {
            const mimeType = (file.mimetype || "").toLowerCase();

            let userStories: any = { author, caption };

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

            const data = await PostModel.create(userStories)

            resolve(
              NextResponse.json({
                success: true,
                message: "File uploaded successfully",
                url: `/uploads/${file.newFilename}`,
                data,
              })
            );
          }

        // const mimeType = (file.mimetype || "").toLowerCase();
        // let postData: any = { author, caption };



        // if (mimeType.startsWith("image/")) {
        //   const avatarImage = await uploadCloudinary(file.filepath); // <-- direct temp path
        //   // console.log("avatar ", avatarImage)  
        //   postData.image = avatarImage?.url

        // } else if (mimeType.startsWith("video/")) {
        //   postData.video = `/uploads/${file.newFilename}`;
        // } else {
        //   return resolve(NextResponse.json({ error: "Unsupported file type" }, { status: 400 }));
        // }

        // if (mimeType.startsWith("image/")) {
        //   postData.image = `/uploads/${file.newFilename}`;
        // } else if (mimeType.startsWith("video/")) {
        //   postData.video = `/uploads/${file.newFilename}`;
        // } else {
        //   return resolve(NextResponse.json({ error: "Unsupported file type" }, { status: 400 }));
        // }

        // await PostModel.create(postData);


        //      const mimeType = file.mimetype || "";
        //     let fileType: "image" | "video" | "unknown" = "unknown";

        // if (mimeType.startsWith("image/")) fileType = "image";
        // else if (mimeType.startsWith("video/")) fileType = "video";

        // if(fileType === "image"){
        //   const image = `/uploads/${files.file[0].newFilename}`
        //     const text = caption[0]
        //     const postCreated = PostModel.create({
        //       author,
        //       image,
        //       caption: text,
        //     });
        // }

        // if(fileType === "video"){
        //      const video = `/uploads/${files.file[0].newFilename}`
        //     const text = caption[0]
        //     const postCreated = PostModel.create({
        //       author,
        //       video,
        //       caption: text,
        //     });
        // }



        // resolve(
        //   NextResponse.json({
        //     success: true,
        //     message: "File uploaded successfully",
        //     url: `/uploads/${file.newFilename}`,
        //   })
        // );
      });
    });




  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
