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
import {
  BrushDivider,
  CrimsonNightBackdrop,
  HeroAmbientEffects,
  SeigaihaWaveDivider,
  WashiSectionBackdrop,
} from "@/components/ui/DemonSlayerMotifs";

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
    <>
      {introFinished && <Navbar />}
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

        <div className={`w-full transition-opacity duration-1000 ${introFinished ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        {/* Band 1: Hero — Crisp HD Crimson Moon, Pagoda, Torii Gate & Sakura Sky */}
        <div className="relative w-full bg-[#0B0407] text-[#F8EDE3] overflow-x-clip">
          {/* Desktop / Tablet full-bleed HD artwork */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden hidden md:block" aria-hidden="true">
            <img
              src="/images/hero-moon-hd.jpg"
              alt=""
              className="w-full h-full object-cover object-center"
            />
            {/* Gentle dark left scrim for razor-sharp text contrast while preserving sakura blossoms */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0407]/82 via-[#0B0407]/42 via-45% to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0407]/55 via-transparent via-20% to-[#0B0407]/25" />
          </div>

          {/* Subtle Hero Ambient Sakura Petals & Breathing Moon Glow */}
          <HeroAmbientEffects />

          <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
            <HeroSection />
          </div>
          <div className="relative z-10">
            <BrushDivider toDark={false} />
          </div>
        </div>

        {/* Band 2: About Me — Rich Demon Slayer Washi Parchment with Kumo Clouds & Sakura */}
        <div className="relative w-full bg-gradient-to-b from-[#F8EFE2] via-[#F3E4D3] to-[#F7ECDE] text-[#1E1216] py-12 sm:py-16 lg:py-20 overflow-x-clip">
          <WashiSectionBackdrop id="about" />
          <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
            <AboutSection />
          </div>
        </div>

        {/* Band 3: Technical Skills — Dark Crimson, Seigaiha & Ichimatsu Night */}
        <div className="relative w-full bg-gradient-to-b from-[#13070B] via-[#260C15] to-[#13070B] text-[#F8EDE3] overflow-x-clip">
          <BrushDivider toDark={true} />
          <div className="relative w-full py-12 sm:py-16 lg:py-20">
            <CrimsonNightBackdrop id="skills-seigaiha" />
            <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
              <SkillsSection />
            </div>
          </div>
          <BrushDivider toDark={false} />
        </div>

        {/* Band 4: Featured Projects & Games — Rich Demon Slayer Washi Parchment */}
        <div className="relative w-full bg-gradient-to-b from-[#F8EFE2] via-[#F2E2D0] to-[#F8EFE2] text-[#1E1216] py-12 sm:py-16 lg:py-20 overflow-x-clip">
          <WashiSectionBackdrop id="projects" />
          <div className="relative z-10 flex flex-col space-y-14 sm:space-y-20 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
            <ProjectsSection />
            <GameSection />
          </div>
        </div>

        {/* Band 5: Experience Trajectory — HD Demon Slayer 滅 Swordsman & Crimson Moon Night with Sticky Flashcards */}
        <div className="relative w-full bg-gradient-to-b from-[#12070B] via-[#230B14] to-[#12070B] text-[#F8EDE3] overflow-x-clip">
          <BrushDivider toDark={true} />
          <div className="relative w-full py-10 sm:py-14 lg:py-16 overflow-x-clip">
            <CrimsonNightBackdrop id="exp-seigaiha" />
            {/* Sticky full-viewport HD Demon Slayer Swordsman Backdrop behind flashcards */}
            <div className="pointer-events-none sticky top-12 h-[420px] sm:h-[540px] -mb-[420px] sm:-mb-[540px] w-full overflow-hidden opacity-45" aria-hidden="true">
              <img
                src="/images/experience-slayer-hd.jpg"
                alt=""
                className="w-full h-full object-cover object-right-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#12070B]/90 via-[#12070B]/55 to-[#12070B]/30" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#12070B] via-transparent to-[#12070B]" />
            </div>

            <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 overflow-x-clip">
              <ExperienceSection />
            </div>
          </div>
          <BrushDivider toDark={false} />
        </div>

        {/* Band 6: Contributions, Honors, Certifications, Personal Gallery — Rich Washi + Great Wave + Seigaiha Waves */}
        <div className="relative w-full bg-gradient-to-b from-[#F8EFE2] via-[#F2E2D0] to-[#F6ECE0] text-[#1E1216] pt-12 sm:pt-16 lg:pt-20 overflow-x-clip">
          <WashiSectionBackdrop id="gallery" showGreatWave />
          <div className="relative z-10 flex flex-col space-y-14 sm:space-y-20 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 pb-10 sm:pb-14">
            <GithubContributionsSection />
            <HonorsAwardsSection />
            <AchievementsGallery />
            <PersonalGallerySection />
          </div>
          <SeigaihaWaveDivider />
        </div>

        {/* Band 7: Contact & Footer — Dark Crimson Night & Corps Seal */}
        <div className="relative w-full bg-gradient-to-b from-[#17090E] via-[#1C0A11] to-[#0D0508] text-[#F8EDE3] overflow-x-clip">
          <div className="relative w-full py-12 sm:py-16 lg:py-20">
            <CrimsonNightBackdrop id="footer-seigaiha" />
            <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
              <ContactSection />
            </div>
          </div>
        </div>
        </div>
      </main>
    </>
  );
}
