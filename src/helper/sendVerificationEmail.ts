import nodemailer from "nodemailer"

export interface ApiResponse {
    success: boolean,
    message: string
}



export async function sendVerficationEmail(email: string, otp: string): Promise<ApiResponse> {
    const transporter = nodemailer.createTransport({
        host: `smtp.gmail.com`,
        port: 587,
        secure: false,
        auth: {
            user: `${process.env.EMAIL}`,
            pass: `${process.env.PASSWORD}`
        }
    })

    try {
        const info = await transporter.sendMail({
            from: `"Devendra Singh" <iforgetmyidok@gmail.com>`,
            to: email,
            subject: "Your OTP Verification Code",
            text: `Your OTP is ${otp}`,
        })
        if(!info){
            return {success: false, message: "there is problem to send verification mail"}
        }
        return { success: true, message: "Verification email send successfully" }

    } catch (error) {
        return { success: false, message: "Failed to send verification email" }
    }
}