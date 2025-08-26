import { getDataFromToken } from "@/helper/getDataFromToken";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request: NextRequest) {
    await dbConnect()
    try {
        const { search } = await request.json()

        const id = await getDataFromToken(request)

        if (!id) {
            return NextResponse.json({ success: false, message: "plz login" }, { status: 401 })
        }

        const user = await UserModel.findById(id)

        if (!user) {
            return NextResponse.json({ success: false, message: "user not found" }, { status: 401 })
        }

        const allUsers = await UserModel.find({
            fullName: { $regex: search, $options: "i" }
        }).select("-password");
    //    console.log("search users ", allUsers)
       
        if (!allUsers) {
            return NextResponse.json({ success: false,  message: "User Not Found" }, { status: 401 })
        }

        return NextResponse.json({ success: true, data: allUsers, message: "user found" }, { status: 201 })
    } catch (error) {
        console.log("error in search route page ", error)
        return NextResponse.json({ success: false, message: "error in search route .." }, { status: 501 })
    }
}