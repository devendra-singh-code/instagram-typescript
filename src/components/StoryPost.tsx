"use client"
import { InstagramContext } from "@/instagramContext/InstgramContext";
import axios from "axios";
import { Sparkle, Text, Upload, X } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useContext, useRef, useState } from "react";

const StoryPost = ({ setStoryPost }: { setStoryPost: any }) => {
  //  const { setSidebar } = useContext(InstagramContext);
  const [mode, setMode] = useState('text')
  const [previewUrl, setPreviewUrl] = useState("")
  const [fileType, setFileType] = useState("");
  const [file, setFile] = useState<any>(null);
    const contentRef = useRef<HTMLTextAreaElement>(null);
    const router = useRouter()

  const hanldeMedaiUpload = (e: any) => {
    const file = e.target.files?.[0]
    setFile(file)
    if (file.type.startsWith("image")) {
      setFileType("image")
      setPreviewUrl(URL.createObjectURL(file))
    } else if (file.type.startsWith("video")) {
      setFileType("video")
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  
  const handleUpload = async () => {
    // if (!file) return alert("Please select a file!");
    const content = contentRef.current?.value || "";
    const formData = new FormData();
    formData.append("file", file);
    formData.append("content", content);

    try {
      const response = await axios.post("/api/stories", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (response.data.success) {
        // router.push("/home")
        // router.refresh()
        // setSidebar("Home");
        setStoryPost(false)
      }
    } catch (error: any) {
      console.log("error in createpost ", error);
    }
  };



  return (
    <div className=" absolute top-0 left-0 z-100 h-screen w-full bg-black/80 backdrop-blur-sm flex items-center justify-center">
      <X onClick={() => setStoryPost(false)} className="absolute top-5 right-5 font-bold cursor-pointer text-white" />
      <div className="max-w-[500px] w-full flex flex-col gap-2 ">
        <div className="bg-red-400">
          {mode === 'text' &&
            <textarea ref={contentRef} className=" h-[350px] w-full focus:outline-none p-2" />
          }
          {mode === 'file' && fileType === 'image' &&
            <img src={previewUrl} className="w-full  object-contain h-[350px]" alt="" />
          }
          {mode === 'file' && fileType === 'video' &&
            <video controls src={previewUrl} className="w-full  object-contain h-[350px]" />
          }
        </div>
        <div className="flex items-center gap-3 ">
          <button onClick={() => setMode('text')} className="bg-white flex items-center justify-center gap-2 text-black font-bold text-sm rounded-sm w-full p-3 cursor-pointer">
            <Text size={18} /> Text
          </button>
          <label className="bg-gray-600 flex items-center justify-center gap-2  font-bold text-sm rounded-sm w-full p-3 cursor-pointer text-center">
            <input onChange={(e) => { hanldeMedaiUpload(e); setMode("file") }} type="file" className="hidden" accept="image/*,video/*"/>
            <Upload size={18} /> Photo/Video
          </label>
        </div>
        <button onClick={handleUpload} className="bg-blue-500 flex items-center justify-center gap-2 font-bold text-sm rounded-sm w-full p-3 cursor-pointer">

          <Sparkle size={18} /> Create Story
        </button>
      </div>
    </div>
  );
};

export default StoryPost;
