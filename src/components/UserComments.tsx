"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import moment from "moment";
import axios from "axios";
import Link from "next/link";

const UserComments = ({ post }: any) => {
//   console.log("user comments page", post);

  return (
    <div className="pl-4 w-full flex gap-3 ">
      <div className=" w-full flex">
        {/* Avatar */}
        <Link href={`/home/profile/${post.createdBy._id}`}>
          <div className="h-10 w-10  rounded-full shadow">
            {post?.createdBy?.profilePicture ? (
              <Image
                src={post.createdBy.profilePicture}
                alt=""
                width={50}
                height={50}
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <div className="w-full rounded-full bg-white border border-black h-full"></div>
            )}
          </div>
        </Link>

        {/* Comment Content */}
        <div className="flex-1">
          <div className="flex pl-5 flex-col gap-0.5">
            {/* Username + Time */}
            {/* <p className="text-[12px] font-semibold dark:text-gray-200">
                            {post?.createdBy?.username}
                            <span className="ml-1 dark:text-gray-500 text-xs"> • {moment(post.createdAt).fromNow()}</span>
                        </p> */}

            {/* Comment text */}
            <p className="text-[15px] leading-snug dark:text-gray-200 font-medium">
              {post.comments}
            </p>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 mt-1">
                <button className="text-xs dark:text-gray-400 text-gray-700 dark:hover:text-gray-200 font-medium">
                  Like
                </button>
                <button className="text-xs dark:text-gray-400 text-gray-700 dark:hover:text-gray-200 font-medium">
                  Reply
                </button>
              </div>
              <p className="text-[12px] font-semibold dark:text-gray-200">
                {/* {post?.createdBy?.username} */}
                <span className="ml-1 dark:text-gray-500 text-gray-500 text-xs">
                  {" "}
                  • {moment(post.createdAt).fromNow()}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserComments;
