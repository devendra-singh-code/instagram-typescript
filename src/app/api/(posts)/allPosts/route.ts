import { getDataFromToken } from "@/helper/getDataFromToken";
import dbConnect from "@/lib/dbConnect";
import PostModel from "@/models/Post";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  await dbConnect();
  try {
    const user = await getDataFromToken(request);
    // console.log("user data", user);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "please sign in to show post" },
        { status: 400 }
      );
    }
    const posts = await PostModel.find()
      .populate("author", "username profilePicture fullName")
      .sort({ _id: -1 });

    return NextResponse.json(
      { success: true, data: posts, message: "Show all posts" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      { success: false, message: "problem occur to fetch posts" },
      { status: 501 }
    );
  }
}
