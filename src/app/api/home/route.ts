import { getDataFromToken } from "@/helper/getDataFromToken";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest){
    await dbConnect()
    try {
        const userId = await getDataFromToken(request)
        const user = await UserModel.findOne({_id: userId}).select("-password")
        return NextResponse.json({success: true, message: "User found", data: user})
    } catch (error) {
        return NextResponse.json({success: false, message: "No User Found"})
    }
}
