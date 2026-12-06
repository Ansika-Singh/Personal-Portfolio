"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { LeetCode } from "../ui/Icons";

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
      className="relative w-full flex flex-col items-center justify-center pt-20 sm:pt-28 lg:pt-32 pb-8 sm:pb-14 text-center overflow-hidden"
    >
      {/* Background glowing orb in light pink, light skin, light blue */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] md:w-[820px] h-[320px] sm:h-[600px] md:h-[820px] bg-[radial-gradient(circle,rgba(249,168,212,0.28)_0%,rgba(253,216,192,0.24)_35%,rgba(125,211,252,0.24)_60%,transparent_75%)] -z-10 blur-3xl"></div>

      {/* Status Badge */}
      <div className="flex items-center gap-2 bg-[#FFFBF8]/85 backdrop-blur-lg border border-pink-200/80 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full mb-5 sm:mb-7 max-w-[95%] sm:max-w-none shadow-sm">
        <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-sky-500"></span>
        </span>
        <span className="text-xs sm:text-sm font-medium text-slate-700 truncate sm:overflow-visible">Available for Web &amp; AI/ML Opportunities</span>
      </div>

      {/* Headlines */}
      <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight mb-3 sm:mb-4 px-2">
        Hi, I&apos;m Ansika Singh
      </h1>
      <h2 className="text-base sm:text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-pink-500 to-rose-500 mb-5 sm:mb-7 max-w-3xl leading-snug px-3">
        Web Developer | UI/UX Designer | AI/ML Enthusiast | Cybersecurity Content Writer
      </h2>

      {/* Summary */}
      <p className="text-slate-600 text-sm sm:text-base md:text-lg lg:text-xl font-normal leading-relaxed max-w-3xl mb-7 sm:mb-10 px-3">
        Information Science student at Cambridge Institute of Technology specializing in full-stack MERN development, System Design, DSA, and AI/ML. 5x Hackathon Winner (including 1st Prize at AIdeastorm &apos;26, 2nd Prize at LUMINIX&apos;26, &amp; Best UI/UX for Luma at Build The AI For YOU 2026), Technical Team Lead (Web Dev &amp; DevOps) at GDG on Campus CIT, PW Campus Ambassador, and Open Source Contributor.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 mb-8 sm:mb-12 w-full max-w-xs sm:max-w-none px-4 sm:px-0">
        <button 
          onClick={() => handleScroll("#projects")}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-[#F9A8D4] via-[#FCD5C5] to-[#7DD3FC] hover:from-[#F472B6] hover:to-[#38BDF8] text-slate-900 font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all shadow-[0_8px_24px_rgba(244,114,182,0.28)] hover:shadow-[0_12px_28px_rgba(56,189,248,0.32)] hover:-translate-y-1 text-sm sm:text-base"
        >
          <span>View Projects</span>
          <ArrowRight size={18} className="sm:w-5 sm:h-5" />
        </button>
        <button 
          onClick={() => handleScroll("#contact")}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#FFFBF8]/90 backdrop-blur-lg border border-sky-200 hover:border-pink-300 text-slate-800 font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all hover:-translate-y-1 hover:bg-pink-50/70 shadow-sm text-sm sm:text-base"
        >
          Contact Me
        </button>
      </div>

      {/* Social Dock */}
      <div className="flex items-center gap-4 sm:gap-6 bg-[#FFFBF8]/90 backdrop-blur-lg border border-pink-200/80 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full shadow-[0_8px_24px_rgba(219,154,154,0.16)]">
        <a href="https://github.com/Ansika-Singh" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-900 transition-colors p-1" aria-label="GitHub">
          <GithubIcon size={20} />
        </a>
        <a href="https://www.linkedin.com/in/ansika-singh-992b22388" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-[#0A66C2] transition-colors p-1" aria-label="LinkedIn">
          <LinkedinIcon size={20} />
        </a>
        <a href="https://leetcode.com/u/Ansika2694/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-[#EA580C] transition-colors p-1" aria-label="LeetCode">
          <LeetCode size={20} />
        </a>
        <a href="mailto:ansikasingh2604@gmail.com" className="text-slate-600 hover:text-sky-600 transition-colors p-1" aria-label="Email">
          <Mail size={20} />
        </a>
      </div>
    </section>
  );
}
