"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/DemonSlayerMotifs";

export default function AchievementsGallery() {
  const certificates = [
    { src: "/achievements/build_the_ai_winners.jpg", title: "Build The AI For YOU '26 – Best UI/UX (Saturn Rings • Luma)" },
    { src: "/achievements/build_the_ai_certificate.jpg", title: "Build The AI For YOU 2026 (Team Saturn Rings)" },
    { src: "/achievements/techvruk_top_performer.png", title: "TechVruk Top Performer (AI Agentic System Challenge)" },
    { src: "/achievements/pw_campus_ambassador.png", title: "PW Campus Ambassador (Official Channel Partner)" },
    { src: "/achievements/gdg_cit_selection.png", title: "GDG on Campus CIT – Technical Team Lead Selection" },
    { src: "/achievements/luminix26_runner.jpg", title: "LUMINIX'26 2nd Prize (Runner Up)" },
    { src: "/achievements/HACKHAZARDS_26_Achievement_Certificate-1.png", title: "Hackhazards '26" },
    { src: "/achievements/infosys_certificate.png", title: "Infosys Pragati Cohort 8" },
    { src: "/achievements/salesforce_certificate.jpg", title: "Salesforce AI Builders" },
    { src: "/achievements/uniathena_certificate.jpg", title: "UniAthena AI Basics" },
    { src: "/achievements/be10x_certificate.jpg", title: "be10x AI Tools" },
    { src: "/achievements/cbxperts_certificate.png", title: "CreateBytes RAG Webinar" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % certificates.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [certificates.length]);

  return (
    <section id="achievements" className="w-full relative">
      <div className="mb-6 sm:mb-8">
        <SectionHeading eyebrow="Milestones" title="Certifications" />
        <p className="text-[#6B4F55] text-xs sm:text-sm tracking-widest uppercase -mt-4 sm:-mt-6">Verified professional milestones</p>
      </div>

      <div className="relative w-full h-[270px] sm:h-[380px] md:h-[440px] lg:h-[500px] xl:h-[540px] flex justify-center items-center bg-[#FFFBF5] border border-[#D8B4A0] rounded-2xl p-2 sm:p-4 md:p-8 overflow-hidden shadow-[0_10px_30px_rgba(120,70,60,0.1)]">
        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 z-40 p-2 sm:p-2.5 rounded-full bg-[#1A0B11]/90 hover:bg-[#9F1239] border border-[#C83E59]/50 text-[#FFFBF5] backdrop-blur-md transition-all shadow-md active:scale-95"
          aria-label="Previous Certificate"
        >
          <ChevronLeft size={20} />
        </button>

        <button 
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 z-40 p-2 sm:p-2.5 rounded-full bg-[#1A0B11]/90 hover:bg-[#9F1239] border border-[#C83E59]/50 text-[#FFFBF5] backdrop-blur-md transition-all shadow-md active:scale-95"
          aria-label="Next Certificate"
        >
          <ChevronRight size={20} />
        </button>

        <AnimatePresence initial={false}>
          {certificates.map((cert, index) => {
            // Find position relative to currentIndex
            let offset = index - currentIndex;
            
            // Adjust for infinite wrap-around
            if (offset < -Math.floor(certificates.length / 2)) {
              offset += certificates.length;
            } else if (offset > Math.floor(certificates.length / 2)) {
              offset -= certificates.length;
            }

            // Define animation states for coverflow
            let xPos = "0%";
            let zIndex = 10;
            let scale = 0.6;
            let opacity = 0;

            if (offset === 0) {
              xPos = "0%";
              zIndex = 30;
              scale = 1;
              opacity = 1;
            } else if (offset === 1) {
              xPos = "75%";
              zIndex = 20;
              scale = 0.8;
              opacity = 0.4;
            } else if (offset === -1) {
              xPos = "-75%";
              zIndex = 20;
              scale = 0.8;
              opacity = 0.4;
            } else if (offset > 1) {
              xPos = "140%";
              zIndex = 10;
              scale = 0.5;
              opacity = 0;
            } else if (offset < -1) {
              xPos = "-140%";
              zIndex = 10;
              scale = 0.5;
              opacity = 0;
            }

            return (
              <motion.div
                key={cert.src}
                initial={false}
                animate={{ 
                  x: xPos, 
                  scale, 
                  zIndex, 
                  opacity 
                }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute w-[84%] sm:w-[68%] md:w-[54%] lg:w-[48%] xl:w-[44%] aspect-[1.4/1] md:aspect-video rounded-xl overflow-hidden border border-[#C83E59]/40 shadow-[0_16px_38px_rgba(30,18,22,0.18)] bg-[#1A0B11] flex justify-center items-center"
              >
                <img
                  src={cert.src}
                  alt={cert.title}
                  className="w-full h-full object-contain p-1.5 sm:p-2"
                />
                
                <div 
                  className={`absolute bottom-2 sm:bottom-4 left-2 sm:left-4 transition-opacity duration-500 ${offset === 0 ? "opacity-100 delay-200" : "opacity-0"}`}
                >
                  <span className="text-[9px] sm:text-xs font-bold tracking-wider sm:tracking-widest uppercase text-[#FFFBF5] bg-[#1A0B11]/90 px-2.5 py-1 sm:px-4 sm:py-2 border border-[#C83E59]/60 rounded-md backdrop-blur-md shadow-md line-clamp-1">
                    {cert.title}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5">
          {certificates.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === currentIndex ? "w-6 bg-[#9F1239]" : "w-1.5 bg-[#D8B4A0]"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
