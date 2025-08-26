"use client";
import { InstagramContext } from "@/instagramContext/InstgramContext";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import toast from "react-hot-toast";

const EditProfile = () => {
  const { data } = useContext(InstagramContext);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file!");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("/api/userAvatar", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (response.data.success) {
        toast("Profile photo update successfully");
        router.refresh();
      }

      console.log("Upload Profile Image Success:", response.data);
    } catch (error: any) {
      // console.error("Error in createpost page:", error.response?.data || error.message);
      console.log("error in createpost ", error);
    }
  };

  return (
    <div className="w-full h-full px-4 py-6">
      <div className="flex items-start justify-center w-full h-full">
        <div className="flex flex-col gap-6 justify-start p-6 md:p-10 w-full max-w-[980px]">
          <p className="font-bold text-xl dark:text-white">Edit Profile</p>

          {/* Profile Image + Buttons */}
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 dark:bg-[#1f1f1f] rounded-2xl px-6 py-6 shadow-md w-full">
            {/* Profile Image & Info */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <div className="h-20 w-20 rounded-full border border-gray-600 overflow-hidden dark:bg-gray-800 flex items-center justify-center">
                {preview ? (
                  <img
                    src={preview}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />
                ) : data?.profilePicture ? (
                  <img
                    src={data.profilePicture}
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  // Optional fallback if profilePicture is empty/missing
                  <div className="text-sm text-gray-500">No image</div>
                )}
              </div>

              <div className="text-center sm:text-left">
                <p className="font-semibold text-lg darsk:text-white">
                  @_{data.username}
                </p>
                <p className="text-sm dark:text-gray-400  font-semibold text-gray-600">{data.fullName}</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 transition-all text-white font-medium rounded-md px-4 py-2 text-center w-full sm:w-auto">
                Change Photo
                <input
                  type="file"
                  name="avatar"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
              <button
                onClick={handleUpload}
                className="bg-green-600 hover:bg-green-700 transition-all text-white font-medium rounded-md px-4 py-2 w-full sm:w-auto"
              >
                Submit
              </button>
            </div>
          </div>

          {/* Full Name */}
          <div className="border border-gray-800 rounded-xl p-4 w-full">
            <label className="block text-sm font-semibold mb-2 dark:text-white">
              Full Name
            </label>
            <input
              type="text"
              className="w-full bg-transparent border-b border-gray-700 p-2 text-sm focus:outline-none focus:border-blue-500 dark:text-white"
              placeholder="Enter your full name"
            />
          </div>

          {/* Bio */}
          <div className="border border-gray-800 rounded-xl p-4 w-full">
            <label className="block text-sm font-semibold mb-2 dark:text-white">
              Bio
            </label>
            <input
              type="text"
              className="w-full   bg-transparent border-b border-gray-700 p-2 text-sm focus:outline-none focus:border-blue-500 dark:text-white"
              placeholder="Bio"
            />
          </div>

          {/* Info */}
          <p className="text-xs dark:text-gray-300">
            Certain profile info, such as your name, bio and links, is visible
            to everyone.
          </p>

          {/* Submit Button */}
          <div className="text-center md:text-right w-full mb-5">
            <button className="rounded-lg font-semibold bg-blue-800 hover:bg-blue-700 text-white px-10 py-2 transition text-sm w-full md:w-auto">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
