import { sendVerficationEmail } from "@/helper/sendVerificationEmail";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import z from "zod";

const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(12, "Password must not exceed 12 characters"),
  fullName: z
    .string()
    .trim()
    .min(4, "Name must be at least 4 characters")
    .regex(/^[A-Za-z\s]+$/, "Full name should only contain letters and spaces"),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(4, "Username must be at least 4 characters")
    .max(20, "Full name must not exceed 50 characters")
    .regex(
      /^[a-z0-9_]+$/,
      "Username can only contain lowercase letters, numbers, and underscores"
    ),
});

export async function POST(request: Request) {
  await dbConnect();
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ success: false, errors: parsed.error.flatten().fieldErrors }, { status: 400 })
    }

    const { username, password, fullName, email } = parsed.data
    // const existingEmail = await UserModel.findOne({ email  })
    // if (existingEmail) {
    //   return NextResponse.json({ success: false, message: "Email already register" }, { status: 400 })
    // }
    const existingUsername = await UserModel.findOne({ username })
    if (existingUsername) {
      return NextResponse.json({ success: false, message: "Username already used by other user" }, { status: 400 })
    }

    const verifiedUser = await UserModel.findOne({ email, isVerified: true })

    if (!verifiedUser) {
      return NextResponse.json({ success: false, message: "User Register Failed" }, { status: 501 })
    }

    const hashpassword = await bcrypt.hash(password, 10)
    if (verifiedUser) {
      verifiedUser.password = hashpassword
      verifiedUser.username = username,
        verifiedUser.fullName = fullName
    }

    await verifiedUser.save()

// console.log(verifiedUser)

    return NextResponse.json({ success: true, message: "User Registration Successfull" }, { status: 201 })



  } catch (error) {
    console.error("Error registering user ", error);
    return Response.json(
      { success: false, message: "Error registering user" },
      { status: 500 }
    );
  }
}
