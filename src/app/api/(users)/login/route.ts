import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import z from "zod";
// import { sendVerficationEmail } from "@/helper/sendVerificationEmail";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(request: NextRequest) {
  await dbConnect();

  try {
    const body = await request.json();

    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid Payload" },
        { status: 400 }
      );
    }
    const { email, password } = parsed.data;

    const user = await UserModel.findOne({ email, isVerified: true });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Email doesn't exist..." },
        { status: 401 }
      );
    }

    if (user) {
      const validPassword = await bcrypt.compare(password, user.password);

      if (!validPassword) {
        return NextResponse.json(
          { success: false, message: "Inavalid Credentails....!" },
          { status: 400 }
        );
      }

      const tokenData = {
        id: user._id,
        username: user.username,
        email: user.email,
      };

      const token = jwt.sign(tokenData, process.env.JWT_SECRET_KEY!, {
        expiresIn: "1h",
      });

      const response = NextResponse.json({
        success: true,
        message: "Logged in Succesfully",
      });

      response.cookies.set("token", token, { httpOnly: true });
      return response;
    }
  } catch (error: any) {
    console.error("Error in login route ", error);
    return NextResponse.json(
      { success: false, message: "Login Failed...due to internal Error" },
      { status: 501 }
    );
  }
}
