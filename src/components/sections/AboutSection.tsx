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
      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-6 sm:mb-10 flex items-center gap-3">
        <span className="w-8 sm:w-12 h-[2px] bg-gradient-to-r from-pink-400 via-[#F4C2A6] to-sky-400"></span>
        About Me
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Card 1: About Me text */}
        <div className="lg:col-span-7 bg-[#FFFBF8]/85 backdrop-blur-lg border border-pink-200/75 rounded-2xl p-5 sm:p-8 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-[0_14px_35px_rgba(125,211,252,0.18)] transition-all duration-300 flex flex-col h-full shadow-[0_8px_28px_rgba(219,154,154,0.12)]">
          <div className="flex items-center gap-3 mb-5 sm:mb-6">
            <div className="p-3 bg-gradient-to-br from-pink-100 via-[#FDE4D2] to-sky-100 rounded-xl text-sky-600 border border-pink-200/60">
              <Code2 size={24} />
            </div>
            <h4 className="text-xl font-bold text-slate-900">Who I Am</h4>
          </div>
          
          <div className="space-y-4 text-slate-600 text-sm sm:text-base font-normal leading-relaxed flex-grow">
            <p>
              I am an Information Science student and passionate full-stack developer specializing in the MERN stack, System Design, and Data Structures &amp; Algorithms. My mission is to architect digital experiences that are performant, scalable, and deeply accessible.
            </p>
            <p>
              As a 5x hackathon winner (securing 1st Prize at AIdeastorm &apos;26, 2nd Prize at LUMINIX&apos;26, and Best UI/UX for Luma with Team Saturn Rings at Build The AI For YOU 2026), Technical Team Lead for Web Development &amp; DevOps at Google Developers Club (GDG on Campus – CIT), PW Campus Ambassador, and active open source leader—serving as Project Admin at Open Source Connect India 2026 and contributor at Social Winter of Code (SWOC)—I love solving real-world challenges with applied AI and robust architecture.
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-8 pt-6 border-t border-pink-200/60">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-slate-900">5x</span>
                <span className="text-[10px] sm:text-xs font-mono text-sky-600 uppercase tracking-wider font-semibold">Hackathons Won</span>
              </div>
              <div className="flex flex-col border-l border-pink-200/70 pl-2 sm:pl-4">
                <span className="text-2xl sm:text-3xl font-black text-slate-900">2+</span>
                <span className="text-[10px] sm:text-xs font-mono text-pink-600 uppercase tracking-wider font-semibold">Open Source Orgs</span>
              </div>
              <div className="flex flex-col border-l border-pink-200/70 pl-2 sm:pl-4">
                <span className="text-2xl sm:text-3xl font-black text-slate-900">15+</span>
                <span className="text-[10px] sm:text-xs font-mono text-sky-600 uppercase tracking-wider font-semibold">Projects Built</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Photo */}
        <div className="lg:col-span-5 flex flex-col h-full items-center justify-center relative w-full py-2">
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
            innerGradient="linear-gradient(145deg, rgba(251, 207, 232, 0.45) 0%, rgba(253, 224, 208, 0.35) 50%, rgba(186, 230, 253, 0.45) 100%)"
          />
        </div>
      </div>
    </section>
  );
}
