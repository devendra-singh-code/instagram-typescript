
import UserModel from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { otp, email } = await request.json();

    const findUser = await UserModel.findOne({ email })
    if (!findUser) {
      return NextResponse.json({ success: false, message: "Email don't find" }, { status: 401 })
    }

    if (findUser.verifyCode === otp) {
      findUser.isVerified = true
    } else {
      return NextResponse.json({ success: false, message: "OTP doesn't matched" }, { status: 400 })
    }

    await findUser.save()

    return NextResponse.json({ success: true, message: "OTP verification successfull" })
  } catch (error: any) {
    console.log("Error in verified route page :", error)
    return NextResponse.json({success: false, message: "Failed in OTP verification"}, {status: 500})
  }
}
