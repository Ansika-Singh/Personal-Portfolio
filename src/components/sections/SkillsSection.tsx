"use client";
import React from "react";
import { Code, Database, Smartphone, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/ui/DemonSlayerMotifs";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Languages & Problem Solving (DSA)",
      icon: <Code size={20} />,
      color: "from-[#9F1239] to-[#E11D48] text-[#FFFBF5]",
      skills: [
        "Data Structures & Algorithms (DSA)", "LeetCode", "Problem Solving",
        "Java", "Python", "C", "JavaScript", "HTML5", "CSS3", "PHP"
      ],
    },
    {
      title: "Web & System Design",
      icon: <Database size={20} />,
      color: "from-[#1B5E4A] to-[#059669] text-[#FFFBF5]",
      skills: [
        "System Design", "Scalable Web Architecture", "REST APIs", "Model APIs",
        "MongoDB", "Express.js", "React.js", "Node.js", "Next.js", "FastAPI"
      ],
    },
    {
      title: "Mobile, AI & Design",
      icon: <Smartphone size={20} />,
      color: "from-[#BE123C] to-[#F48FB1] text-[#FFFBF5]",
      skills: [
        "LLMs", "RAG Systems", "Prompt Pipelines", "Agentic AI", "Gen AI", "AI / ML", "TensorFlow.js",
        "MediaPipe", "UI/UX Design", "Visual Design", "Content Writing"
      ],
    },
    {
      title: "Tools, Cloud & Competitive",
      icon: <Wrench size={20} />,
      color: "from-[#B45309] to-[#E6B88A] text-[#1E1216]",
      skills: [
        "LeetCode", "Git", "GitHub", "VS Code", "Postman", 
        "Vercel", "Render", "Docker", "Firebase", "IndexedDB",
        "Cloud Computing", "HackerRank"
      ],
    }
  ];

  return (
    <section 
      id="skills"
      className="w-full relative"
    >
      <SectionHeading eyebrow="My Skills" title="Technical Skills" dark />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        {skillCategories.map((category, index) => (
          <div 
            key={index} 
            className="bg-[#1F0D14]/88 backdrop-blur-lg border border-[#C83E59]/35 rounded-2xl p-5 sm:p-6 hover:-translate-y-1 hover:border-[#F48FB1]/60 hover:shadow-[0_12px_30px_rgba(225,29,72,0.2)] transition-all duration-300 group shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${category.color} border border-[#E6B88A]/35 shadow-sm shrink-0`}>
                {category.icon}
              </div>
              <h4 className="font-serif text-base sm:text-lg font-bold text-[#F8EDE3]">{category.title}</h4>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {category.skills.map((skill, i) => (
                <span 
                  key={i}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-mono text-[#EADBC8] bg-[#2B121B] border border-[#C83E59]/35 rounded-full hover:bg-[#9F1239]/50 hover:text-[#FFFBF5] hover:border-[#E6B88A]/60 transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
