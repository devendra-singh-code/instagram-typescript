"use client";

import axios from "axios";
import { createContext, ReactNode, useEffect, useState } from "react";

// Create context
const InstagramContext = createContext<any>(undefined);

// Create provider
const InstagramProvider = ({ children }: { children: ReactNode }) => {
  const [someState, setSomeState] = useState("");
  const [sidebar, setSidebar] = useState("Home");


  const [data, setData] = useState<any>([]);

  useEffect(() => {
    const response = async () => {
      const res = await axios.get("/api/home", { withCredentials: true });
      
      if(res.data.success){
        setData(res.data.data);
      }
    };
    response();
  }, []);

  const value = {
    sidebar,
    setSidebar,
    someState,
    setSomeState,
    data
  };

  return (
    <InstagramContext.Provider value={value}>
      {children}
    </InstagramContext.Provider>
  );
};

export { InstagramContext, InstagramProvider };
