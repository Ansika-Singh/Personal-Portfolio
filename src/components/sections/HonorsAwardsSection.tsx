"use client";
import React from "react";
import { SectionHeading } from "@/components/ui/DemonSlayerMotifs";

export default function HonorsAwardsSection() {
  const awards = [
    { src: "/achievements/build_the_ai_winners.jpg", title: "Build The AI For YOU 2026 – Best UI/UX Winner (Team Saturn Rings • Luma)" },
    { src: "/achievements/build_the_ai_certificate.jpg", title: "Build The AI For YOU 2026 – Certificate (Team Saturn Rings)" },
    { src: "/achievements/gdg_cit_selection.png", title: "GDG on Campus (GDSC) CIT – Technical Team Lead (Web Dev & DevOps) Selection" },
    { src: "/achievements/techvruk_top_performer.png", title: "TechVruk – Top Performer Award (AI Agentic System Challenge)" },
    { src: "/achievements/pw_campus_ambassador.png", title: "Physics Wallah (PW) – Official Campus Ambassador & Channel Partner" },
    { src: "/achievements/luminix26_runner.jpg", title: "LUMINIX'26 National Hackathon – 2nd Prize (1st Runner Up)" },
    { src: "/achievements/aideastorm_1.jpg", title: "AIdeastorm Hackathon 2026 Winner (1st Prize)" },
    { src: "/achievements/aideastorm_2.jpg", title: "AIdeastorm Hackathon 2026 Winner (1st Prize)" },
    { src: "/achievements/hackhazards_1.jpg", title: "Hackhazards Top 100 Project" },
    { src: "/achievements/hackhazards_2.png", title: "Hackhazards Top 100 Project" },
    { src: "/achievements/outstanding_intern.png", title: "Outstanding Intern Award" },
    { src: "/achievements/devstack_internship_completion.png", title: "DevStack Internship Completion" },
    { src: "/achievements/internship_completion.jpg", title: "NoviTech Internship Completion" },
    { src: "/achievements/inamigos_1.png", title: "InAmigos Internship Completion" },
    { src: "/achievements/inamigos_2.png", title: "InAmigos Internship Completion" },
  ];

  return (
    <section id="honors" className="w-full relative">
      <div className="mb-8 sm:mb-10">
        <SectionHeading eyebrow="Achievements" title="Honors & Awards" />
        <p className="text-[#4A353B] text-xs sm:text-sm max-w-2xl -mt-4 sm:-mt-6">
          A collection of my 5x hackathon victories (including 1st Prize at AIdeastorm &apos;26, 2nd Prize at LUMINIX&apos;26, and Best UI/UX for Luma with Team Saturn Rings at Build The AI For YOU &apos;26), campus leadership selections, ambassador recognitions, and internship excellence awards.
        </p>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-4 sm:gap-6 space-y-4 sm:space-y-6">
        {awards.map((award, index) => (
          <div 
            key={index} 
            className="break-inside-avoid relative group overflow-hidden rounded-2xl border border-[#D8B4A0] bg-[#FFFBF5] hover:border-[#BE2B46] shadow-[0_6px_22px_rgba(120,70,60,0.09)] transition-all duration-500"
          >
            {/* Image Container */}
            <div className="relative w-full h-auto">
              <img 
                src={award.src} 
                alt={award.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0B11]/90 via-[#1A0B11]/25 to-transparent opacity-80 sm:opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-3 sm:p-4 translate-y-0 sm:translate-y-full group-hover:translate-y-0 transition-all duration-500 flex flex-col justify-end">
                <p className="text-xs sm:text-sm font-semibold text-[#FFFBF5] drop-shadow-md">
                  {award.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
