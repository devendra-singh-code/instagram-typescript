import Image from "next/image";
import React, { useEffect, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import {
  FaRegBookmark,
  FaRegHeart,
  FaRegSmileWink,
  FaTelegramPlane,
} from "react-icons/fa";
import { FiMessageCircle } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import UserComments from "./UserComments";
import axios from "axios";

const Comments = ({ setShowComments, post }: any) => {
  const [likeCount, setLikeCount] = useState(post.likes.length);
  const [commentsData, setCommentsData] = useState([]);
  const [loading, setLoading] = useState(false);
  // console.log("comments on ", post)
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
        alert("commented successfull");
        setComments("");
      }
    } catch (error) {
      console.log("error  in comments page ", error);
    }
  };

  useEffect(() => {
    const fetchComments = async () => {
      try {
        setLoading(true); // set loading before request
        const response = await axios.get(`/api/comments/${post._id}`, {
          withCredentials: true,
        });
        if (response.data.success) {
          setCommentsData(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching comments:", error);
      } finally {
        setLoading(false); // stop loading after request
      }
    };

    fetchComments();
  }, [comments]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/90 z-100 ">
      {/* Close button */}
      <div
        onClick={() => setShowComments(false)}
        className="absolute right-5 top-5 cursor-pointer text-white"
      >
        <IoClose size={30} />
      </div>

      {/* Modal Container */}
      <div className="flex flex-col sm:flex-row w-full sm:w-[900px] h-[80vh] sm:h-[500px] rounded-xl  border border-gray-800 shadow-xl dark:bg-gray-950  mx-2 overflow-auto scrollbar-hide">
        {/* Left (Image/Video) */}
    

        <div className={`w-full sm:w-1/2 bg-black flex items-center justify-center `}>
        
          <div key={post._id} className="w-full dark:bg-black md:block hidden">

            {post.image ? (
              <img
              src={post.image}
              alt={post.caption}
              className="w-full h-[40vh] sm:h-[500px] object-cover"
              />
            ) : post.video ? (
              <video
              src={post.video}
              controls
              className="w-full h-[40vh] sm:h-[500px] object-cover"
              />
            ) : post.content ? (<p className="p-4 text-white">{post.content}</p>) : null}
            
           
          </div>
        </div>



        {/* Right (Comments) */}

        <div className="w-full h-full sm:w-1/2 md:h-[80vh] flex flex-col justify-between p-4 sm:p-5 dark:text-white text-black bg-white dark:bg-[#111111]">
          <div className="flex flex-col gap-2">
            <h1 className="text-lg font-semibold text-center">
              {commentsData.length === 0 ? "No Comments" : "Comments"}{" "}
            </h1>
          </div>

          {!loading ? (
            <>
              {/* Comments list */}
              <div className="flex-1 py-4 h-full  overflow-y-auto scrollbar-hide mt-3 flex flex-col gap-4">
                {commentsData.map((comments: any) => (
                  <UserComments key={comments._id} post={comments} />
                ))}
              </div>
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              {/* <p>Loading....</p> */}
            </div>
          )}

          {/* Footer */}
          <div>
            {/* Icons */}
            <div className="flex items-center justify-between dark:text-gray-300 text-xl py-3">
              <div className="flex gap-4 items-center">
                <div className="flex gap-2">
                  <FaRegHeart className="cursor-pointer hover:text-red-500" />
                  <p className="font-semibold text-sm dark:text-gray-200 ">
                    {likeCount}
                  </p>
                </div>

                <div className="flex gap-1 items-center">
                  <FiMessageCircle className="cursor-pointer hover:text-blue-400" />
                  <p className="text-sm">{commentsData?.length}</p>
                </div>

                <FaTelegramPlane className="cursor-pointer hover:text-indigo-400" />
              </div>
              <FaRegBookmark className="cursor-pointer hover:text-yellow-400" />
            </div>

            {/* Input */}
            <div className="flex items-center gap-3 border-t border-gray-700 pt-3">
              <FaRegSmileWink size={20} className="dark:text-gray-400" />
              <input
                type="text"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Add a comment..."
                className="w-full bg-transparent text-sm dark:text-white placeholder-gray-500 outline-none"
              />
              <button
                onClick={handleComments}
                className="text-sm font-semibold text-blue-500 hover:text-blue-400"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comments;
