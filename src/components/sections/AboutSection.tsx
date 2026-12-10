"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Code2, BrainCircuit } from "lucide-react";
import ProfileCard from "@/components/ui/ProfileCard";
import { SectionHeading, SakuraIcon } from "@/components/ui/DemonSlayerMotifs";

export default function AboutSection() {
  return (
    <section 
      id="about"
      className="w-full relative"
    >
      <SectionHeading eyebrow="About Me" title="About Me" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 xl:gap-12 items-stretch">
        {/* Card 1: About Me text */}
        <div className="lg:col-span-7 xl:col-span-8 relative bg-[#FFFBF5]/90 backdrop-blur-lg border border-[#D8B4A0] rounded-2xl p-5 sm:p-8 xl:p-10 hover:-translate-y-1.5 hover:border-[#BE2B46]/60 hover:shadow-[0_14px_35px_rgba(159,18,57,0.12)] transition-all duration-300 flex flex-col h-full shadow-[0_8px_28px_rgba(120,70,60,0.08)]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-[#FDE8EC] via-[#F9E2D2] to-[#FCE7F3] rounded-xl text-[#9F1239] border border-[#E5B8B0]">
                <Code2 size={24} />
              </div>
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#1E1216]">Who I Am</h4>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] italic text-[#9F1239]/85 bg-[#FDF0F2] border border-[#E5B8C2] px-3 py-1 rounded-full">
              <SakuraIcon className="w-3 h-3 text-[#C83E59] shrink-0" />
              &ldquo;Learning never exhausts the mind.&rdquo;
            </span>
          </div>
          
          <div className="space-y-4 text-[#4A353B] text-sm sm:text-base xl:text-[17px] font-normal leading-relaxed flex-grow">
            <p>
              I am an Information Science student and passionate full-stack developer specializing in the MERN stack, System Design, and Data Structures &amp; Algorithms. My mission is to architect digital experiences that are performant, scalable, and deeply accessible.
            </p>
            <p>
              As a 5x hackathon winner (securing 1st Prize at AIdeastorm &apos;26, 2nd Prize at LUMINIX&apos;26, and Best UI/UX for Luma with Team Saturn Rings at Build The AI For YOU 2026), Technical Team Lead for Web Development &amp; DevOps at Google Developers Club (GDG on Campus – CIT), PW Campus Ambassador, and active open source leader—serving as Project Admin at Open Source Connect India 2026 and contributor at Social Winter of Code (SWOC)—I love solving real-world challenges with applied AI and robust architecture.
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-8 pt-6 border-t border-[#E5C9BA]">
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl font-black text-[#1E1216]">5x</span>
                <span className="text-[10px] sm:text-xs font-mono text-[#9F1239] uppercase tracking-wider font-semibold">Hackathons Won</span>
              </div>
              <div className="flex flex-col border-l border-[#E5C9BA] pl-2 sm:pl-4">
                <span className="font-serif text-2xl sm:text-3xl font-black text-[#1E1216]">2+</span>
                <span className="text-[10px] sm:text-xs font-mono text-[#1B5E4A] uppercase tracking-wider font-semibold">Open Source Orgs</span>
              </div>
              <div className="flex flex-col border-l border-[#E5C9BA] pl-2 sm:pl-4">
                <span className="font-serif text-2xl sm:text-3xl font-black text-[#1E1216]">15+</span>
                <span className="text-[10px] sm:text-xs font-mono text-[#9F1239] uppercase tracking-wider font-semibold">Projects Built</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Photo */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col h-full items-center justify-center relative w-full py-2">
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
            innerGradient="linear-gradient(145deg, rgba(136, 19, 55, 0.35) 0%, rgba(27, 94, 74, 0.22) 50%, rgba(230, 184, 138, 0.3) 100%)"
          />
        </div>
      </div>
    </section>
  );
}
