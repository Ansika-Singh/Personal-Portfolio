"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/ui/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import GameSection from "@/components/sections/GameSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import GithubContributionsSection from "@/components/sections/GithubContributionsSection";
import HonorsAwardsSection from "@/components/sections/HonorsAwardsSection";
import AchievementsGallery from "@/components/sections/AchievementsGallery";
import PersonalGallerySection from "@/components/sections/PersonalGallerySection";
import ContactSection from "@/components/sections/ContactSection";
import IntroAnimation from "@/components/ui/IntroAnimation";

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    if (!introFinished) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [introFinished]);

  return (
    <main className="relative w-full min-h-screen bg-gradient-to-br from-[#FFF7F2] via-[#FDF2F8] to-[#EEF8FF] text-slate-700 font-sans selection:bg-pink-200/70 selection:text-slate-900 overflow-x-clip">
      {/* Subtle pastel ambient backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[42vw] h-[42vw] min-w-[260px] min-h-[260px] rounded-full bg-pink-200/45 blur-3xl"></div>
        <div className="absolute top-1/3 -right-24 w-[40vw] h-[40vw] min-w-[260px] min-h-[260px] rounded-full bg-sky-200/45 blur-3xl"></div>
        <div className="absolute -bottom-24 left-1/4 w-[45vw] h-[45vw] min-w-[260px] min-h-[260px] rounded-full bg-[#FDE4D2]/60 blur-3xl"></div>
      </div>

      <AnimatePresence>
        {!introFinished && (
          <motion.div 
            key="intro"
            exit={{ opacity: 0 }} 
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50"
          >
            <IntroAnimation onComplete={() => setIntroFinished(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`w-full transition-opacity duration-1000 ${introFinished ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <Navbar />
        
        {/* Main Layout Container with responsive width across phone, tablet, laptop, desktop */}
        <div className="flex flex-col space-y-14 sm:space-y-20 lg:space-y-24 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-10 sm:py-16 lg:py-20 relative z-10 overflow-x-clip">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <GameSection />
          <ExperienceSection />
          <GithubContributionsSection />
          <HonorsAwardsSection />
          <AchievementsGallery />
          <PersonalGallerySection />
          <ContactSection />
        </div>
      </div>
    </main>
  );
}
