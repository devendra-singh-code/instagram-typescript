"use client";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";
// import Footer from "../components/Footer";
import { z } from "zod";


interface FormValues {
  email: string;
  password: string;
  fullName: string;
  username: string;
}

const Register = () => {
  const router = useRouter();

  const [otp, setOtp] = useState("")

  const [showOpt, setShowOtp] = useState(false)

  const [disable, setDisable] = useState(true)

  const [emailDisable, setEmailDisable] = useState(false)

  const [users, setUsers] = useState<FormValues>({
    email: "",
    password: "",
    fullName: "",
    username: "",
  });

  const emailSchema = z.string().email("Invalid email address");

  const onLogin = async () => {
   
    if (!users.email || !users.password || !users.username || !users.fullName) {
      toast.error("All feilds are requireds");
      
    } 

      try {
        const response = await axios.post("api/register", users, {
          withCredentials: true,
        });
       
        if(response.data.success){
          toast.success(response.data.message || "Register Successfully")
          router.push("/login")
        }
    
      } catch (error: any) {
        console.log("Error in Register a user ", error);
        if (axios.isAxiosError(error)) {
        const data = error.response?.data.errors
         const errorsArray: any = Object.values(data).flat();
        
    
        toast.error(errorsArray[0] || "Something went wrong. Please try again.");
      }
        // toast.error(error.response?.data?.message || "Error in Register a user");
      }
    
  };

const sendVerifyEmail = async (e: any) => {
  e.preventDefault();
  const result = emailSchema.safeParse(users.email);
  if (!result.success) {
    return toast.error("Enter a valid email...!");
  }
const email = users.email
  try {
    setEmailDisable(true);
    const { data } = await axios.post("/api/sendVerifyEmail", { email }, { withCredentials: true });
    console.log("send verfiying email",data)
    if(data.success){
      toast.success(data.message);
      setShowOtp(true);
    }
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Error sending email");
    setEmailDisable(false);

  }
};


  const verifyEmail = async () => {
    if (!otp) {
      return alert("please insert a otp value")
    }
    const email = users.email
    try {
      const response = await axios.post('/api/verifyEmail', { otp, email }, { withCredentials: true })
     
      if(response.data.success){
        toast.success(response?.data?.message || "Otp Verified Successfully");
        setShowOtp(false)
        setDisable(false)
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Otp doesn't match");
      console.log("Error in verify Email : ", error)
    }
  }

  return (
    <>
      <div className="w-full min-h-screen ">
        <div className="flex justify-center items-center flex-col w-full">
          <div className="w-full md:w-auto flex items-center justify-center">
            <div className="flex flex-col items-center w-[400px] my-6 border border-gray-600 rounded-md px-10 py-6">
              <p className="text-[35px] mb-6">𝕴𝖓𝖘𝖙𝖆𝖌𝖗𝖆𝖒</p>
              <p className="text-center text-sm leading-tight mb-4">
                Sign up to see photos and videos from your friends.
              </p>

              <button className="bg-[#3441af] text-white hover:bg-[#3f4ed6] transition p-2 w-full rounded-sm font-semibold text-sm mb-4">
                Log in with Facebook
              </button>

              <div className="relative w-full my-4">
                <hr className="border-gray-700" />
                <span className="absolute left-1/2 -translate-x-1/2 -top-3 dark:bg-[#0a0a0a] bg-white px-3 text-sm font-semibold">
                  or
                </span>
              </div>

              <div className="flex flex-col w-full gap-2">
                <div className="dark:bg-gray-950 border border-gray-600 p-2 text-sm rounded-sm flex justify-between items-center">
                  <input
                    value={users.email}
                    onChange={(e) =>
                      setUsers({ ...users, email: e.target.value })
                    }
                    type="email"
                    placeholder="Email"
                    className=" flex-1 text-sm  placeholder:text-black dark:placeholder:text-gray-400 outline-none"
                    disabled={emailDisable}
                  />
                  <p onClick={sendVerifyEmail} className="text-[12px] text-blue-500 cursor-pointer hover:text-blue-600">
                    verify
                  </p>
                </div>

                {showOpt &&
                  <div className="dark:bg-gray-950 border border-gray-600 p-2 text-sm rounded-sm flex justify-between items-center">
                    <input
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      type="text"
                      placeholder="Enter Otp"
                      className=" text-sm  placeholder:text-black dark:placeholder:text-gray-400 outline-none"
                    />
                    <p onClick={verifyEmail} className="text-[12px] text-blue-500 cursor-pointer hover:text-blue-600">
                      verified
                    </p>
                  </div>
                }

                <input
                  value={users.password}
                  onChange={(e) =>
                    setUsers({ ...users, password: e.target.value })
                  }
                  type="password"
                  placeholder="Password"
                  className="dark:bg-gray-950 border border-gray-600 p-2 text-sm rounded-sm placeholder:text-black  dark:placeholder:text-gray-400 outline-none"
                  disabled={disable}
                />

                <input
                  value={users.fullName}
                  onChange={(e) =>
                    setUsers({ ...users, fullName: e.target.value })
                  }
                  type="text"
                  placeholder="Full Name"
                  className="dark:bg-gray-950 border border-gray-600 p-2 text-sm rounded-sm placeholder:text-black  dark:placeholder:text-gray-400 outline-none"
                  disabled={disable}
                />
                <input
                  value={users.username}
                  onChange={(e) =>
                    setUsers({ ...users, username: e.target.value })
                  }
                  type="text"
                  placeholder="Username"
                  className="dark:bg-gray-950 border border-gray-600 p-2 text-sm rounded-sm placeholder:text-black  dark:placeholder:text-gray-400 outline-none"
                  disabled={disable}
                />

                {/* Info */}
                <p className="text-xs text-center mt-2 leading-tight dark:text-gray-400">
                  People who use our service may have uploaded your contact
                  information to Instagram.{" "}
                  <span className="text-[#3441af] hover:underline cursor-pointer">
                    Learn more
                  </span>
                </p>
                <p className="text-xs text-center mt-2 leading-tight dark:text-gray-400">
                  By signing up, you agree to our{" "}
                  <span className="text-[#3441af] hover:underline cursor-pointer">
                    Terms
                  </span>
                  ,{" "}
                  <span className="text-[#3441af] hover:underline cursor-pointer">
                    Privacy Policy
                  </span>{" "}
                  and{" "}
                  <span className="text-[#3441af] hover:underline cursor-pointer">
                    Cookies Policy
                  </span>
                  .
                </p>

                <button
                  onClick={onLogin}
                  className="w-full bg-[#3441af] text-white hover:bg-[#3f4ed6] transition p-2 mt-3 rounded-sm font-semibold text-sm"
                >
                  Sign up
                </button>
              </div>
            </div>
          </div>

          {/* Bottom redirect to Login */}
          <div className="flex flex-col items-center w-[400px] my-4 border border-gray-600 rounded-md py-5">
            <p className="text-sm font-semibold">Have an account?</p>
            <p className="text-[#3441af] font-semibold text-sm cursor-pointer hover:underline">
              <Link href="/login">Log in</Link>
            </p>
          </div>
        </div>
      </div>

      {/* <Footer /> */}
    </>
  );
};

export default Register;
