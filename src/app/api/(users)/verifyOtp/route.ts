import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  await dbConnect();
  try {
    const { otp, email } = await request.json();
    const user = await UserModel.findOne({ email, isVerified: true });

    if (user) {
      return NextResponse.json(
        { success: false, message: "User Already Verified...." },
        { status: 401 }
      );
    }

    const existingUser = await UserModel.findOne({ email });

    if (!existingUser) {
      return NextResponse.json(
        { success: false, message: "Email not found" },
        { status: 401 }
      );
    }
    console.log(existingUser);

    if (existingUser) {
      if (existingUser?.verifyCode === otp) {
        if (existingUser) {
          existingUser.isVerified = true;
          await existingUser.save();
        }
      } else {
        return NextResponse.json({ succcess: false, message: "Invalid Otp" });
      }
    }

    return NextResponse.json(
      { success: true, message: "User Verified Successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Verification Error", error);
    return NextResponse.json(
      { success: false, message: "User verification failed, plz try again" },
      { status: 501 }
    );
  }
}
