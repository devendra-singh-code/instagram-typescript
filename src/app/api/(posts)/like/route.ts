import { getDataFromToken } from "@/helper/getDataFromToken";
import dbConnect from "@/lib/dbConnect";
import PostModel from "@/models/Post";
import UserModel from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  await dbConnect();
  try {
    const { postId } = await request.json();
    const userId = await getDataFromToken(request);

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Plz Login..." },
        { status: 401 }
      );
    }

    const user = await UserModel.findById(userId);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not Found..." },
        { status: 401 }
      );
    }

    const post = await PostModel.findById(postId);
    if (!post) {
      return NextResponse.json(
        { success: false, message: "Post invalid..." },
        { status: 401 }
      );
    }

    const isPostLiked = post.likes.includes(userId);

    if (isPostLiked) {
      post.likes.pull(userId);
    } else {
      post.likes.push(userId);
    }

    await post.save();
    console.log(post)
   const data = await PostModel.findOne({_id: post._id}).populate("likes", "username");
   console.log(data)

    return NextResponse.json(
      { success: true, data, message: "Like the Post" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in like route ...", error);
    return NextResponse.json(
      { success: false, message: "Error in liked a post..." },
      { status: 501 }
    );
  }
}
