"use client"
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

const Search = () => {
  const [search, setSearch] = useState("")
  const [data, setData] = useState<any[]>([])

  const handleSearch = async (e: any) => {
    e.preventDefault()
    if (!search) {
      toast.error("plz filled the search input")
    }
    try {
      const response = await axios.post('/api/search', { search }, { withCredentials: true })
      if (response.data.success) {
        setData(response.data.data)
      }
      console.log(response)
    } catch (error) {
      console.log("error in search page ", error)
    }
  }

  return (
    <div className=" w-full h-full ">
      <div className="flex items-start justify-center w-full h-full">
        <div className="flex flex-col w-full max-w-[980px] items-center justify-start md:p-10 py-10 px-2">
          <form onSubmit={handleSearch} className="border border-gray-800 rounded-xl p-4 w-full flex gap-2 mb-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent border-b border-gray-700 p-2 text-sm focus:outline-none focus:border-blue-500"
              placeholder="Search here"
            />
            <button
              type="submit"
              className="rounded-lg font-semibold text-white bg-blue-800 hover:bg-blue-700 px-10 py-2 transition text-sm"
            >
              Search
            </button>
          </form>

          {data?.map((user) => (
            <div key={user._id} className="border border-gray-800 rounded-xl p-4 w-full flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">

                <div className="h-12 w-12 rounded-full border-2 border-gray-500 overflow-hidden">
                  {user?.profilePicture ? (
                    <Image
                      src={user.profilePicture}
                      alt="Profile Picture"
                      width={50}
                      height={50}
                      className="w-full h-full object-fill rounded-full"
                    />
                  ) : (
                    // Optional fallback (default image or empty div)
                    <div className="w-full h-full bg-gray-300 rounded-full" />
                  )}
                </div>

                <p><Link href={`/home/profile/${user._id}`}> {user.fullName} </Link></p>
              </div>
              <button className="rounded-lg font-semibold bg-blue-800 hover:bg-blue-700 px-10 py-2 transition text-sm">Follow</button>
            </div>
          ))
          }
        </div>
      </div>
    </div>
  );
};

export default Search;
