import React from "react";

const SingleUserPost = ({ post }: { post: any }) => {
  return (
    <div className="group relative md:w-[200px] md:h-[300px] w-[120px] h-[200px] bg-black border border-gray-700 flex items-center justify-center overflow-hidden cursor-pointer">
      <>
        {post.image ? (
          <img
            src={post.image}
            alt={post.caption}
            className="w-full h-full max-h-[500px] object-cover"
          />
        ) : post.video ? (
          <video
            src={post.video}
            controls
            className="w-full h-full max-h-[500px] object-cover"
          />
        ) : null}
        <p className="absolute group-hover:block hidden  px-2 text-center leading-tight text-gray-400 text-[14px] font-semibold bg-black/60 w-full"></p>
      </>
    </div>
  );
};

export default SingleUserPost;
