"use client";

import Sidebar from "./_sidebar/page";

export default function homeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex items-center justify-center">
      <div className="flex w-[1350px] justify-between ">
        <div>
          <Sidebar />
        </div>
        {children}
      </div>
    </div>
  );
}
