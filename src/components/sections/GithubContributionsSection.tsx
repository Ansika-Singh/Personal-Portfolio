"use client";
import React from "react";
import { GitBranch, Star, Terminal, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/DemonSlayerMotifs";

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

export default function GithubContributionsSection() {
  return (
    <section id="contributions" className="w-full relative">
      <div className="mb-6 sm:mb-8">
        <SectionHeading eyebrow="Open Source" title="Open Source & Contribution Graph" />
        <p className="text-[#4A353B] text-xs sm:text-sm max-w-2xl -mt-4 sm:-mt-6">
          Live GitHub activity and contribution streak tracking open-source pull requests, code reviews, and project development.
        </p>
      </div>

      <div className="bg-[#FFFBF5] border border-[#D8B4A0] rounded-2xl overflow-hidden hover:border-[#BE2B46]/65 transition-all duration-300 group shadow-[0_8px_28px_rgba(120,70,60,0.1)]">
        {/* Terminal Header */}
        <div className="bg-gradient-to-r from-[#2D101B] via-[#220C14] to-[#1A0B11] border-b border-[#C83E59]/30 px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#E11D48] shrink-0"></span>
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#E6B88A] shrink-0"></span>
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#1B5E4A] shrink-0"></span>
            <span className="ml-1 sm:ml-2 font-mono text-[11px] sm:text-xs text-[#F5E6DC] flex items-center gap-1.5 truncate">
              <Terminal size={14} className="text-[#F48FB1] shrink-0" />
              <span className="truncate">ansika@github ~ $ ./contributions.sh --game snake</span>
            </span>
          </div>
          <a
            href="https://github.com/Ansika-Singh"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[#F48FB1] hover:text-[#E6B88A] font-mono transition-colors shrink-0"
          >
            <span>@Ansika-Singh</span>
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Snake Graph Display */}
        <div className="p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center bg-[#FFFBF5]">
          <div className="w-full overflow-x-auto pb-2 flex justify-center">
            <img
              alt="Ansika's GitHub contribution snake animation"
              src="https://raw.githubusercontent.com/Ansika-Singh/Ansika-Singh/output/snake.svg"
              className="w-full max-w-6xl h-auto min-w-[460px] sm:min-w-0"
              loading="lazy"
            />
          </div>

          {/* Highlights Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full mt-6 pt-6 border-t border-[#E5C9BA]">
            <div className="bg-[#F9EFE6] border border-[#E2C8B6] rounded-xl p-3.5 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#FDF0F2] text-[#9F1239] border border-[#E5B8C2]">
                <GitBranch size={16} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1E1216]">Project Admin</p>
                <p className="text-[11px] text-[#5C3A31] font-mono">Open Source Connect India</p>
              </div>
            </div>

            <div className="bg-[#F9EFE6] border border-[#E2C8B6] rounded-xl p-3.5 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#E9F5F0] text-[#1B5E4A] border border-[#B5DACB]">
                <Star size={16} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1E1216]">Active Contributor</p>
                <p className="text-[11px] text-[#5C3A31] font-mono">Social Winter of Code (SWOC)</p>
              </div>
            </div>

            <a
              href="https://github.com/Ansika-Singh"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FDF0F2] border border-[#E5B8C2] hover:bg-[#F9DCE2] transition-all rounded-xl p-3.5 flex items-center justify-between group/link"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#9F1239] text-[#FFFBF5]">
                  <GithubIcon size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1E1216] group-hover/link:text-[#9F1239] transition-colors">
                    Explore Repositories
                  </p>
                  <p className="text-[11px] text-[#5C3A31] font-mono">github.com/Ansika-Singh</p>
                </div>
              </div>
              <ExternalLink size={14} className="text-[#9F1239] group-hover/link:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
