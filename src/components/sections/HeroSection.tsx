"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { LeetCode } from "../ui/Icons";
import { HeroDemonSlayerBackdrop, SakuraIcon } from "../ui/DemonSlayerMotifs";

const GithubIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

const LinkedinIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero"
      className="relative w-full flex flex-col items-center justify-center pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 text-center overflow-hidden"
    >
      <HeroDemonSlayerBackdrop />

      {/* Japanese Flourish + Status Badge */}
      <div className="flex flex-col items-center gap-3 mb-5 sm:mb-7">
        <span className="text-[11px] sm:text-xs tracking-[0.35em] text-[#E6B88A]/90 font-medium select-none">
          — 夢を追い続ける —
        </span>
        <div className="flex items-center gap-2 bg-[#1D0B12]/85 backdrop-blur-lg border border-[#C83E59]/45 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full max-w-[95%] sm:max-w-none shadow-[0_0_20px_rgba(225,29,72,0.2)]">
          <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F48FB1] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-[#E11D48]"></span>
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#F8EDE3] truncate sm:overflow-visible">Available for Web &amp; AI/ML Opportunities</span>
        </div>
      </div>

      {/* Headlines */}
      <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-black text-[#FFFBF5] tracking-tight mb-3 sm:mb-4 px-2 drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
        Hi, I&apos;m Ansika{" "}
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E11D48] via-[#F48FB1] to-[#E6B88A]">
          Singh
        </span>
      </h1>
      <h2 className="text-sm sm:text-xl md:text-2xl font-bold text-[#FBCFE8] mb-5 sm:mb-7 max-w-3xl leading-snug px-3 flex items-center justify-center gap-2 flex-wrap">
        <SakuraIcon className="w-4 h-4 text-[#F48FB1] hidden sm:inline" />
        <span>Web Developer | UI/UX Designer | AI/ML Enthusiast | Cybersecurity Content Writer</span>
        <SakuraIcon className="w-4 h-4 text-[#F48FB1] hidden sm:inline" />
      </h2>

      {/* Summary */}
      <p className="text-[#EADBC8]/90 text-sm sm:text-base md:text-lg lg:text-xl font-normal leading-relaxed max-w-3xl mb-8 sm:mb-11 px-3">
        Information Science student at Cambridge Institute of Technology specializing in full-stack MERN development, System Design, DSA, and AI/ML. 5x Hackathon Winner (including 1st Prize at AIdeastorm &apos;26, 2nd Prize at LUMINIX&apos;26, &amp; Best UI/UX for Luma at Build The AI For YOU 2026), Technical Team Lead (Web Dev &amp; DevOps) at GDG on Campus CIT, PW Campus Ambassador, and Open Source Contributor.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 mb-9 sm:mb-12 w-full max-w-xs sm:max-w-none px-4 sm:px-0">
        <button 
          onClick={() => handleScroll("#projects")}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-[#9F1239] via-[#E11D48] to-[#BE123C] hover:from-[#BE123C] hover:to-[#F43F5E] border border-[#E6B88A]/50 text-[#FFFBF5] font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all shadow-[0_0_24px_rgba(225,29,72,0.45)] hover:shadow-[0_0_32px_rgba(244,143,177,0.6)] hover:-translate-y-1 text-sm sm:text-base"
        >
          <span>View Projects</span>
          <ArrowRight size={18} className="sm:w-5 sm:h-5" />
        </button>
        <button 
          onClick={() => handleScroll("#contact")}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#1D0B12]/80 backdrop-blur-lg border border-[#E6B88A]/45 hover:border-[#F48FB1] text-[#F8EDE3] font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all hover:-translate-y-1 hover:bg-[#2E111C] text-sm sm:text-base"
        >
          Contact Me
        </button>
      </div>

      {/* Social Dock */}
      <div className="flex items-center gap-4 sm:gap-6 bg-[#1A0910]/85 backdrop-blur-lg border border-[#C83E59]/40 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <a href="https://github.com/Ansika-Singh" target="_blank" rel="noopener noreferrer" className="text-[#EADBC8] hover:text-[#FFFBF5] transition-colors p-1" aria-label="GitHub">
          <GithubIcon size={20} />
        </a>
        <a href="https://www.linkedin.com/in/ansika-singh-992b22388" target="_blank" rel="noopener noreferrer" className="text-[#EADBC8] hover:text-[#F48FB1] transition-colors p-1" aria-label="LinkedIn">
          <LinkedinIcon size={20} />
        </a>
        <a href="https://leetcode.com/u/Ansika2694/" target="_blank" rel="noopener noreferrer" className="text-[#EADBC8] hover:text-[#E6B88A] transition-colors p-1" aria-label="LeetCode">
          <LeetCode size={20} />
        </a>
        <a href="mailto:ansikasingh2604@gmail.com" className="text-[#EADBC8] hover:text-[#FB7185] transition-colors p-1" aria-label="Email">
          <Mail size={20} />
        </a>
      </div>
    </section>
  );
}
