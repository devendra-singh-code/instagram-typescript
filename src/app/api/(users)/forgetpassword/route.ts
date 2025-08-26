import { sendVerficationEmail } from "@/helper/sendVerificationEmail";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request: NextRequest) {
    await dbConnect()
    try {
        const { email } = await request.json()
        // console.log(email)
        const user = await UserModel.findOne({ email })
        if (!user) {
            return NextResponse.json({ success: false, message: "Email don't exist" }, { status: 401 })
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        if (user) {
            user.verifyCode = otp
        }
        await user.save()

        const sendEmailToVerify = await sendVerficationEmail(email, otp)

        if (!sendEmailToVerify.success) {
            return NextResponse.json({ success: false, message: "Error to sending Email" }, { status: 501 })
        }

        return NextResponse.json({ success: true, message: "Email sent Successfully" }, { status: 201 })
    } catch (error) {
        console.log("Error in forgetpassword route ", error)
        return NextResponse.json({ success: false, message: "Failed to recover password, please try again" })
    }
}

export async function PATCH(request: NextRequest){
    await dbConnect()
    try {
        const {email, password} = await request.json()

        const user = await UserModel.findOne({email})
        if(!user){
            return NextResponse.json({success: false, message: "Email not found"}, {status: 401})
        }
        const hashPassword = await bcrypt.hash(password, 10)

        if(user){
            user.password = hashPassword
        }

        await user.save()

        return NextResponse.json({success: true, message: "Password changed successfully"}, {status: 201})
    } catch (error) {
        console.log("error in password forget page..pathch method ", error)
        return NextResponse.json({success: false, message: "Failed to change the password"}, {status: 501})
    }
}