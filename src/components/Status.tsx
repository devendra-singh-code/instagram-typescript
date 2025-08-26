"use client";
import React, { useState } from "react";
import { assets } from "../../assets/assets";
import Image from "next/image";
import FullPageStatus from "./FullPageStatus";
import StoryPost from "./StoryPost";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Status = ({ story }: { story: any }) => {
  // console.log("story page ", story.createdBy?.profilePicture);
  const [fullScreen, setFullScreen] = useState(false);
  const [storyPost, setStoryPost] = useState(false);
  const router = useRouter()

  setTimeout(() => {
    if (story.image || story.content) {
      setFullScreen(false);
    }
  }, 5000);

  const handleLink = (e: any) => {
    e.stopPropagation()
    router.push(`/home/profile/${story.createdBy._id}`)
  }

  return (
    <>
      {fullScreen && (
        <FullPageStatus story={story} setFullScreen={setFullScreen} />
      )}

      {/* {storyPost && <StoryPost setStoryPost={setStoryPost} />} */}
      {story && (
        <div
          onClick={() => setFullScreen(true)}
          className="relative flex items-center justify-center rounded-lg shadow-sm min-w-[7.5rem] max-w-[7.5rem] aspect-[3/4]  border  dark:border-gray-800 cursor-pointer overflow-hidden flex-shrink-0"
        >
          {story?.image && (
            <Image
              src={story.image}
              width={100}
              height={100}
              className="w-full h-full object-cover  "
              alt=""
            />
          )}
          {story?.video && (
            <video src={story.video} className="w-full h-full object-cover  " />
          )}
          {story?.content && (
            <p className="leading-tight overflow-hidden  text-orange-500 px-2 text-[10px] text-center p-10">
              {story.content}
            </p>
          )}

          <div onClick={(e) => handleLink(e)} className="absolute top-2 left-2 h-10 w-10 rounded-full border-2 border-white overflow-hidden flex items-center justify-center">
            {/* <Link href={`/home/profile/${story.createdBy._id}`}>
            </Link> */}
            {story?.createdBy?.profilePicture ? (
               <Image
              src={story?.createdBy?.profilePicture}
              alt="profile"
              width={40}
              height={40}
              className="w-full h-full object-cover"
              />
            ) : <div className="w-full h-full bg-white rounded-full"></div>}
           
          </div>
        </div>
      )}

      {story === "" && (
       <div  className="rounded-lg shadow-sm min-w-[7.5rem] max-w-[7.5rem] aspect-[3/4] cursor-pointer hover:shadow-lg transition-all duration-200 border-2 border-dashed border-indigo-300 dark:border-black bg-gradient-to-b from-indigo-50 to-white ">
          <div className="h-full flex flex-col items-center justify-center p-4 dark:bg-gray-800">
            <div className="w-10 h-10 bg-indigo-500 dark:bg-indigo-300 rounded-full flex items-center justify-center mb-3">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm font-medium text-slate-700 text-center dark:text-white">
              Create Story
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Status;
