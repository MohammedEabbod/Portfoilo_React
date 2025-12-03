import React from "react";
import { 
  Github, 
  Figma, 
  Code2, 
  Server, 
  Database, 
  Box, 
  Wind 
} from "lucide-react";

// الداتا مع الألوان
const technologies = [
  { name: "React", icon: Code2, color: "hover:text-[#61DAFB] hover:drop-shadow-[0_0_15px_rgba(97,218,251,0.8)]" },
  { name: "Node.js", icon: Server, color: "hover:text-[#339933] hover:drop-shadow-[0_0_15px_rgba(51,153,51,0.8)]" },
  { name: "Tailwind", icon: Wind, color: "hover:text-[#38B2AC] hover:drop-shadow-[0_0_15px_rgba(56,178,172,0.8)]" },
  { name: "Python", icon: Database, color: "hover:text-[#3776AB] hover:drop-shadow-[0_0_15px_rgba(55,118,171,0.8)]" },
  { name: "Docker", icon: Box, color: "hover:text-[#2496ED] hover:drop-shadow-[0_0_15px_rgba(36,150,237,0.8)]" },
  { name: "Figma", icon: Figma, color: "hover:text-[#F24E1E] hover:drop-shadow-[0_0_15px_rgba(242,78,30,0.8)]" },
  { name: "Github", icon: Github, color: "hover:text-white hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" },
];

export default function TechStackMarquee() {
  return (
    <div className="w-full bg-black py-24 flex flex-col items-center justify-center overflow-hidden">
      
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-16 text-center text-white">
        TECH STACK
      </h2>

      
      <div className="w-full max-w-5xl mx-auto px-4 md:px-8">
        
        <div 
          className="group relative flex gap-8 overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]"
        >
          <ul className="flex shrink-0 min-w-full items-center justify-around gap-8 animate-infinite-scroll group-hover:[animation-play-state:paused]">
            {technologies.map((tech, index) => (
              <li key={`list-1-${index}`} className="group/item flex flex-col items-center gap-3 cursor-pointer mx-4">
              
                <div className={`transition-all duration-300 text-neutral-500 ${tech.color}`}>
                  <tech.icon size={50} strokeWidth={1.5} />
                </div>
                <span className="text-sm font-medium text-white opacity-0 group-hover/item:opacity-100 transition-opacity translate-y-2 group-hover/item:translate-y-0 duration-300">
                  {tech.name}
                </span>
              </li>
            ))}
          </ul>

          <ul className="flex shrink-0 min-w-full items-center justify-around gap-8 animate-infinite-scroll group-hover:[animation-play-state:paused]" aria-hidden="true">
            {technologies.map((tech, index) => (
              <li key={`list-2-${index}`} className="group/item flex flex-col items-center gap-3 cursor-pointer mx-4">
                <div className={`transition-all duration-300 text-neutral-500 ${tech.color}`}>
                  <tech.icon size={50} strokeWidth={1.5} />
                </div>
                <span className="text-sm font-medium text-white opacity-0 group-hover/item:opacity-100 transition-opacity translate-y-2 group-hover/item:translate-y-0 duration-300">
                  {tech.name}
                </span>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </div>
  );
}