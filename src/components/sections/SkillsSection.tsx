"use client";
import React from "react";
import { motion } from "framer-motion";
import { Code, Database, Smartphone, Wrench } from "lucide-react";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Languages & Problem Solving (DSA)",
      icon: <Code size={20} />,
      color: "from-blue-500 to-cyan-500",
      skills: [
        "Data Structures & Algorithms (DSA)", "LeetCode", "Problem Solving",
        "Java", "Python", "C", "JavaScript", "HTML5", "CSS3", "PHP"
      ],
    },
    {
      title: "Web & System Design",
      icon: <Database size={20} />,
      color: "from-emerald-500 to-teal-500",
      skills: [
        "System Design", "Scalable Web Architecture", "REST APIs", "Model APIs",
        "MongoDB", "Express.js", "React.js", "Node.js", "Next.js", "FastAPI"
      ],
    },
    {
      title: "Mobile, AI & Design",
      icon: <Smartphone size={20} />,
      color: "from-pink-500 to-pink-500",
      skills: [
        "LLMs", "RAG Systems", "Prompt Pipelines", "Agentic AI", "Gen AI", "AI / ML", "TensorFlow.js",
        "MediaPipe", "UI/UX Design", "Visual Design", "Content Writing"
      ],
    },
    {
      title: "Tools, Cloud & Competitive",
      icon: <Wrench size={20} />,
      color: "from-orange-500 to-red-500",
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
      <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6 sm:mb-10 flex items-center gap-3">
        <span className="w-8 sm:w-12 h-[2px] bg-cyan-500"></span>
        Technical Skills
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {skillCategories.map((category, index) => (
          <div 
            key={index} 
            className="bg-zinc-900/60 backdrop-blur-lg border border-white/10 rounded-2xl p-4 sm:p-6 hover:-translate-y-1 hover:border-white/30 transition-all duration-300 group"
          >
            <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
              <div className={`p-2 rounded-lg bg-gradient-to-br ${category.color} text-white shadow-lg shrink-0`}>
                {category.icon}
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white">{category.title}</h4>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {category.skills.map((skill, i) => (
                <span 
                  key={i}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-mono text-zinc-300 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:text-white hover:border-cyan-500/50 transition-all cursor-default"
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
