"use client";
import { FaCloudUploadAlt, FaPhotoVideo, FaRegSmile } from "react-icons/fa";
import { useContext, useRef, useState } from "react";
import axios from "axios";
import { InstagramContext } from "@/instagramContext/InstgramContext";
import { useRouter } from "next/navigation";

const CreatePost = () => {
  const { setSidebar } = useContext(InstagramContext);
  const [file, setFile] = useState<any>(null);
  // const captionRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileType, setFileType] = useState("");
  const router = useRouter()


const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  if (e.target.files && e.target.files[0]) {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    const url = URL.createObjectURL(selectedFile);
    setPreview(url);

    if (selectedFile.type.startsWith("image/")) {
      setFileType("image");
    } else if (selectedFile.type.startsWith("video/")) {
      setFileType("video");
    } else {
      setFileType("");
    }
  }
};

  const handleUpload = async () => {
    // if (!file) return alert("Please select a file!");
    const caption = captionRef.current?.value || "";
    const formData = new FormData();
    formData.append("file", file);
    formData.append("caption", caption);

    try {
      const response = await axios.post("/api/uploads", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (response.data.success) {
        router.push("/home")
        setSidebar("Home");
      }
    } catch (error: any) {
      console.log("error in createpost ", error);
    }
  };

const [activeTab, setActiveTab] = useState("text"); // "text" | "media"
  // const [preview, setPreview] = useState(null);
  // const [fileType, setFileType] = useState("");
  // const [file, setFile] = useState(null);
  const captionRef = useRef<HTMLTextAreaElement>(null);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 dark:bg-black p-4">
      <div className="w-full max-w-xl bg-white dark:bg-gray-900 rounded-2xl shadow-md p-4 flex flex-col gap-4">
        {/* Top Section */}
        <div className="flex gap-3 ">
          {/* Profile pic */}
          <img
            src="https://i.pravatar.cc/50"
            alt="profile"
            className="w-12 h-12 rounded-full"
          />

          {/* Input Area */}
          <div className="flex-1 flex flex-col h-full">
            <textarea
              ref={captionRef}
              placeholder="What’s happening?"
              className="w-full bg-transparent h-full resize-none text-lg outline-none dark:text-white placeholder-gray-500"
            />

            {/* Preview (if any) */}
            {preview && (
              <div className="mt-3 rounded-xl overflow-hidden border border-gray-300 dark:border-gray-700">
                {fileType === "image" ? (
                  <img
                    src={preview}
                    alt="preview"
                    className="w-full object-cover"
                  />
                ) : fileType === "video" ? (
                  <video src={preview} controls className="w-full object-cover" />
                ) : null}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between border-t pt-3 dark:border-gray-700">
          <div className="flex items-center gap-4 text-blue-500">
            <label className="cursor-pointer flex items-center gap-1">
              <FaPhotoVideo size={20} />
              <input
                type="file"
                className="hidden"
                onChange={handleFileChange}
                accept="image/*,video/*"
              />
            </label>
            <FaRegSmile size={20} className="cursor-pointer" />
          </div>
          <button
            onClick={handleUpload}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-full font-semibold transition-all"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
