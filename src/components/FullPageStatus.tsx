import { X } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const FullPageStatus = ({setFullScreen, story}: {setFullScreen: any, story: any}) => {
  return (
    <div className='absolute top-0 left-0 z-100 h-screen w-full bg-black/80 backdrop-blur-sm flex items-center justify-center '>
      <X onClick={() => setFullScreen(false)} className="absolute top-5 right-5 font-bold cursor-pointer z-100 text-white"/>
         {story?.image && (
                  <img
                    src={story.image}
                    className="w-full md:h-[90vh] h-full object-contain  "
                    alt=""
                  />
                )}
                  {story?.video && (
            <video
             onEnded={() => setFullScreen(false)}
            controls
            autoPlay
              src={story.video}
              className="w-full h-full   "
            />
          )}
         {story?.content && (
                 <p className='text-orange-500 font-bold'>{story.content}</p>
                )}
        
    </div>
  )
}

export default FullPageStatus
