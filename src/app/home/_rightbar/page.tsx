"use client";
import { InstagramContext } from "@/instagramContext/InstgramContext";
import Image from "next/image";
import { useContext } from "react";

const Rightbar = ({data}: {data: any}) => {
  // const { data } = useContext(InstagramContext);
 
  return (
    <div className="w-full h-screen ">
      <div className="px-3 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full border-2 border-gray-500 overflow-hidden">
              {data?.profilePicture ? (
                <Image
                  src={data.profilePicture}
                  alt="Profile Picture"
                  width={50}
                  height={50}
                  className="w-full h-full object-fill rounded-full"
                />
              ) : (
                <div className="w-full h-full bg-gray-300 rounded-full" />
              )}
            </div>
            <div className="leading-4.5">
              <p className="font-semibold text-[14px]">_{data?.username}</p>
              <p className="font-bold text-slate-400">{data?.fullName}</p>
            </div>
          </div>
          <div>
            <p className="text-blue-700 cursor-pointer text-sm">Switch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rightbar;
