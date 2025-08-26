"use client";
import Main from "@/components/Main";
import { InstagramContext } from "@/instagramContext/InstgramContext";
import axios from "axios";
import { useContext, useEffect, useState } from "react";

export default function HomePage() {

  const [data, setData] = useState<any>([]);

  useEffect(() => {
    const response = async () => {
      const res = await axios.get("/api/home", { withCredentials: true });
      // console.log(res.data.data)
      const data = res.data.data;
      setData(data);
    };
    response();
  }, []);
  
  return (
    <>
    <Main/>
    </>
  );
}
