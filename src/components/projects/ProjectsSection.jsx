import React from "react";
import { 
  Github, 
  ExternalLink, 
  Code2, 
  Database, 
  Layout, 
  Server,
  Terminal,
  Cpu
} from "lucide-react";

// داتا المشاريع مع صور حقيقية ورابط حسابك
const projects = [
  {
    title: "React Hub",
    description: "A powerful dashboard built with React and advanced canvas features.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop", // صورة كود
    tech: [Code2, Server, Database],
    link: "#",
    github: "https://github.com/MohammedEabbod"
  },
  {
    title: "Eco Dashboard",
    description: "Real-time data visualization platform for environmental metrics.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop", // صورة داشبورد
    tech: [Code2, Server, Layout],
    link: "#",
    github: "https://github.com/MohammedEabbod"
  },
  {
    title: "Task Master",
    description: "Collaborative project management tool with drag-and-drop interface.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2055&auto=format&fit=crop", // تصميم UI
    tech: [Code2, Layout],
    link: "#",
    github: "https://github.com/MohammedEabbod"
  },
  {
    title: "Dev Terminal",
    description: "Browser-based terminal emulator for remote server management.",
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=1974&auto=format&fit=crop", // شاشة تيرمنال
    tech: [Terminal, Server],
    link: "#",
    github: "https://github.com/MohammedEabbod"
  },
  {
    title: "AI Nexus",
    description: "Machine learning model integration platform for developers.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop", // ذكاء اصطناعي
    tech: [Cpu, Database, Server],
    link: "#",
    github: "https://github.com/MohammedEabbod"
  },
  {
    title: "Crypto Folio",
    description: "Cryptocurrency portfolio tracker with live market updates.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2032&auto=format&fit=crop", // كريبتو / بلوكشين
    tech: [Code2, Database],
    link: "#",
    github: "https://github.com/MohammedEabbod"
  },
  {
    title: "Cloud Manager",
    description: "Orchestrate your cloud infrastructure with a single click.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop", // شبكات / كلاود
    tech: [Server, Layout],
    link: "#",
    github: "https://github.com/MohammedEabbod"
  },
  {
    title: "Python Automation",
    description: "Suite of automation scripts for daily developer tasks.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop", // بايثون / كود
    tech: [Database, Terminal],
    link: "#",
    github: "https://github.com/MohammedEabbod"
  }
];

export default function ProjectsSection() {
  return (
    <div className="w-full bg-black py-20 px-4 md:px-8">
      
      {/* عنوان القسم */}
      <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16 tracking-wide">
        PROJECTS
      </h2>

      {/* الشبكة (Grid Layout) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="group relative rounded-2xl"
          >
            {/* تأثير التوهج القوي (Strong Glow):
              - blur-md: تغويش متوسط ليعطي إحساس النيون
              - opacity-0 -> opacity-100: يظهر عند الهوفر
            */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
            
            {/* محتوى الكارد */}
            <div className="relative h-full w-full bg-[#09090b] border border-white/10 rounded-2xl p-4 flex flex-col overflow-hidden group-hover:border-transparent transition-colors duration-300">
              
              {/* صورة المشروع */}
              <div className="relative overflow-hidden rounded-lg aspect-video mb-4 bg-gray-800">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                
                {/* طبقة شفافة تظهر فوق الصورة عند الهوفر */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 text-white backdrop-blur-sm transition-colors border border-white/10"
                  >
                    <Github size={20} />
                  </a>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 text-white backdrop-blur-sm transition-colors border border-white/10"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* العنوان والوصف */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                {project.description}
              </p>

              {/* أيقونات التقنيات */}
              <div className="mt-auto flex gap-3">
                {project.tech.map((Icon, i) => (
                  <Icon key={i} size={20} className="text-gray-500 group-hover:text-gray-300 transition-colors" />
                ))}
              </div>

            </div>
          </div>
        ))}
        
      </div>
    </div>
  );
}