"use client";
import React from "react";
import { GitBranch, Star, Terminal, ExternalLink } from "lucide-react";

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

export default function GithubContributionsSection() {
  return (
    <section id="contributions" className="w-full relative mt-8 sm:mt-16 mb-8 sm:mb-16">
      <div className="mb-6 sm:mb-10">
        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2 sm:mb-4 flex items-center gap-3">
          <span className="w-8 sm:w-12 h-[2px] bg-gradient-to-r from-pink-400 via-[#F4C2A6] to-sky-400"></span>
          Open Source &amp; Contribution Graph
        </h3>
        <p className="text-slate-600 text-xs sm:text-sm max-w-2xl">
          Live GitHub activity and contribution streak tracking open-source pull requests, code reviews, and project development.
        </p>
      </div>

      <div className="bg-[#FFFBF8]/85 backdrop-blur-lg border border-pink-200/75 rounded-2xl overflow-hidden hover:border-sky-300 transition-all duration-300 group shadow-[0_10px_30px_rgba(219,154,154,0.14)]">
        {/* Terminal Header */}
        <div className="bg-gradient-to-r from-[#FDF2F8] via-[#FFF4EE] to-[#EFF8FF] border-b border-pink-200/70 px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-rose-400 shrink-0"></span>
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-300 shrink-0"></span>
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-sky-400 shrink-0"></span>
            <span className="ml-1 sm:ml-2 font-mono text-[11px] sm:text-xs text-slate-600 flex items-center gap-1.5 truncate">
              <Terminal size={14} className="text-sky-600 shrink-0" />
              <span className="truncate">ansika@github ~ $ ./contributions.sh --game snake</span>
            </span>
          </div>
          <a
            href="https://github.com/Ansika-Singh"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-sky-700 hover:text-rose-600 font-mono transition-colors shrink-0"
          >
            <span>@Ansika-Singh</span>
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Snake Graph Display */}
        <div className="p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center bg-[#FFFDFB]">
          <div className="w-full overflow-x-auto pb-2 flex justify-center">
            <img
              alt="Ansika's GitHub contribution snake animation"
              src="https://raw.githubusercontent.com/Ansika-Singh/Ansika-Singh/output/snake.svg"
              className="w-full max-w-4xl h-auto min-w-[460px] sm:min-w-0"
              loading="lazy"
            />
          </div>

          {/* Highlights Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full mt-6 pt-6 border-t border-pink-200/60">
            <div className="bg-[#FFF5F0] border border-pink-200/70 rounded-xl p-3.5 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-sky-100 text-sky-700">
                <GitBranch size={16} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Project Admin</p>
                <p className="text-[11px] text-slate-600 font-mono">Open Source Connect India</p>
              </div>
            </div>

            <div className="bg-pink-50/70 border border-pink-200/70 rounded-xl p-3.5 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-pink-100 text-rose-700">
                <Star size={16} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Active Contributor</p>
                <p className="text-[11px] text-slate-600 font-mono">Social Winter of Code (SWOC)</p>
              </div>
            </div>

            <a
              href="https://github.com/Ansika-Singh"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky-50/90 border border-sky-200 hover:bg-sky-100/80 transition-all rounded-xl p-3.5 flex items-center justify-between group/link"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-sky-200/70 text-sky-800">
                  <GithubIcon size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 group-hover/link:text-sky-700 transition-colors">
                    Explore Repositories
                  </p>
                  <p className="text-[11px] text-slate-600 font-mono">github.com/Ansika-Singh</p>
                </div>
              </div>
              <ExternalLink size={14} className="text-sky-700 group-hover/link:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
