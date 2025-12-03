import React from "react";
import { Github, Linkedin, Twitter, Sparkles } from "lucide-react";
import { GlareCard } from "../ui/glare-card";
import photo from "../../assets/Myphoto.jpg";

export default function AboutAndFooter() {
  return (
    <div className="w-full bg-black overflow-hidden relative">
      
      {/* ==================== ABOUT ME SECTION ==================== */}
      <section className="w-full max-w-6xl mx-auto px-6 py-50 md:py-50">
        
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-20 tracking-wide">
          ABOUT ME
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* النصوص */}
          <div className="space-y-6 text-center md:text-left order-2 md:order-1">
            <p className="text-gray-400 text-lg leading-relaxed">
              I am a passionate software engineer with a strong focus on building scalable and beautiful web applications. My journey started with a curiosity for how things work, which led me to master modern technologies like React, Node.js, and Cloud Computing.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
             I'm a Frontend Developer and a Computer Science student at AUIB. I enjoy creating modern and responsive web interfaces with a focus on clean design and smooth user experience. I work mainly with React, Svelte, and TailwindCSS, and I'm always exploring new tools to improve my skills. If you'd like to reach me, you can contact me at +964 770 468 1630.
            </p>
          </div>

          {/* الصورة والخلفية المتحركة */}
          <div className="relative order-1 md:order-2 flex justify-center">
            
            {/* --- التعديل هنا: إضافة animate-pulse --- */}
            {/* الخلفية الضبابية المتحركة */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] bg-gradient-to-tr from-cyan-500 via-purple-500 to-pink-500 rounded-full blur-[80px] opacity-50 animate-pulse transition-transform duration-[3000ms]" />

            {/* الصورة الشخصية */}
            
            <GlareCard className="flex flex-col items-center justify-center relative">
              <img 
                src={photo} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </GlareCard>
          </div>

        </div>
      </section>

      {/* ==================== FOOTER SECTION ==================== */}
      <footer className="w-full border-t border-white/5 bg-black pt-12 pb-8 flex flex-col items-center gap-8 relative">
        
        {/* أيقونات التواصل الاجتماعي */}
        <div className="flex items-center gap-8">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group">
            <div className="p-3 bg-white/5 rounded-full text-gray-400 transition-all duration-300 group-hover:text-[#0077b5] group-hover:bg-[#0077b5]/10 group-hover:drop-shadow-[0_0_10px_rgba(0,119,181,0.5)]">
              <Linkedin size={24} />
            </div>
          </a>
          <a href="https://github.com/MohammedEabbod" target="_blank" rel="noopener noreferrer" className="group">
            <div className="p-3 bg-white/5 rounded-full text-gray-400 transition-all duration-300 group-hover:text-white group-hover:bg-white/10 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
              <Github size={24} />
            </div>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="group">
            <div className="p-3 bg-white/5 rounded-full text-gray-400 transition-all duration-300 group-hover:text-[#1DA1F2] group-hover:bg-[#1DA1F2]/10 group-hover:drop-shadow-[0_0_10px_rgba(29,161,242,0.5)]">
              <Twitter size={24} />
            </div>
          </a>
        </div>

        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Mohammed Eabbod. All rights reserved.
        </p>
      </footer>
    </div>
  );
}