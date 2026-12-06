"use client";
import React from "react";
import { ExternalLink, Trophy, Gamepad2 } from "lucide-react";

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
      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-6 sm:mb-10 flex items-center gap-3">
        <span className="w-8 sm:w-12 h-[2px] bg-gradient-to-r from-pink-400 via-[#F4C2A6] to-sky-400"></span>
        Games
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 items-start">
        {games.map((game, index) => (
          <div 
            key={index}
            className="bg-[#FFFBF8]/85 backdrop-blur-lg border border-pink-200/75 rounded-2xl p-5 sm:p-6 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-[0_14px_35px_rgba(125,211,252,0.2)] transition-all duration-300 flex flex-col group shadow-[0_6px_24px_rgba(219,154,154,0.12)]"
          >
            {game.badge && (
              <div className="inline-flex items-center gap-1.5 bg-pink-50 text-rose-700 border border-pink-200 px-2.5 py-1 rounded-full text-[11px] font-bold mb-3.5 self-start">
                <Gamepad2 size={14} />
                {game.badge}
              </div>
            )}
            
            <h4 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-700 transition-colors break-words">
              {game.title.split(" — ")[0]}
              {game.title.includes(" — ") && (
                <span className="block text-sm font-medium text-slate-500 mt-1">
                  {game.title.split(" — ")[1]}
                </span>
              )}
            </h4>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {game.tech.map((t, i) => (
                <span key={i} className="text-[11px] font-mono text-sky-800 bg-sky-50/90 px-2 py-0.5 rounded-md border border-sky-200/80">
                  {t}
                </span>
              ))}
            </div>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5">
              {game.description}
            </p>

            {(game.github || game.live) && (
              <div className="flex items-center gap-5 pt-4 border-t border-pink-200/60">
                {game.github && (
                  <a 
                    href={game.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-rose-600 transition-colors"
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
                    className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-sky-600 transition-colors"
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
