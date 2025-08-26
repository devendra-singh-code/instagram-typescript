import dbConnect from "@/lib/dbConnect";
import PostModel from "@/models/Post";
import UserModel from "@/models/User";
import { NextRequest, NextResponse } from "next/server";
import { throwDeprecation } from "process";

export async function GET(request: NextRequest, {params} : {params: Promise<{id: string}>}){
    await dbConnect()
    try {
        const {id} = await params

        const user = await UserModel.findById(id)
// console.log(user)
        const post = await PostModel.find({author: id})

        if(!post){
            return NextResponse.json({success: false, message: "User Not found"}, {status: 401})
        }

        return NextResponse.json({success: true, data: post, user, message: "Profile show "}, {status: 201})
        
    } catch (error) {
        console.log("error in id route of singleuserpost", error)
        return NextResponse.json({success: false, message: "failed to fetch data"})
    }
    
}