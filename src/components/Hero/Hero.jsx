import React from 'react'
import { WavyBackground } from "../ui/wavy-background";
import Text from '../textmotion/text'
function Hero() {
  return (
   <>    
    <WavyBackground className="max-w-4xl mx-auto pb-40 mt-20 md:mt-16 lg:mt-32 px-4 sm:px-6 lg:px-8 ">
      <p className="text-2xl md:text-4xl lg:text-7xl text-white font-bold inter-var text-center">
        <Text />
      </p>
      <p className="text-base md:text-lg mt-8 text-white font-normal inter-var text-center">
        <button className="relative inline-flex h-12 overflow-hidden rounded-xl p-[1px]  focus:outline-none ring-1 ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
         <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-xl 
             bg-black/20 backdrop-blur-md 
             px-3 py-1 text-sm font-medium text-white">
            Border Magic
             </span>
        </button>

      </p>
    </WavyBackground>

    
</>
  )
}

export default Hero