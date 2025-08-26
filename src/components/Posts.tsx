"use client";
import { BsThreeDots } from "react-icons/bs";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { FiMessageCircle } from "react-icons/fi";
import { FaTelegramPlane } from "react-icons/fa";
import { FaRegBookmark } from "react-icons/fa";
import { assets } from "../../assets/assets";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Comments from "./Comments";
import PostSkeleton from "./PostSkeleton";
import axios from "axios";
import toast from "react-hot-toast";

const Posts = ({ post }: { post: any }) => {
  // console.log("posts", post)
  const [inputShow, setInputShow] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes.length);
  const [comments, setComments] = useState("");

  const handleComments = async (e: any) => {
    e.preventDefault();
    if (!comments) {
      alert("please write some comments");
      return null;
    }
    try {
      const response = await axios.post(
        "api/comments",
        { comments, postId: post._id },
        { withCredentials: true }
      );
      if (response.data.success) {
        toast.success("commented successfull");
        setComments("");
        setInputShow(false)
      }
    } catch (error) {
      console.log("error  in comments page ", error);
    }
  };

  const handleLike = async () => {
    try {
      const response = await axios.post(
        "/api/like",
        { postId: post._id },
        { withCredentials: true }
      );

      if (response.data.success) {
        if (isLiked) {
          // unlike
          setIsLiked(false);
          setLikeCount((prev: any) => prev - 1);
        } else {
          // like
          setIsLiked(true);
          setLikeCount((prev: any) => prev + 1);
        }
      }
    } catch (error) {
      console.error("Error liking post", error);
    }
  };

  useEffect(() => {
    const response = async () => {
      const res = await axios.get("/api/home", { withCredentials: true });
      if (res.data.success) {
        const userid = res.data.data._id;
        // console.log(userid)
        setIsLiked(post.likes.includes(userid));
        setLikeCount(post.likes.length);
      }
    };
    response();
  }, [post]);

  return (
    <div className="w-full md:max-w-[600px]  rounded-xl  p-4 shadow-2xl ">
      <div className="md:block hidden">
        <div className="flex items-center justify-between md:px-4 px-2 md:py-3 py-2">
          <div className="flex items-center gap-3">
            <div className="md:h-10 md:w-10 h-8 w-8 rounded-full border border-gray-600 bg-gray-700">
              {post?.author?.profilePicture ? (
                <Image
                  src={post.author.profilePicture}
                  alt=""
                  width={50}
                  height={50}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <div className="w-full rounded-full bg-white h-full"></div>
              )}
            </div>

            <Link
              href={`/home/profile/${post.author._id}`}
              className="flex  flex-col leading-tight"
            >
              <p className="font-semibold text-[15px] text-gray-700 dark:text-gray-300">
                {post.author.fullName}
              </p>

              <p className="text-gray-500   text-sm">
                @ {post.author.username}{" "}
              </p>
            </Link>

            {/* <p className="md:text-sm text-[13px] font-medium dark:text-gray-200 text-gray-800">
              <Link href={`/home/profile/${post.author._id}`}>
                {post.author.username}
              </Link>
            </p> */}
          </div>
          <BsThreeDots className="text-gray-400 cursor-pointer hover:text-gray-200" />
        </div>
      </div>

      <div
        key={post._id}
        className="relative w-full  md:rounded-none rounded-tl-xl rounded-tr-xl overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full md:hidden block">
          <div className="flex items-center justify-between z-50 md:px-4 px-2 md:py-3 py-2">
            <div className="flex items-center gap-3">
              <div className="md:h-10 md:w-10 h-8 w-8 rounded-full border border-gray-600 bg-gray-700">
                {post?.author?.profilePicture ? (
                  <Image
                    src={post.author.profilePicture}
                    alt=""
                    width={50}
                    height={50}
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <div className="w-full rounded-full bg-white h-full"></div>
                )}
              </div>
              <p className="md:text-sm text-[13px] font-medium mix-blend-difference text-white z-50 ">
                <Link href={`/home/profile/${post.author._id}`}>
                  {post.author.username}
                </Link>
              </p>
            </div>
            <BsThreeDots className="dark:text-gray-400 cursor-pointer dark:hover:text-gray-200" />
          </div>
        </div>

        {post.image ? (
          <img
            src={post.image}
            alt={post.caption}
            className="w-full max-h-[500px] object-cover"
          />
        ) : post.video ? (
          <video
            src={post.video}
            controls
            className="w-full max-h-[500px] object-cover"
          />
        ) : null}
        {post.content && <p className="bg-transparent">{post.content}</p>}
        {/* {post.caption && <p className="mt-2 text-sm">{post.caption}</p>} */}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between px-4 py-3 md:text-xl text-[22px] dark:text-gray-300 text-gray-700">
        <div className="flex items-center md:gap-4 gap-3">
          <div className="flex gap-1 items-center">
            {isLiked ? (
              <FaHeart
                onClick={handleLike}
                className="text-red-500 cursor-pointer transition"
              />
            ) : (
              <FaRegHeart
                onClick={handleLike}
                className="hover:text-red-500 cursor-pointer transition"
              />
            )}

            <p className="text-sm"> {likeCount} </p>
          </div>
          <div className="flex gap-1 items-center">
            <FiMessageCircle
              onClick={() => setShowComments(true)}
              className="hover:text-blue-400 transition cursor-pointer"
            />
            <p className="text-sm">{post.comments.length}</p>
          </div>
          <FaTelegramPlane className="hover:text-indigo-400 transition cursor-pointer" />
        </div>
        <FaRegBookmark className="hover:text-yellow-400 cursor-pointer transition md:text-xl text-base" />
      </div>

      {/* Likes */}

      {/* Caption */}
      <div className="px-4 mb-2 md:mb-0 flex flex-wrap gap-1 md:text-sm text-[12px]">
        {/* <span className="font-semibold text-blue-400">
          @_{post.author.username}
        </span> */}
        <p className="dark:text-gray-400 truncate">{post.caption}</p>
      </div>

      {/* View/Add Comment */}
      <div className="md:block hidden">

        {/* Comment Header */}
        <div className="flex items-center justify-between px-4 py-3 md:text-sm text-[12px] text-gray-500">
          <p
            onClick={() => setInputShow((prev) => !prev)}
            className="cursor-pointer font-medium dark:hover:text-white transition"
          >
           {inputShow ? "" : " Add a comment..."}
          </p>

          {/* <p
            onClick={() => setShowComments(true)}
            className="cursor-pointer dark:hover:text-white transition text-[12px]"
          >
            {post.comments.length > 0
              ? `View all ${post.comments.length} comments`
              : ""}
          </p> */}
        </div>

        {/* Expanded Comment Box */}
        {inputShow && (
          <div className="flex items-start gap-3 w-full px-4 pb-3 border-b border-gray-300 dark:border-none">
            {/* Profile Pic */}
            <div className="md:h-10 md:w-10 h-8 w-8 rounded-full border border-gray-600 bg-gray-700">
              {post?.author?.profilePicture ? (
                <Image
                  src={post.author.profilePicture}
                  alt=""
                  width={50}
                  height={50}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <div className="w-full rounded-full bg-white h-full"></div>
              )}
            </div>

            {/* Input + Reply Button */}
            <div className="flex-1">
              <input
                type="text"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Write a comment..."
                className="w-full bg-transparent text-gray-800 dark:text-white placeholder-gray-500 outline-none border-b border-gray-200 dark:border-gray-700 focus:border-blue-500 transition py-2"
              />

              {/* Bottom Actions */}
              <div className="flex gap-2 justify-end mt-2">
                <button onClick={() => setInputShow(false)} className={`px-4 py-1.5 rounded-full font-semibold transition-all  bg-red-500 hover:bg-red-600 text-white `}>Cancel</button>
                <button
                  onClick={handleComments}
                  disabled={!comments.trim()}
                  className={`px-4 py-1.5 rounded-full font-semibold transition-all ${comments.trim()
                      ? "bg-blue-500 hover:bg-blue-600 text-white"
                      : "bg-blue-300 text-white cursor-not-allowed"
                    }`}
                >
                  Reply
                </button>
              </div>
            </div>
          </div>
        )}



      </div>
      {showComments && (
        <Comments setShowComments={setShowComments} post={post} />
      )}
    </div>
  );
};

export default Posts;
