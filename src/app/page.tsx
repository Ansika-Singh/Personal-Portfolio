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
import { BrushDivider, SeigaihaPattern } from "@/components/ui/DemonSlayerMotifs";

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
    <main className="relative w-full min-h-screen bg-[#F6EDE2] text-[#1E1216] font-sans selection:bg-[#E11D48]/20 selection:text-[#881337] overflow-x-clip">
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

      {introFinished && <Navbar />}

      <div className={`w-full transition-opacity duration-1000 ${introFinished ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        {/* Band 1: Hero — Dark Crimson Moon, Sakura & Nezuko-inspired Character */}
        <div className="relative w-full bg-[#12070B] text-[#F8EDE3] overflow-x-clip">
          {/* Desktop / Tablet full-bleed right character + left sakura sky */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {/* Subtle top-left sakura blossom canopy from crimson-moon sky */}
            <img
              src="/images/hero-moon-sky.jpg"
              alt=""
              className="hidden md:block absolute top-0 left-0 w-[44%] h-[65%] object-cover object-left-top opacity-35"
              style={{
                maskImage: "radial-gradient(ellipse at top left, black 20%, transparent 72%)",
                WebkitMaskImage: "radial-gradient(ellipse at top left, black 20%, transparent 72%)",
              }}
            />
            {/* Right-side Nezuko-style character & Crimson Moon */}
            <div className="hidden md:block absolute inset-y-0 right-0 w-[62%] lg:w-[58%]">
              <img
                src="/images/hero-nezuko.jpg"
                alt=""
                className="w-full h-full object-cover object-center opacity-95"
              />
              {/* Seamless vignette blends into dark left sky & bottom wave */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#12070B] via-[#12070B]/65 via-30% to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12070B] via-transparent via-20% to-[#12070B]/45" />
            </div>
          </div>

          <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
            <HeroSection />
          </div>
          <div className="relative z-10">
            <BrushDivider toDark={false} />
          </div>
        </div>

        {/* Band 2: About Me — Warm Washi Parchment */}
        <div className="relative w-full bg-[#F6EDE2] text-[#1E1216] py-12 sm:py-16 lg:py-20 overflow-x-clip">
          <div className="w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
            <AboutSection />
          </div>
        </div>

        {/* Band 3: Technical Skills — Dark Crimson & Seigaiha Night */}
        <div className="relative w-full bg-[#140A0E] text-[#F8EDE3] overflow-x-clip">
          <BrushDivider toDark={true} />
          <div className="relative w-full py-12 sm:py-16 lg:py-20">
            <SeigaihaPattern id="skills-seigaiha" opacity={0.14} />
            <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
              <SkillsSection />
            </div>
          </div>
          <BrushDivider toDark={false} />
        </div>

        {/* Band 4: Featured Projects & Games — Warm Washi Parchment */}
        <div className="relative w-full bg-[#F6EDE2] text-[#1E1216] py-12 sm:py-16 lg:py-20 overflow-x-clip">
          <div className="flex flex-col space-y-14 sm:space-y-20 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
            <ProjectsSection />
            <GameSection />
          </div>
        </div>

        {/* Band 5: Experience Trajectory — Dark Crimson Night with Sticky Flashcards */}
        <div className="relative w-full bg-gradient-to-b from-[#140A0E] via-[#240C15] to-[#140A0E] text-[#F8EDE3] overflow-x-clip">
          <BrushDivider toDark={true} />
          <div className="relative w-full py-10 sm:py-14 lg:py-16 overflow-x-clip">
            <SeigaihaPattern id="exp-seigaiha" opacity={0.12} />
            <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 overflow-x-clip">
              <ExperienceSection />
            </div>
          </div>
          <BrushDivider toDark={false} />
        </div>

        {/* Band 6: Contributions, Honors, Certifications, Personal Gallery — Warm Washi Parchment */}
        <div className="relative w-full bg-[#F6EDE2] text-[#1E1216] py-12 sm:py-16 lg:py-20 overflow-x-clip">
          <div className="flex flex-col space-y-14 sm:space-y-20 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
            <GithubContributionsSection />
            <HonorsAwardsSection />
            <AchievementsGallery />
            <PersonalGallerySection />
          </div>
        </div>

        {/* Band 7: Contact & Footer — Dark Crimson Night & Corps Seal */}
        <div className="relative w-full bg-gradient-to-b from-[#17090E] to-[#0D0508] text-[#F8EDE3] overflow-x-clip">
          <BrushDivider toDark={true} />
          <div className="relative w-full py-12 sm:py-16 lg:py-20">
            <SeigaihaPattern id="footer-seigaiha" opacity={0.11} />
            <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
              <ContactSection />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
