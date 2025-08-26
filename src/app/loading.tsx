import Image from "next/image";
import { assets } from "../../assets/assets";


export default function Loading(){
    return (
          <>
          <div className="absolute top-0 left-0 border-0 right-0 bg-white dark:bg-black z-100">

             <div className="  h-screen w-full flex items-center justify-center">
               <Image src={assets.logo2} width={100} height={100} alt="" />
               <div className=" absolute bottom-5 flex flex-col items-center ">
                 <div className="flex gap-2 items-center">
                   <Image src={assets.meta} width={50} height={50} alt="loading logo" />
                   <p>Meta</p>
                 </div>
          </div>
               </div>
             </div>
           </>
    )
}