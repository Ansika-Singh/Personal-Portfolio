"use client";
import React from "react";
import { motion } from "framer-motion";
import { Code, Database, Smartphone, Wrench } from "lucide-react";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Languages & Problem Solving (DSA)",
      icon: <Code size={20} />,
      color: "from-sky-300 to-blue-400 text-slate-900",
      skills: [
        "Data Structures & Algorithms (DSA)", "LeetCode", "Problem Solving",
        "Java", "Python", "C", "JavaScript", "HTML5", "CSS3", "PHP"
      ],
    },
    {
      title: "Web & System Design",
      icon: <Database size={20} />,
      color: "from-[#F9C6AC] to-[#F4A6B8] text-slate-900",
      skills: [
        "System Design", "Scalable Web Architecture", "REST APIs", "Model APIs",
        "MongoDB", "Express.js", "React.js", "Node.js", "Next.js", "FastAPI"
      ],
    },
    {
      title: "Mobile, AI & Design",
      icon: <Smartphone size={20} />,
      color: "from-pink-300 to-rose-400 text-slate-900",
      skills: [
        "LLMs", "RAG Systems", "Prompt Pipelines", "Agentic AI", "Gen AI", "AI / ML", "TensorFlow.js",
        "MediaPipe", "UI/UX Design", "Visual Design", "Content Writing"
      ],
    },
    {
      title: "Tools, Cloud & Competitive",
      icon: <Wrench size={20} />,
      color: "from-sky-200 via-[#FCE1D2] to-pink-300 text-slate-900",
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
      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-6 sm:mb-10 flex items-center gap-3">
        <span className="w-8 sm:w-12 h-[2px] bg-gradient-to-r from-pink-400 via-[#F4C2A6] to-sky-400"></span>
        Technical Skills
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {skillCategories.map((category, index) => (
          <div 
            key={index} 
            className="bg-[#FFFBF8]/85 backdrop-blur-lg border border-pink-200/75 rounded-2xl p-5 sm:p-6 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_12px_30px_rgba(125,211,252,0.18)] transition-all duration-300 group shadow-[0_6px_24px_rgba(219,154,154,0.1)]"
          >
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${category.color} shadow-sm shrink-0`}>
                {category.icon}
              </div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900">{category.title}</h4>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {category.skills.map((skill, i) => (
                <span 
                  key={i}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-mono text-slate-700 bg-[#FFF3EE] border border-pink-200/70 rounded-full hover:bg-sky-50 hover:text-sky-800 hover:border-sky-300 transition-all cursor-default"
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
