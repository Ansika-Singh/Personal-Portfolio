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
        {/* Band 1: Hero — Crisp Crimson Moon, Pagoda, Torii Gate & Sakura Sky */}
        <div className="relative w-full bg-[#10060A] text-[#F8EDE3] overflow-x-clip">
          {/* Desktop / Tablet full-bleed crisp ChatGPT sky backdrop */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden hidden md:block" aria-hidden="true">
            <img
              src="/images/hero-moon-sky.jpg"
              alt=""
              className="w-full h-full object-cover object-right-top opacity-95"
            />
            {/* Smooth dark vignette on the left for razor-sharp text contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0407]/95 via-[#0B0407]/72 via-45% to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0407]/75 via-transparent via-20% to-[#0B0407]/45" />
          </div>

          <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
            <HeroSection />
          </div>
          <div className="relative z-10">
            <BrushDivider toDark={false} />
          </div>
        </div>

        {/* Band 2: About Me — Warm Washi Parchment with subtle artwork texture */}
        <div className="relative w-full bg-[#F6EDE2] text-[#1E1216] py-12 sm:py-16 lg:py-20 overflow-x-clip">
          <div
            className="pointer-events-none absolute inset-0 opacity-45 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/washi-parchment.jpg')" }}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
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
          <div
            className="pointer-events-none absolute inset-0 opacity-40 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/washi-parchment.jpg')" }}
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col space-y-14 sm:space-y-20 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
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

        {/* Band 6: Contributions, Honors, Certifications, Personal Gallery — Warm Washi + Crimson Waves Transition */}
        <div className="relative w-full bg-[#F6EDE2] text-[#1E1216] pt-12 sm:pt-16 lg:pt-20 pb-20 sm:pb-28 overflow-x-clip">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-96 opacity-40 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/washi-parchment.jpg')" }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-48 sm:h-64 bg-cover bg-bottom"
            style={{ backgroundImage: "url('/images/crimson-waves.jpg')" }}
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#F6EDE2] via-transparent via-35% to-[#17090E]/90" />
          </div>
          <div className="relative z-10 flex flex-col space-y-14 sm:space-y-20 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
            <GithubContributionsSection />
            <HonorsAwardsSection />
            <AchievementsGallery />
            <PersonalGallerySection />
          </div>
        </div>

        {/* Band 7: Contact & Footer — Dark Crimson Night & Corps Seal */}
        <div className="relative w-full bg-gradient-to-b from-[#17090E] to-[#0D0508] text-[#F8EDE3] overflow-x-clip">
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
