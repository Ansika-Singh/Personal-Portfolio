"use client";
import React from "react";
import { ExternalLink, Gamepad2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/DemonSlayerMotifs";

const GithubIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

export default function GameSection() {
  const games = [
    {
      title: "Hangman Frontend — Web Game",
      badge: "Fun & Interactive",
      tech: ["JavaScript", "Web Tech", "Game"],
      description: "A fun and interactive frontend for the classic Hangman game, deployed live on Vercel.",
      github: "https://github.com/Ansika-Singh/hangman-frontend",
      live: "https://hangman-frontend-beta.vercel.app"
    }
  ];

  return (
    <section 
      id="games"
      className="w-full relative"
    >
      <SectionHeading eyebrow="Interactive" title="Games" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 items-start">
        {games.map((game, index) => (
          <div 
            key={index}
            className="bg-[#FFFBF5] border border-[#D8B4A0] rounded-2xl p-5 sm:p-6 hover:-translate-y-1.5 hover:border-[#BE2B46]/65 hover:shadow-[0_14px_35px_rgba(159,18,57,0.12)] transition-all duration-300 flex flex-col group shadow-[0_6px_22px_rgba(120,70,60,0.08)]"
          >
            {game.badge && (
              <div className="inline-flex items-center gap-1.5 bg-[#FDF0F2] text-[#9F1239] border border-[#E5B8C2] px-2.5 py-1 rounded-full text-[11px] font-bold mb-3.5 self-start">
                <Gamepad2 size={14} />
                {game.badge}
              </div>
            )}
            
            <h4 className="font-serif text-lg sm:text-xl font-bold text-[#1E1216] mb-3 group-hover:text-[#9F1239] transition-colors break-words">
              {game.title.split(" — ")[0]}
              {game.title.includes(" — ") && (
                <span className="font-sans block text-sm font-medium text-[#6B4F55] mt-1">
                  {game.title.split(" — ")[1]}
                </span>
              )}
            </h4>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {game.tech.map((t, i) => (
                <span key={i} className="text-[11px] font-mono text-[#5C3A31] bg-[#F5E8DC] px-2 py-0.5 rounded-md border border-[#E2C8B6]">
                  {t}
                </span>
              ))}
            </div>

            <p className="text-[#4A353B] text-xs sm:text-sm leading-relaxed mb-5">
              {game.description}
            </p>

            {(game.github || game.live) && (
              <div className="flex items-center gap-5 pt-4 border-t border-[#E5C9BA]">
                {game.github && (
                  <a 
                    href={game.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#3E272B] hover:text-[#9F1239] transition-colors"
                  >
                    <GithubIcon size={16} />
                    Code
                  </a>
                )}
                {game.live && game.live !== "#" && (
                  <a 
                    href={game.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#9F1239] hover:text-[#1B5E4A] transition-colors"
                  >
                    <ExternalLink size={16} />
                    Play Now
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
