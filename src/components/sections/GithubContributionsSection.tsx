"use client";
import React from "react";
import { GitBranch, Star, Terminal, ExternalLink } from "lucide-react";

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

export default function GithubContributionsSection() {
  return (
    <section id="contributions" className="w-full relative mt-12 sm:mt-20 mb-12 sm:mb-20">
      <div className="mb-8 sm:mb-12">
        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2 sm:mb-4 flex items-center gap-3">
          <span className="w-8 sm:w-12 h-[2px] bg-cyan-500"></span>
          Open Source & Contribution Graph
        </h3>
        <p className="text-zinc-400 text-xs sm:text-sm max-w-2xl">
          Live GitHub activity and contribution streak tracking open-source pull requests, code reviews, and project development.
        </p>
      </div>

      <div className="bg-zinc-900/60 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 group shadow-2xl">
        {/* Terminal Header */}
        <div className="bg-zinc-950/80 border-b border-white/10 px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
            <span className="ml-2 font-mono text-[11px] sm:text-xs text-zinc-400 flex items-center gap-1.5">
              <Terminal size={14} className="text-cyan-400" />
              ansika@github ~ $ ./contributions.sh --game snake
            </span>
          </div>
          <a
            href="https://github.com/Ansika-Singh"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-mono transition-colors"
          >
            <span>@Ansika-Singh</span>
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Snake Graph Display */}
        <div className="p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center bg-[#0a0d12]/90">
          <div className="w-full max-w-4xl overflow-x-auto pb-2 flex justify-center">
            <picture className="min-w-[650px] sm:min-w-0 w-full flex justify-center">
              <source
                media="(prefers-color-scheme: dark)"
                srcSet="https://raw.githubusercontent.com/Ansika-Singh/Ansika-Singh/output/snake-dark.svg"
              />
              <source
                media="(prefers-color-scheme: light)"
                srcSet="https://raw.githubusercontent.com/Ansika-Singh/Ansika-Singh/output/snake.svg"
              />
              <img
                alt="Ansika's GitHub contribution snake animation"
                src="https://raw.githubusercontent.com/Ansika-Singh/Ansika-Singh/output/snake-dark.svg"
                className="w-full max-w-4xl h-auto"
                loading="lazy"
              />
            </picture>
          </div>

          {/* Highlights Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full mt-6 pt-6 border-t border-white/5">
            <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                <GitBranch size={16} />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Project Admin</p>
                <p className="text-[11px] text-zinc-400 font-mono">Open Source Connect India</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400">
                <Star size={16} />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Active Contributor</p>
                <p className="text-[11px] text-zinc-400 font-mono">Social Winter of Code (SWOC)</p>
              </div>
            </div>

            <a
              href="https://github.com/Ansika-Singh"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 transition-all rounded-xl p-3 flex items-center justify-between group/link"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-300">
                  <GithubIcon size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white group-hover/link:text-cyan-300 transition-colors">
                    Explore Repositories
                  </p>
                  <p className="text-[11px] text-zinc-400 font-mono">github.com/Ansika-Singh</p>
                </div>
              </div>
              <ExternalLink size={14} className="text-cyan-400 group-hover/link:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
