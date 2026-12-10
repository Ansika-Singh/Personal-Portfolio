"use client";
import React, { useState } from "react";
import { X, Maximize2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/DemonSlayerMotifs";

export default function HonorsAwardsSection() {
  const [selectedAward, setSelectedAward] = useState<{ src: string; title: string } | null>(null);

  const awards = [
    { src: "/achievements/build_the_ai_winners.jpg", title: "Build The AI For YOU 2026 – Best UI/UX Winner (Team Saturn Rings • Luma)" },
    { src: "/achievements/build_the_ai_certificate.jpg", title: "Build The AI For YOU 2026 – Certificate (Team Saturn Rings)" },
    { src: "/achievements/gdg_cit_selection.jpg", title: "GDG on Campus (GDSC) CIT – Official Lead Role Selection" },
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
      <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <SectionHeading eyebrow="Achievements" title="Honors & Awards" />
          <p className="text-[#4A353B] text-xs sm:text-sm max-w-2xl -mt-4 sm:-mt-6">
            A collection of my 5x hackathon victories (including 1st Prize at AIdeastorm &apos;26, 2nd Prize at LUMINIX&apos;26, and Best UI/UX for Luma with Team Saturn Rings at Build The AI For YOU &apos;26), campus leadership selections, ambassador recognitions, and internship excellence awards.
          </p>
        </div>
        <p className="text-xs italic text-[#9F1239]/85 font-medium shrink-0">
          &ldquo;Excellence is never an accident; it is the result of high intention.&rdquo;
        </p>
      </div>

      {/* Uniform Rectangular Showcase Container */}
      <div className="w-full rounded-3xl border border-[#D8B4A0] bg-[#FFFBF5]/85 p-3 sm:p-5 lg:p-6 shadow-[0_12px_36px_rgba(120,70,60,0.1)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-5">
          {awards.map((award, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setSelectedAward(award)}
              className="group flex flex-col h-full w-full text-left overflow-hidden rounded-xl border border-[#D8B4A0]/80 bg-[#FFFDF9] hover:border-[#BE2B46] shadow-sm hover:shadow-[0_10px_26px_rgba(159,18,57,0.15)] transition-all duration-300"
            >
              {/* Uniform Framed Aspect Box so every item fits cleanly inside */}
              <div className="relative w-full aspect-[4/3] bg-[#160A0F] overflow-hidden flex items-center justify-center p-2">
                <img
                  src={award.src}
                  alt={award.title}
                  className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <span className="absolute top-2 right-2 p-1.5 rounded-full bg-[#160A0F]/80 border border-[#C83E59]/40 text-[#F8EDE3] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                </span>
              </div>

              <div className="w-full px-3 py-2.5 border-t border-[#E5C9BA] bg-[#FFFBF5] flex-grow flex items-center">
                <p className="text-[11px] sm:text-xs font-semibold text-[#1E1216] group-hover:text-[#9F1239] transition-colors line-clamp-2 leading-snug">
                  {award.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedAward && (
        <div
          className="fixed inset-0 z-50 bg-[#0D0508]/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedAward(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#1A0B11] border border-[#C83E59]/50 rounded-2xl p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-3 px-1">
              <p className="text-xs sm:text-sm font-semibold text-[#F48FB1] truncate">
                {selectedAward.title}
              </p>
              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                className="p-1.5 rounded-full bg-[#2D101B] hover:bg-[#9F1239] text-[#FFFBF5] transition-colors"
                aria-label="Close award preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-full max-h-[75vh] overflow-auto rounded-xl bg-black flex justify-center">
              <img
                src={selectedAward.src}
                alt={selectedAward.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
