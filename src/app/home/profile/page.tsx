"use client";
import React, { useContext, useEffect, useState } from "react";
import { MdOutlineGridOn } from "react-icons/md";
import { FaRegBookmark } from "react-icons/fa";
import { FaHashtag } from "react-icons/fa6";
import { MdOndemandVideo } from "react-icons/md";
import axios from "axios";
import SingleUserPost from "../../../components/SingleUserPost";
import { InstagramContext } from "@/instagramContext/InstgramContext";
import Link from "next/link";
import Image from "next/image";
import { assets } from "../../../../assets/assets";

const Profile = () => {
  const { setSidebar, data } = useContext(InstagramContext);
  const [singleUserData, setSingleUserData] = useState<any>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      setLoading(false);
      const data = async () => {
        const response = await axios.get("/api/singleUserPost", {
          withCredentials: true,
        });
        if (response.data.success) {
          const userdata = response.data.data;
          setSingleUserData(userdata);
          setLoading(true);
        }
      };
      data();
    } catch (error: any) {
      console.log("error in profile page...", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleProfileEdit = (e: any) => {
    // console.log("clicked");
    e.stopPropagation();
    setSidebar("EditProfile");
  };

  if (!loading) {
    return (
      <div className="absolute top-0 left-0 border-0 right-0 bg-white dark:bg-black z-100">
        
      <div className="h-screen w-full flex items-center justify-center">
        <Image src={assets.logo2} width={100} height={100} alt="" />
      </div>
      </div>
    );
  }

  return (
    <div className=" w-full h-full ">
      <div className="flex items-start justify-center w-full h-full ">
        <div className="flex flex-col w-full max-w-[980px] items-center justify-start">
          {/* Top section: profile info */}
          <div className="w-full flex flex-col items-center md:flex-row md:gap-14 gap-4 px-10 py-10 border-b border-gray-700">
            {/* Profile Picture */}
            <div className="md:h-36 md:w-44 h-24 w-24 rounded-full border border-gray-400 overflow-hidden">
              {data?.profilePicture ? (
                <Image
                  src={data.profilePicture}
                  alt=""
                  width={100}
                  height={100}
                  className="w-full h-full"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-white"></div>
              )}
            </div>

            {/* User Details */}
            <div className="flex flex-col gap-3 w-full">
              {/* Username + buttons */}
              <div className="flex flex-col md:flex-row md:gap-6 gap-3 items-center justify-center md:justify-start flex-wrap">
                <p className="font-bold text-lg md:block hidden ">
                  {data.username}
                </p>
                <p className="font-bold text-lg md:hidden ">{data.fullName}</p>
                <div className="flex gap-6 items-center">
                  <button
                    onClick={handleProfileEdit}
                    className="dark:bg-gray-700 bg-gray-300 dark:hover:bg-gray-600 cursor-pointer hover:bg-gray-500 text-sm font-semibold md:px-4 px-3  py-2 rounded-md transition"
                  >
                    <Link href={"/home/editProfile"}>Edit Profile</Link>
                  </button>
                  <button className="dark:bg-gray-700 bg-gray-300 dark:hover:bg-gray-600 cursor-pointer hover:bg-gray-500 text-sm font-semibold md:px-4 px-3  py-2 rounded-md transition">
                    View Archive
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-10 py-2 text-sm sm:text-base">
                <p>
                  <span className="font-semibold text-white"></span>
                  {singleUserData.length} posts
                </p>
                <p>
                  <span className="font-semibold text-white">0</span> followers
                </p>
                <p>
                  <span className="font-semibold text-white">0</span> followings
                </p>
              </div>

              {/* Name and handle */}
              <div className="flex md:flex-col md:items-start justify-center items-center gap-1">
                <p className="font-semibold text-base md:block hidden">
                  {data.fullName}
                </p>
                <p className="dark:bg-gray-900 bg-gray-300 text-sm px-3 py-1 rounded-full w-fit md:block hidden">
                  @_{data.username}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="w-full flex items-center  justify-center gap-10 py-3 border-b px-3 border-gray-700">
            <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition font-semibold">
              <MdOutlineGridOn />
              <p>Posts</p>
            </div>
            <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition font-semibold">
              <MdOndemandVideo />
              <p>Reels</p>
            </div>
            <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition font-semibold">
              <FaRegBookmark />
              <p>Saved</p>
            </div>
            <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition font-semibold">
              <FaHashtag />
              <p>Tagged</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start   gap-2 flex-wrap py-2">
            {/* <p className="text-2xl ">No post to show</p> */}
            {singleUserData.map((data: any) => (
              <SingleUserPost post={data} key={data._id} />
            ))}
            {singleUserData.length === 0 && <div>No post to show</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
