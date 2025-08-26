import { getDataFromToken } from "@/helper/getDataFromToken";
import dbConnect from "@/lib/dbConnect";
import PostModel from "@/models/Post";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    await dbConnect
    try {
        const user = await getDataFromToken(request)
        // console.log("user id ", user)
        if (!user) {
            return NextResponse.json({ success: false, message: "please login" }, { status: 401 })
        }

        const singleUserPosts = await PostModel.find({ author: user })
        // console.log("single user post ",singleUSerPosts)
        return NextResponse.json({ success: true, data: singleUserPosts, message: "Single User post found" })
    } catch (error: any) {
        console.log("error in single user post ", error)
        return NextResponse.json({ success: false, message: "Error in single user post route" })
    }
}