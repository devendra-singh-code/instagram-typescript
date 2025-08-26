"use client";
import { useContext, useEffect, useState } from "react";
import Posts from "./Posts";
import axios from "axios";
import PostSkeleton from "./PostSkeleton";
import Rightbar from "@/app/home/_rightbar/page";
import { InstagramContext } from "@/instagramContext/InstgramContext";
import Status from "./Status";
import StoryPost from "./StoryPost";
import { Loader } from "lucide-react";
import Loading from "@/app/loading";

const Main = () => {
  // const { data } = useContext(InstagramContext);
  const [posts, setPosts] = useState<any[]>([]);
  const [userStories, setUserStories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true); 
  const [storyPost, setStoryPost] = useState(false);
const [user, setUser] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postsRes, storiesRes, dataRes] = await Promise.all([
          axios.get("/api/allPosts", { withCredentials: true }),
          axios.get("/api/stories", { withCredentials: true }),
          axios.get("/api/home", { withCredentials: true }),
        ]);

        if (postsRes.data.success) {
          setPosts(postsRes.data.data);
        }

        if (dataRes.data.success) {
          setUser(dataRes.data.data);
        }

        if (storiesRes.data.success) {
          setUserStories(storiesRes.data.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); // ✅ turn off loader after both finish
      }
    };

    fetchData();
  }, [storyPost]);

  return (
    <>
      {storyPost && <StoryPost setStoryPost={setStoryPost} />}
      <div className="flex w-full items-start justify-between">
        <div className="w-full flex flex-col gap-2 items-center py-5 md:px-15 px-2 h-screen mb-8 md:mb-0 scrollbar-hide overflow-scroll">

          {/* Stories Row */}
          <div className="flex items-center justify-center w-full">
            <div className="max:w-[600px] w-full flex gap-2 items-center my-2 px-2 overflow-x-auto scrollbar-hide rounded-lg">
              <div className="flex gap-2">
                <div onClick={() => setStoryPost(true)}>

              {!loading &&   <Status story=""  /> }
                </div>
                {userStories.map((story: any) => (
                  <Status key={story._id} story={story} />
                ))}
              </div>
            </div>
          </div>

          {/* Posts Feed */}
          {!loading ? (
            <div className="w-full flex flex-col gap-2 items-center">
              {posts.map((post: any) => (
                <Posts post={post} key={post._id} />
              ))}
            </div>
          ) : (
            <Loading />
          )}
        </div>

        {/* Right Sidebar */}
        {!loading &&(
          <div className="lg:min-w-[300px] ml-10 hidden md:hidden lg:block">
            <Rightbar data={user} />
          </div>
        )}
      </div>
    </>
  );
};

export default Main;
