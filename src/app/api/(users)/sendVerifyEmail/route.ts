import { sendVerficationEmail } from "@/helper/sendVerificationEmail";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import { NextRequest, NextResponse } from "next/server";
import z from "zod"

const emailSchema = z.object({
    email: z.string().email()
})

export async function POST(request: NextRequest) {
    dbConnect()
    try {
        const body = await request.json()

        const parsed = emailSchema.safeParse(body)

        if (!parsed.success) {
            return NextResponse.json({ success: false, errors: parsed.error.flatten().fieldErrors }, { status: 400 })
        }

        const { email } = parsed.data

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        const existingUser = await UserModel.findOne({ email, isVerified: true })
        if (existingUser) {
            return NextResponse.json({ success: false, message: "Email Already existed" }, { status: 400 })
        }

        const unVerifiedEmail = await UserModel.findOne({email, isVerified: false})
        
        if(unVerifiedEmail){
            await UserModel.findOneAndDelete({email})
            return NextResponse.json({success: false, message: "Email not Verified...please try again"}, {status: 401})
        }



        const newUser = new UserModel({
            email,
            verifyCode: otp
        })

        const useradd = await newUser.save()
        if (!useradd) {
            return NextResponse.json({ success: false, message: "failed to save in database" }, { status: 501 })
        }

        const sendEmailToVerify = await sendVerficationEmail(email, otp)


        const userAdd = await UserModel.findOne({ email })


        if (!sendEmailToVerify.success) {
            const deleteUser = await UserModel.findByIdAndDelete(userAdd?._id)
            return NextResponse.json({ success: false, message: "error to sending email" }, { status: 401 })
        }

        return NextResponse.json({ success: true, message: sendEmailToVerify.message }, { status: 201 })
    } catch (error: any) {
        return NextResponse.json({ success: false, message: "Send Email Verification Failed" }, { status: 501 })
    }

}