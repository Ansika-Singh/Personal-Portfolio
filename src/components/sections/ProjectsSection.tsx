"use client";
import React from "react";
import { ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/DemonSlayerMotifs";

const GithubIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

interface ProjectItem {
  title: string;
  badges: string[];
  tech: string[];
  description: string;
  github: string | null;
  live: string | null;
}

function ProjectCard({ project, highlighted = false }: { project: ProjectItem; highlighted?: boolean }) {
  return (
    <div
      className={`rounded-2xl p-5 sm:p-6 hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full group ${
        highlighted
          ? "bg-gradient-to-br from-[#FFFBF5] via-[#FFF8F3] to-[#FDF0F2] border border-[#BE2B46]/70 ring-1 ring-[#E6B88A]/50 hover:border-[#9F1239] shadow-[0_12px_32px_rgba(159,18,57,0.13)] hover:shadow-[0_16px_38px_rgba(159,18,57,0.2)]"
          : "bg-[#FFFBF5] border border-[#D8B4A0] hover:border-[#BE2B46]/65 shadow-[0_6px_22px_rgba(120,70,60,0.08)] hover:shadow-[0_14px_35px_rgba(159,18,57,0.12)]"
      }`}
    >
      {project.badges.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {project.badges.map((badge, bIdx) => (
            <span
              key={bIdx}
              className="inline-flex items-center bg-[#FDF0F2] text-[#9F1239] border border-[#E5B8C2] px-2.5 py-1 rounded-full text-[11px] font-semibold leading-none"
            >
              {badge}
            </span>
          ))}
        </div>
      )}

      <h4 className="font-serif text-lg sm:text-xl font-bold text-[#1E1216] mb-3 group-hover:text-[#9F1239] transition-colors break-words">
        {project.title.split(" — ")[0]}
        {project.title.includes(" — ") && (
          <span className="font-sans block text-sm font-medium text-[#6B4F55] mt-1">
            {project.title.split(" — ")[1]}
          </span>
        )}
      </h4>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tech.map((t, i) => (
          <span key={i} className="text-[11px] font-mono text-[#5C3A31] bg-[#F5E8DC] px-2 py-0.5 rounded-md border border-[#E2C8B6]">
            {t}
          </span>
        ))}
      </div>

      <p className="text-[#4A353B] text-xs sm:text-sm leading-relaxed mb-5 flex-grow">
        {project.description}
      </p>

      {(project.github || project.live) && (
        <div className="flex items-center gap-5 pt-4 mt-auto border-t border-[#E5C9BA]">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#3E272B] hover:text-[#9F1239] transition-colors"
            >
              <GithubIcon size={16} />
              Code
            </a>
          )}
          {project.live && project.live !== "#" && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#9F1239] hover:text-[#1B5E4A] transition-colors"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const winningProjects: ProjectItem[] = [
    {
      title: "UnifyTalk — Accessibility Communication Platform",
      badges: [
        "🏆 1st Prize · AIdeastorm '26",
        "🥈 2nd Prize · LUMINIX'26",
        "🌐 Top 100 · HACKHAZARDS '26"
      ],
      tech: ["Web Technologies", "MediaPipe", "Web Speech API", "TTS/STT", "Braille Output", "System Design"],
      description: "Unified real-time communication platform with Medical Mode and Accessibility Mode integrating sign language detection (MediaPipe), pictogram AAC board, and TTS/STT. Secured 1st Prize at AIdeastorm 2026, 2nd Prize at LUMINIX'26 National Hackathon (Team Pixel Pirates), and Top 100 Global Project at HACKHAZARDS '26 (Top 1% of 31,000+ builders).",
      github: "https://github.com/Ansika-Singh/UnifyTalk",
      live: "https://unify-talk.vercel.app"
    },
    {
      title: "Luma — Offline-First, Bias-Aware AI Health Platform",
      badges: ["🏆 Best UI/UX · Build The AI For YOU 2026 (Saturn Rings)"],
      tech: ["React", "Vite", "TensorFlow.js (MobileNet)", "Firebase", "PWA"],
      description: "Awarded Best UI/UX (out of 32 teams) at Build The AI For YOU 2026 with Team Saturn Rings. Offline-first AI platform unifying skin analysis, dental analysis, and skincare recommendations for rural India with on-device inference and Fitzpatrick V/VI bias calibration.",
      github: "https://github.com/Ansika-Singh/Luma",
      live: "https://luma-clinical.vercel.app"
    },
    {
      title: "ResearchPilot — Autonomous Research & Decision Agent",
      badges: ["🏆 Top 10 · TechVruk AI Agentic System Hackathon"],
      tech: ["Next.js", "TypeScript", "Agentic AI", "Stateful Loop", "Web Search", "Verification"],
      description: "Ranked among the Top 10 teams at the TechVruk AI Agentic System Hackathon (leading directly to the Tryneu Global / TechVruk internship). A transparent research-and-decision agent executing Planner → Tool → Observation → Decision → Re-plan → Verification → Final Report with live event streaming.",
      github: "https://github.com/Ansika-Singh/ResearchPilot",
      live: "https://researchpilot-blond.vercel.app"
    }
  ];

  const otherProjects: ProjectItem[] = [
    {
      title: "Alias — AI Facial Recognition Attendance System",
      badges: [],
      tech: ["React", "FastAPI", "Python", "Twilio", "Hugging Face Spaces", "Vercel"],
      description: "Role-based college portal with four dedicated dashboards (Student, Teacher, Principal, Parent) featuring QR + facial recognition attendance, AI anomaly detection, Twilio WhatsApp/SMS parent alerts, Web Speech API voice assistant, and live classroom seating heatmap.",
      github: "https://github.com/Ansika-Singh/Alias",
      live: "https://alias-self.vercel.app"
    },
    {
      title: "Agni AI — India-First AI-Powered 3D Home Designer",
      badges: [],
      tech: ["React", "Three.js", "Web Speech API", "Python", "AutoCAD DXF Export"],
      description: "AI 3D home designer with Vastu Shastra integration, BHK templates, multilingual voice commands, budget-aware Indian e-commerce furnishing recommendations, and Blueprint Mode with AutoCAD DXF/PDF export and sun path simulation.",
      github: "https://github.com/Ansika-Singh/Agni-AI",
      live: "https://agni-ai-pi.vercel.app"
    },
    {
      title: "Celine — Digital Khata & CRM for Indian Street Vendors",
      badges: [],
      tech: ["Next.js", "IndexedDB", "Service Workers", "Gemini API", "PWA"],
      description: "Offline-first, AI-powered Digital Khata (ledger) and POS/CRM for Indian street vendors and MSMEs with Udhar tracking, crash-safe atomic writes, hands-free English/Hindi voice navigation, tiered Gemini AI assistant, and Yojana Sahayak scheme matcher.",
      github: "https://github.com/Ansika-Singh/celine-app",
      live: "https://celine-app.vercel.app"
    },
    {
      title: "Nexus — Semantic People Discovery Platform",
      badges: [],
      tech: ["React", "FastAPI", "Claude AI", "REST APIs"],
      description: "Semantic people discovery and AI outreach platform with backend-connected API calls, advanced multi-criteria filtering, AI-generated personalized outreach messages, and a clean multi-accent UI.",
      github: "https://github.com/Ansika-Singh/Nexus",
      live: "https://nexus-taupe-sigma.vercel.app"
    }
  ];

  return (
    <section 
      id="projects"
      className="w-full relative"
    >
      <SectionHeading eyebrow="My Projects" title="Featured Projects" />

      {/* Highlighted Award-Winning Projects */}
      <div className="mb-8 sm:mb-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.18em] uppercase text-[#9F1239] bg-[#FDF0F2] border border-[#E5B8C2] px-3 py-1 rounded-full">
            🏆 Award-Winning Projects
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {winningProjects.map((project, index) => (
            <ProjectCard key={index} project={project} highlighted />
          ))}
        </div>
      </div>

      {/* Other Projects */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#6B4F55]">
            More Projects
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {otherProjects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
