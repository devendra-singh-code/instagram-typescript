const PostSkeleton = () => {
  return (
   <div className="w-full flex flex-col gap-2 items-start py-4 px-20  scroll-hidden h-screen md:mt-0 mt-12">

  {/* Header */}
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-4">
      <div className="h-10 w-10 rounded-full bg-gray-700 border-2 border-gray-600 animate-pulse" />
      <div className="h-4 w-32 bg-gray-600 rounded-md animate-pulse" />
    </div>
    <div className="h-4 w-4 bg-gray-600 rounded-full animate-pulse" />
  </div>

  {/* Image Placeholder */}
  <div className="w-full h-72 bg-gray-800 rounded-xl border border-gray-700 shadow-inner animate-pulse" />

  {/* Action Buttons */}
  <div className="flex items-center justify-between px-1 text-gray-400">
    <div className="flex items-center gap-4">
      <div className="h-5 w-5 bg-gray-600 rounded-full animate-pulse" />
      <div className="h-5 w-5 bg-gray-600 rounded-full animate-pulse" />
      <div className="h-5 w-5 bg-gray-600 rounded-full animate-pulse" />
    </div>
    <div className="h-5 w-5 bg-gray-600 rounded-full animate-pulse" />
  </div>

  {/* Likes */}
  <div className="px-1">
    <div className="h-4 w-32 bg-gray-600 rounded-md animate-pulse" />
  </div>

 
</div>

  );
};

export default PostSkeleton;
