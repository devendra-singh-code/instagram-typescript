import { getDataFromToken } from "@/helper/getDataFromToken";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request: NextRequest) {
    await dbConnect()
    try {
        const { followers } = await request.json()

        const id = await getDataFromToken(request)

        if (!id) {
            return NextResponse.json({ success: false, message: "plz login" }, { status: 401 })
        }

        const user = await UserModel.findById(id)
        if (!user) {
            return NextResponse.json({ success: false, message: "user not found" }, { status: 401 })
        }

        const isFollowed = user.followers.includes(followers)

        if (isFollowed) {
            user.followers.pull(followers)
        } else {
            user.followers.push(followers)
        }

        await user.save()

        return NextResponse.json({ success: true, user, message: "Following successfull" }, { status: 201 })

    } catch (error) {
        console.log("error in follower route ", error)
        return NextResponse.json({ success: false, message: "Not Followed...." }, { status: 401 })
    }
}