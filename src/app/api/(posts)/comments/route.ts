import { getDataFromToken } from "@/helper/getDataFromToken";
import dbConnect from "@/lib/dbConnect";
import PostModel from "@/models/Post";
import UserModel from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

// export async function GET(request: NextRequest){
//   await dbConnect()
//   try {
//     const {postId} = await request.json()
//     const userId = await getDataFromToken(request);
   
//     if (!userId) {
//       return NextResponse.json(
//         { success: false, message: "user not logged in" },
//         { status: 401 }
//       );
//     }

//     const existingUser = await UserModel.findById(userId);
//     if (!existingUser) {
//       return NextResponse.json(
//         { success: false, message: "User doest exist" },
//         { status: 401 }
//       );
//     }
//     // console.log("existinguser",existingUser)

//     const post = await PostModel.findById(postId)

//     if (!post) {
//       return NextResponse.json(
//         { success: false, message: "Post doest exist" },
//         { status: 401 }
//       );
//     }

//     const data = post.comments

//     return NextResponse.json({success: true, data, message: "Get comments Successfully"}, {status: 201})

//   } catch (error) {
//     console.log("Error in commenting on post ", error);
//     return NextResponse.json(
//       { success: false, message: "Error in commenting on post" },
//       { status: 500 }
//     );
//   }
// }

export async function POST(request: NextRequest) {
  await dbConnect();
  try {
    const { comments, postId } = await request.json();
    const userId = await getDataFromToken(request);
   
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "user not logged in" },
        { status: 401 }
      );
    }

    const existingUser = await UserModel.findById(userId);
    if (!existingUser) {
      return NextResponse.json(
        { success: false, message: "User doest exist" },
        { status: 401 }
      );
    }
    // console.log("existinguser",existingUser)

    const post = await PostModel.findById(postId)

    if (!post) {
      return NextResponse.json(
        { success: false, message: "Post doest exist" },
        { status: 401 }
      );
    }

    if (post) {
      post.comments.push({
        createdBy: userId,
        comments,
        // username: existingUser.username,
        // profilePicture: existingUser.profilePicture,
      });

      // Save updated post
      await post.save();

      // Re-populate after saving (so you get username in response)
    //   await post.populate("comments.createdBy", "username profilePicture");
    }
// console.log("comments ", post)
    return NextResponse.json(
      { success: true, data: post, message: "comments.....successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.log("Error in commenting on post ", error);
    return NextResponse.json(
      { success: false, message: "Error in commenting on post" },
      { status: 500 }
    );
  }
}
