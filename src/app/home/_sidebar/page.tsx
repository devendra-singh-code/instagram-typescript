"use client";
import { GoHome } from "react-icons/go";
import { IoSearch } from "react-icons/io5";
import { MdOutlineExplore, MdOutlineSlowMotionVideo, MdOutlineCreateNewFolder } from "react-icons/md";
import { LuMessageSquareQuote } from "react-icons/lu";
import { FaRegHeart, FaUserCircle } from "react-icons/fa";
import { BiLogOut } from "react-icons/bi";
import { useContext } from "react";
import { InstagramContext } from "@/instagramContext/InstgramContext";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Sidebar() {
  const router = useRouter();
  const { setSidebar, sidebar } = useContext(InstagramContext);

  const handleLogout = async () => {
    try {
      const response = await axios.get("/api/logout", { withCredentials: true });
      if (response.data.success) router.push("/login");
    } catch (error: any) {
      console.error("error in logout : ", error);
    }
  };

  const menuItems = [
    { name: "Home", icon: <GoHome className="w-5 h-5" />, href: "/home" },
    { name: "Search", icon: <IoSearch className="w-5 h-5" />, href: "/home/search" },
    { name: "CreatePost", icon: <MdOutlineCreateNewFolder className="w-5 h-5" />, href: "/home/createPost" },
    { name: "Profile", icon: <FaUserCircle className="w-5 h-5" />, href: "/home/profile" },
    { name: "Explore", icon: <MdOutlineExplore className="w-5 h-5" />, href: "/home/explore" },
    { name: "Reels", icon: <MdOutlineSlowMotionVideo className="w-5 h-5" />, href: "/home/reels" },
    { name: "Messages", icon: <LuMessageSquareQuote className="w-5 h-5" />, href: "/home/messages" },
    { name: "Notifications", icon: <FaRegHeart className="w-5 h-5" />, href: "/home/notification" },
  ];

  const menuItems1 = [
    { name: "Home", icon: <GoHome className="text-2xl" />, href: "/home" },
    { name: "Search", icon: <IoSearch className="text-2xl" />, href: "/home/search" },
    { name: "Reels", icon: <MdOutlineSlowMotionVideo className="text-2xl" />, href: "#" },
    { name: "CreatePost", icon: <MdOutlineCreateNewFolder className="text-2xl" />, href: "/home/createPost" },
    { name: "Profile", icon: <FaUserCircle className="text-2xl" />, href: "/home/profile" },
  ];

  return (
    <>
      {/* ===== Desktop Sidebar ===== */}
      <div className="hidden md:flex flex-col w-60 h-screen ">
        <div className="w-full text-center py-5">
          <p className=" text-[30px]">ℑ𝔫𝔰𝔱𝔞𝔤𝔯𝔞𝔪</p>
        </div>

        <div className="space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setSidebar(item.name)}
              className={`flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-all duration-500
                ${sidebar === item.name && "bg-indigo-50 text-indigo-700"}`}
            >
              {item.icon}
              <p className={`font-medium text-sm  ${sidebar === item.name && "font-semibold"}`}>{item.name}</p>
            </Link>
          ))}

          {/* Logout */}
          <div
            onClick={handleLogout}
            className="flex items-center gap-4 px-5 py-3 hover:bg-gray-400 dark:hover:bg-gray-950 cursor-pointer"
          >
            <BiLogOut className="text-xl" />
            <p className="font-semibold text-sm">Logout</p>
          </div>
        </div>
      </div>

      {/* ===== Mobile Bottom Nav ===== */}
      <div className="fixed bottom-0 left-0 w-full bg-white dark:bg-black border-t dark:border-gray-800 flex justify-around py-3 md:hidden z-20">
        {menuItems1.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setSidebar(item.name)}
            className={`flex flex-col items-center text-xs ${sidebar === item.name && "text-blue-500"
              }`}
          >
            {item.icon}
            <span className="hidden xs:block">{item.name}</span>
          </Link>
        ))}

        {/* Logout Icon on Mobile */}
        <button onClick={handleLogout} className="flex flex-col items-center text-xs text-red-700">
          <BiLogOut className="text-2xl" />
        </button>
      </div>
    </>
  );
}
