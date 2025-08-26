"use client";
import axios from "axios";
import { assets } from "../../../../assets/assets";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface User {
  email: string;
  password: string;
}

const Login = () => {
  const router = useRouter();
  const [user, setUser] = useState<User>({ email: "", password: "" });
  const [error, setError] = useState("");
  const [disable, setDisable ] = useState(true)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.email || !user.password) {
      return toast.error("All fields are required");
    }
    try {
      setError("");
      setDisable(false)
      const response = await axios.post("/api/login", user, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      if (response.data.success) {
        toast.success(response.data.message || "Login Successfully...");
        router.push("/home");
      } 
      else {
        setError(response.data.message || "Login failed");
        setDisable(true)
      }
    } catch (err: any) {
      setDisable(true)
    if (axios.isAxiosError(err)) {
    const status = err.response?.status;
    const message = err.response?.data?.message || "Something went wrong";
    if (status === 401) {
      toast.error(message || "Unauthorized! Please log in again.");
      setError("Unauthorized access");
    } else {
      toast.error(message);
      setError(message);
    }
    // console.error("Axios error:", err.response);
  } else {
    // Non-Axios error
    setError("Unexpected error");
    toast.error("Unexpected error");
    // console.error("Unexpected error:", err);
  }
    }
  };

  return (
    <>
      <div className="w-full h-screen ">
        <div className="flex justify-center items-center w-full h-full gap-10">
          {/* Left Image Section */}
          <div className="hidden md:block w-[400px] h-[400px] relative">
            <Image
              src={assets.frontLoginImage}
              alt="Login Visual"
              fill
              className=" object-contain"
            />
          </div>

          {/* Login Form Section */}
          <div className="flex items-center justify-center w-full md:w-auto">
            <div className="flex flex-col items-center w-[300px]">
              {/* Instagram Logo */}
              <p className="text-[30px] mb-6">𝕴𝖓𝖘𝖙𝖆𝖌𝖗𝖆𝖒</p>

              {error && <p>{error}</p>}
              {/* Login Form */}
              <form
                onSubmit={handleLogin}
                className="flex flex-col w-full gap-2"
              >
                <input
                  type="text"
                  value={user.email}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                  placeholder="Phone number, username, or email"
                  className="bg-transparent border border-gray-700 text-sm rounded-sm p-2 placeholder:text-sm outline-none placeholder:text-gray-950 dark:placeholder:text-white"
                />
                <input
                  value={user.password}
                  onChange={(e) =>
                    setUser({ ...user, password: e.target.value })
                  }
                  type="password"
                  placeholder="Password"
                  className="bg-transparent border border-gray-700 text-sm rounded-sm p-2 placeholder:text-sm outline-none placeholder:text-gray-950 dark:placeholder:text-white"
                />
                <button
                  type="submit"
                  disabled={!disable}
                  className="w-full bg-[#3441af] text-white hover:bg-[#3e4bd9] transition p-2 mt-2 rounded-sm font-semibold text-sm cursor-pointer"
                >
                 {!disable ? 'Proccessing...' : 'Log in'} 
                </button>
              </form>

              {/* Divider */}
              <div className="relative w-full my-6">
                <hr className="border-t border-gray-700" />
                <p className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 bg-white dark:bg-[#0a0a0a] text-sm dark:text-white">
                  <span className="font-semibold">or</span>
                </p>
              </div>

              {/* Facebook Login */}
              <div className="flex items-center gap-2 cursor-pointer">
                <Image
                  width={400}
                  height={200}
                  src={assets.facebook}
                  alt="Facebook"
                  className="w-6"
                />
                <p className="text-[#3441af] font-semibold text-sm">
                  Log in with Facebook
                </p>
              </div>

              {/* Forgot Password */}
              <p className="text-sm font-semibold my-3 cursor-pointer hover:underline">
                <Link href={"/forget-password"}>
                Forgot password?
                </Link>
              </p>

              {/* Signup Redirect */}
              <div className="mt-8 text-sm">
                <p>
                  Don’t have an account?
                  <span className="text-[#3441af] cursor-pointer font-semibold ml-1">
                    <Link href="/register">Sign up</Link>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <Footer /> */}
    </>
  );
};

export default Login;
