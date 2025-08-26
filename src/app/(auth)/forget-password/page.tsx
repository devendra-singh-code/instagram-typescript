"use client"
import React, { useState } from 'react'
import { assets } from "../../../../assets/assets";
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useRouter } from 'next/navigation';

interface FormValues {
  rePassword: string
  password: string;

}

const page = () => {
  const router = useRouter()
  const [user, setUser] = useState<string>("")
  const [disable, setDisable] = useState(true)
  const [otp, setOtp] = useState("")
  const [showOtpInputBox, setShowOtpInputBox] = useState(false)

  const [passwordChange, setPasswordChange] = useState(false)
  const [password, setPassword] = useState<FormValues>({password: "", rePassword: ""})

  const handleForgetPassword = async (e: any) => {
    e.preventDefault()
    if (!user) {
      toast.error("Please fill the email field")
      return null
    }
    if (user) setDisable(false)
    try {
      const response = await axios.post("/api/forgetpassword", { email: user }, { withCredentials: true })
      if (response.data.success) {
        setShowOtpInputBox(true)
      }
      setDisable(true)
    } catch (error: any) {
      // console.log("error in forget-password page ", error)
      if (!error.response.data.success) {
        toast.error(error.response.data.message)
        setDisable(true)
      }
    }
  }

  const verfiyedPassword = async (e:any) => {
     e.preventDefault()
    if (!otp) {
      return alert("please insert a otp value")
    }
    const email = user

    if (otp) setDisable(false)
    try {
      const response = await axios.post('/api/verifyEmail', { otp, email }, { withCredentials: true })
      console.log("verify Email : ", response.data)
      if (response.data.success) {
        toast.success(response?.data?.message || "Otp Verified Successfully");
        setPasswordChange(true)
      }
      setDisable(true)
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Otp doesn't match");
      console.log("Error in verify Email : ", error)
    }
  }

const changePassword = async (e: any) => {
   e.preventDefault()
  if(!password.password || !password.rePassword){
    toast.error("please fill password and re-password field")
  }
   if (password.password || password.rePassword) setDisable(false)
 const email = user
    try {
      const response = await axios.patch("/api/forgetpassword", {email, password: password.password}, {withCredentials: true})
      if(response.data.success){
        toast.success(response.data.message || "Password Changed")
        router.push("/login")
      }
    } catch (error) {
      console.log("Error in change password page", error)
    }

}

  return (
    <>
      <div className="w-full h-screen ">
        <div className="flex justify-center items-center w-full h-full gap-10">

          {/* Login Form Section */}
          <div className="flex items-center justify-center w-full md:w-auto">
      {!passwordChange && 

      
            <div className="flex flex-col items-center w-[300px]">
              {/* Instagram Logo */}
              <p className="text-[30px] mb-6">𝕴𝖓𝖘𝖙𝖆𝖌𝖗𝖆𝖒</p>


              {/* Login Form */}
              <form
                onSubmit={handleForgetPassword}
                className="flex flex-col w-full gap-2"
              >
                <input
                  type="text"
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  placeholder="Phone number, username, or email"
                  className="bg-transparent border border-gray-700 text-sm rounded-sm p-2 placeholder:text-sm outline-none placeholder:text-gray-950 dark:placeholder:text-white"
                />

                <button
                  type="submit"
                  disabled={!disable}
                  className={`w-full bg-[#3441af] text-white  hover:bg-[#3e4bd9] transition p-2 mt-2 rounded-sm font-semibold text-sm cursor-pointer ${showOtpInputBox && "hidden"}`}
                >
                  {!disable ? 'Proccessing...' : 'Send OTP'}
                </button>


              </form>

              {showOtpInputBox &&
                <form
                  onSubmit={verfiyedPassword}
                  className="flex flex-col w-full gap-2"
                >
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                    className="bg-transparent border border-gray-700 text-sm rounded-sm p-2 placeholder:text-sm outline-none placeholder:text-gray-950 dark:placeholder:text-white mt-2"
                  />
                  <button
                    type="submit"
                    disabled={!disable}
                    className="w-full bg-[#3441af] text-white hover:bg-[#3e4bd9] transition p-2 mt-2 rounded-sm font-semibold text-sm cursor-pointer"
                  >
                    {!disable ? 'checking otp...' : 'Verify Otp'}
                  </button>
                </form>
              }

              {/* Forgot Password */}
              <p className="text-sm font-semibold my-3 cursor-pointer hover:underline">
                <Link href={"/login"}>...Login</Link>
              </p>
            </div>
}

{passwordChange && 
<div className="flex flex-col items-center w-[300px]">
    <p className="text-[14px] mb-6">Welcome.... <span className='text-[20px]'>Devendra Singh</span></p>
   <form
                onSubmit={changePassword}
                className="flex flex-col w-full gap-2"
              >
                <input
                  type="text"
                  value={password.password}
                  onChange={(e) => setPassword({...password, password: e.target.value})}
                  placeholder="Enter your password"
                  className="bg-transparent border border-gray-700 text-sm rounded-sm p-2 placeholder:text-sm outline-none placeholder:text-gray-950 dark:placeholder:text-white"
                />
                <input
                  type="text"
                  value={password.rePassword}
                  onChange={(e) => setPassword({...password, rePassword: e.target.value})}
                  placeholder="Re-enter your password"
                  className="bg-transparent border border-gray-700 text-sm rounded-sm p-2 placeholder:text-sm outline-none placeholder:text-gray-950 dark:placeholder:text-white"
                />

                <button
                  type="submit"
                  disabled={!disable}
                  className={`w-full bg-[#3441af] text-white  hover:bg-[#3e4bd9] transition p-2 mt-2 rounded-sm font-semibold text-sm cursor-pointer`}
                >
                  {!disable ? 'Proccessing...' : 'Change password'}
                </button>


              </form>
              </div>
}

          </div>
        </div>
      </div>

      {/* <Footer /> */}
    </>
  )
}

export default page
