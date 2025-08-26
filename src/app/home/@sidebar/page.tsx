"use client"
import { GoHome } from "react-icons/go";
import { IoSearch } from "react-icons/io5";
import { MdOutlineExplore } from "react-icons/md";
import { MdOutlineSlowMotionVideo } from "react-icons/md";
import { LuMessageSquareQuote } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa";
import { MdOutlineCreateNewFolder } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import { VscThreeBars } from "react-icons/vsc";
import { useContext } from "react";
import { InstagramContext } from "@/instagramContext/InstgramContext";
import { BiLogOut } from "react-icons/bi";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";
// import More from "./More";

export default function Sidebar() {
const router = useRouter()
  const {setSidebar, sidebar} = useContext(InstagramContext)
  
const handleLogout = async () => {
  try {
    const response = await axios.get('/api/logout', {withCredentials: true})
    console.log(response)
    if(response.data.success){
      router.push("/login")
    }
  } catch (error:any) {
    console.error("error in logout : ", error)
  }
}

  return (

    <div className="w-full h-screen min-w-[300px]">
      <div className="w-full text-center py-5">
        <p className="text-[30px]">ℑ𝔫𝔰𝔱𝔞𝔤𝔯𝔞𝔪</p>
      </div>

      <div className="space-y-1">
        {/* Home */}
        <div onClick={() => setSidebar("Home")} className={`flex items-center gap-4 px-5 py-3 dark:hover:bg-gray-950 hover:bg-gray-400 cursor-pointer ${sidebar === "Home" && ' pl-10 border-l-2 border-l-blue-700 dark:bg-gray-950'}  transition-all duration-500 `}>
          <GoHome className="text-xl" />
          <p className="font-semibold text-sm">Home</p>
        </div>

        {/* Search */}
        <Link href={"/home/search"} className={`flex items-center gap-4 px-5 py-3 dark:hover:bg-gray-950 hover:bg-gray-400 cursor-pointer ${sidebar === "Search" && ' pl-10 border-l-2 border-l-blue-700 dark:bg-gray-950'}  transition-all duration-500 `}>
          <IoSearch className="text-xl" />
          <p className="font-semibold text-sm">Search</p>
        </Link>

        {/* Explore */}
        <div className="flex items-center gap-4 px-5 py-3 dark:hover:bg-gray-950 hover:bg-gray-400 cursor-pointer">
          <MdOutlineExplore className="text-xl" />
          <p className="font-semibold text-sm">Explore</p>
        </div>

        {/* Reels */}
        <div className="flex items-center gap-4 px-5 py-3 dark:hover:bg-gray-950 hover:bg-gray-400 cursor-pointer">
          <MdOutlineSlowMotionVideo className="text-xl" />
          <p className="font-semibold text-sm">Reels</p>
        </div>

        {/* Messages */}
        <div className="flex items-center gap-4 px-5 py-3 dark:hover:bg-gray-950 hover:bg-gray-400 cursor-pointer">
          <LuMessageSquareQuote className="text-xl" />
          <p className="font-semibold text-sm">Messages</p>
        </div>

        {/* Notifications */}
        <div className="flex items-center gap-4 px-5 py-3 dark:hover:bg-gray-950 hover:bg-gray-400 cursor-pointer">
          <FaRegHeart className="text-xl" />
          <p className="font-semibold text-sm">Notifications</p>
        </div>

        {/* Create Post */}
        <Link href={"/home/createPost"} className={`flex items-center gap-4 px-5 py-3 dark:hover:bg-gray-950 hover:bg-gray-400 cursor-pointer ${sidebar === "CreatePost" && ' pl-10 border-l-2 border-l-blue-700 dark:bg-gray-950'}  transition-all duration-500 `}>
          <MdOutlineCreateNewFolder className="text-xl" />
          <p className="font-semibold text-sm">Create</p>
        </Link>

        {/* Profile */}
        <Link href={"/home/profile"}  className={`flex items-center gap-4 px-5 py-3 dark:hover:bg-gray-950 hover:bg-gray-400 cursor-pointer ${sidebar === "Profile" && ' pl-10 border-l-2 border-l-blue-700 dark:bg-gray-950'}  transition-all duration-500 `}>
          
          <FaUserCircle className="text-xl" />
          <p className="font-semibold text-sm">Profile</p>
          
        </Link>

        {/* More Dropdown */}
        <div onClick={handleLogout} className="relative flex items-center gap-4 px-5 py-3 dark:hover:bg-gray-950 hover:bg-gray-400 cursor-pointer">
          <BiLogOut className="text-xl" />
          <p className="font-semibold text-sm">Logout</p>

          <div className="absolute bottom-12 left-0">
            {/* <More /> */}
          </div>
        </div>
      </div>
    </div>
  )
}
