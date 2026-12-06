"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Code2, BrainCircuit } from "lucide-react";
import ProfileCard from "@/components/ui/ProfileCard";

export default function AboutSection() {
  return (
    <section 
      id="about"
      className="w-full relative"
    >
      <h3 className="text-3xl font-black text-white tracking-tight mb-10 flex items-center gap-3">
        <span className="w-12 h-[2px] bg-cyan-500"></span>
        About Me
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Card 1: About Me text */}
        <div className="bg-zinc-900/60 backdrop-blur-lg border border-white/10 rounded-2xl p-5 sm:p-8 hover:-translate-y-1.5 hover:border-cyan-500/40 hover:shadow-cyan-500/10 hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400">
              <Code2 size={24} />
            </div>
            <h4 className="text-xl font-bold text-white">Who I Am</h4>
          </div>
          
          <div className="space-y-4 text-zinc-400 text-sm sm:text-base font-normal leading-relaxed flex-grow">
            <p>
              I am an Information Science student and passionate full-stack developer specializing in the MERN stack, System Design, and Data Structures & Algorithms. My mission is to architect digital experiences that are performant, scalable, and deeply accessible.
            </p>
            <p>
              As a 5x hackathon winner (securing 1st Prize at AIdeastorm '26, 2nd Prize at LUMINIX'26, and Best UI/UX for Luma with Team Saturn Rings at Build The AI For YOU 2026), Technical Team Lead for Web Development &amp; DevOps at Google Developers Club (GDG on Campus – CIT), PW Campus Ambassador, and active open source leader—serving as Project Admin at Open Source Connect India 2026 and contributor at Social Winter of Code (SWOC)—I love solving real-world challenges with applied AI and robust architecture.
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-8 pt-6 border-t border-white/5">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-white">5x</span>
                <span className="text-[10px] sm:text-xs font-mono text-cyan-400 uppercase tracking-wider">Hackathons Won</span>
              </div>
              <div className="flex flex-col border-l border-white/10 pl-2 sm:pl-4">
                <span className="text-2xl sm:text-3xl font-black text-white">2+</span>
                <span className="text-[10px] sm:text-xs font-mono text-cyan-400 uppercase tracking-wider">Open Source Orgs</span>
              </div>
              <div className="flex flex-col border-l border-white/10 pl-2 sm:pl-4">
                <span className="text-2xl sm:text-3xl font-black text-white">15+</span>
                <span className="text-[10px] sm:text-xs font-mono text-cyan-400 uppercase tracking-wider">Projects Built</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Photo */}
        <div className="flex flex-col h-full items-center justify-center relative w-full py-2">
          <ProfileCard
            name="Ansika Singh"
            title="Software Engineer"
            handle="Ansika-Singh"
            status="Online"
            contactText="Contact Me"
            avatarUrl="/profile.jpg"
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() => {
              const contactSection = document.getElementById("contact");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            behindGlowEnabled={false}
            innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
          />
        </div>
      </div>
    </section>
  );
}
