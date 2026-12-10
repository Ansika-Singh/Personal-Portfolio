"use client";
import React, { useEffect, useRef, useState } from "react";
import { Briefcase, Calendar, MapPin, X, Maximize2 } from "lucide-react";
import { SakuraIcon } from "@/components/ui/DemonSlayerMotifs";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  date: string;
  location: string;
  description: string[];
  skills: string[];
  proofImage?: string;
  proofLabel?: string;
}

export default function ExperienceSection() {
  const [selectedProof, setSelectedProof] = useState<{ src: string; label: string } | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [cardOpacities, setCardOpacities] = useState<number[]>([]);

  const experiences: ExperienceItem[] = [
    {
      id: "01",
      company: "Google Developers Club (GDG on Campus) – CIT",
      role: "Technical Team Lead – Web Development & DevOps",
      type: "Campus Leadership",
      date: "Oct 2026 – Present",
      location: "Cambridge Institute of Technology",
      description: [
        "Serving as the main Technical Team Lead for Web Development and DevOps at Google Developers Club (GDG on Campus / GDSC), Cambridge Institute of Technology.",
        "Architecting and leading campus web platforms, CI/CD automation pipelines, and cloud deployment workflows.",
        "Mentoring student developers, organizing technical workshops, and establishing engineering best practices across club projects."
      ],
      skills: ["Web Development", "DevOps", "Technical Leadership", "CI/CD", "Cloud Deployment", "Mentorship"],
      proofImage: "/achievements/gdg_cit_selection.jpg",
      proofLabel: "Official Lead Role Selection Email – GDG on Campus, CIT"
    },
    {
      id: "02",
      company: "Tryneu Global Solutions (OPC) Pvt. Ltd. (TechVruk)",
      role: "AI Developer Intern",
      type: "Internship",
      date: "Oct 2026 – Present",
      location: "Remote",
      description: [
        "Earned this internship by submitting ResearchPilot in the TechVruk AI Agentic System Hackathon, finishing among the Top 10 teams, and being directly contacted by the team.",
        "Awarded the Top Performer Certificate of Achievement in the AI Agentic System Challenge for exceptional creativity, high-quality content, and consistent contribution.",
        "Building, training, and evaluating machine learning and LLM-based models, prompt pipelines, RAG (Retrieval-Augmented Generation) systems, and model APIs.",
        "Collecting, cleaning, and preparing high-quality datasets and integrating AI components and microservices seamlessly into production products."
      ],
      skills: ["Large Language Models (LLMs)", "RAG", "Agentic AI", "Prompt Engineering", "Machine Learning", "Model APIs", "Python"],
      proofImage: "/achievements/techvruk_top_performer.png",
      proofLabel: "Top Performer Certificate – TechVruk (Tryneu Global)"
    },
    {
      id: "03",
      company: "Physics Wallah (PW)",
      role: "PW Campus Ambassador (Official Channel Partner)",
      type: "Campus Ambassador",
      date: "Sept 2026 – Present",
      location: "Cambridge Institute of Technology / Remote",
      description: [
        "Recognized and enrolled as an Official PW Channel Partner under the Physics Wallah (PW) Campus Ambassador Program.",
        "Representing Physics Wallah Ltd. on campus, promoting educational programs, courses, and learning initiatives.",
        "Driving student outreach, community engagement, and peer mentoring across campus."
      ],
      skills: ["Campus Ambassador", "Community Outreach", "Student Leadership", "Public Speaking", "Mentorship"],
      proofImage: "/achievements/pw_campus_ambassador.png",
      proofLabel: "Official PW Channel Partner & Campus Ambassador Certificate"
    },
    {
      id: "04",
      company: "PHICSIT InfoTech Pvt. Ltd.",
      role: "Founder's Office Intern",
      type: "Internship",
      date: "Sept 2026 – Present",
      location: "Remote",
      description: [
        "Involved in business strategy, operations, partnerships, research, and execution.",
        "Contributing directly to key initiatives and decision-making processes.",
        "Gaining exposure to startup operations, strategic thinking, and cross-functional collaboration."
      ],
      skills: ["Business Strategy", "Operations", "Partnerships", "Research", "Execution"]
    },
    {
      id: "05",
      company: "Open Source Connect India 2026",
      role: "Project Admin & Next.js Developer",
      type: "Open Source Leadership",
      date: "Aug 2026 – Present",
      location: "Remote",
      description: [
        "Serving as Project Admin for Open Source Connect India 2026, leading repository governance and community initiatives.",
        "Building and optimizing responsive Next.js platforms to drive developer adoption and open source collaboration.",
        "Reviewing pull requests, mentoring contributors, and establishing clean coding and system architecture standards."
      ],
      skills: ["Project Administration", "Next.js", "React", "Open Source", "System Design", "Community Leadership"]
    },
    {
      id: "06",
      company: "Social Winter of Code (SWOC)",
      role: "Open Source Contributor",
      type: "Open Source",
      date: "2026",
      location: "Remote",
      description: [
        "Active contributor at Social Winter of Code (SWOC), making impactful contributions to real-world open-source repositories.",
        "Implemented features, optimized UI performance, and resolved core issues across full-stack codebases.",
        "Collaborated closely with maintainers following git workflows, CI/CD pipelines, and high code quality standards."
      ],
      skills: ["Open Source", "Git & GitHub", "React", "JavaScript", "Problem Solving", "Collaboration"]
    },
    {
      id: "07",
      company: "NoviTech R&D",
      role: "Full Stack Development Intern",
      type: "Internship",
      date: "July 2026 – August 2026",
      location: "Coimbatore / Remote",
      description: [
        "Immersed in a comprehensive, learning-based internship focusing on advanced Web Development.",
        "Gained hands-on experience and deep architectural insights into the MERN stack (MongoDB, Express, React, Node.js).",
        "Developed scalable full-stack application structures and refined backend logic."
      ],
      skills: ["MERN Stack", "MongoDB", "Express.js", "React.js", "Node.js"]
    },
    {
      id: "08",
      company: "DevStack Technologies",
      role: "Web Developer Intern",
      type: "Internship",
      date: "June 2026",
      location: "Remote",
      description: [
        "Developed real-world web projects utilizing modern HTML, CSS, and JavaScript.",
        "Demonstrated strong enthusiasm and dedication to building highly responsive user interfaces.",
        "Awarded the Outstanding Intern Award for impactful contributions and rapid skill acquisition."
      ],
      skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
    },
    {
      id: "09",
      company: "InAmigos Foundation",
      role: "Visual Design & Content Intern",
      type: "Internship",
      date: "Jan 2026 – Feb 2026",
      location: "Remote",
      description: [
        "Completed a dual-focused internship spanning visual design and content writing disciplines.",
        "Orchestrated cohesive design narratives for digital campaigns.",
        "Crafted engaging content, uniting creative visual strategy with compelling and persuasive copy."
      ],
      skills: ["Visual Design", "Content Writing", "Creative Strategy", "Copywriting"]
    }
  ];

  useEffect(() => {
    let rafId: number | null = null;

    const updateOpacities = () => {
      rafId = null;
      const w = window.innerWidth;
      const stickyTop = w >= 768 ? 96 : w >= 640 ? 88 : 78;
      const fadeEnd = stickyTop + 30;
      const fadeStart = stickyTop + 190;

      const nextOpacities = experiences.map((_, idx) => {
        if (idx === experiences.length - 1) return 1;
        const nextEl = cardRefs.current[idx + 1];
        if (!nextEl) return 1;
        const nextTop = nextEl.getBoundingClientRect().top;
        if (nextTop >= fadeStart) return 1;
        if (nextTop <= fadeEnd) return 0;
        return (nextTop - fadeEnd) / (fadeStart - fadeEnd);
      });

      setCardOpacities(nextOpacities);
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateOpacities);
      }
    };

    updateOpacities();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [experiences.length]);

  return (
    <section id="experience" className="w-full relative mt-4 sm:mt-8 mb-4 sm:mb-8 overflow-x-clip selection:bg-[#E11D48]/30">
      <div className="mb-10 sm:mb-16 md:mb-20 flex flex-col items-center text-center px-2">
        <div className="flex items-center gap-2 mb-2">
          <SakuraIcon className="w-4 h-4 text-[#F48FB1]" />
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[#E6B88A]">
            My Journey
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-black text-[#FFFBF5] tracking-tight mb-4">
          Professional Trajectory
        </h2>
        <div className="flex items-center gap-4 mb-3">
          <div className="h-[1.5px] w-8 sm:w-12 bg-[#E11D48]"></div>
          <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3rem] uppercase text-[#F48FB1] font-bold">
            Experience &amp; Impact
          </p>
          <div className="h-[1.5px] w-8 sm:w-12 bg-[#E6B88A]"></div>
        </div>
        <p className="text-xs italic text-[#EADBC8]/75">
          &ldquo;Growth begins the moment you step beyond what you already know.&rdquo;
        </p>
      </div>

      <div className="w-full mx-auto relative pb-8 sm:pb-16 md:pb-24">
        {experiences.map((exp, index) => {
          const zIndex = 10 + index;
          const opacity = cardOpacities[index] ?? 1;
          const isHidden = opacity <= 0.02;

          return (
            <div 
              key={exp.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{
                zIndex,
                opacity,
                visibility: isHidden ? "hidden" : "visible",
                pointerEvents: isHidden ? "none" : "auto",
              }}
              className={`sticky top-[78px] sm:top-[88px] md:top-[96px] transition-opacity duration-150 ${
                index === experiences.length - 1 ? 'mb-0' : 'mb-24 sm:mb-32 md:mb-40'
              }`}
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#1A0B11] border border-[#C83E59]/40 shadow-[0_12px_36px_rgba(0,0,0,0.7)] transition-colors duration-500 hover:border-[#F48FB1]/70 group min-h-[440px] sm:min-h-[430px] flex flex-col">
                
                {/* Header */}
                <div className="bg-gradient-to-r from-[#2D101B] via-[#220C14] to-[#17090E] border-b border-[#C83E59]/30 px-4 sm:px-6 md:px-10 py-3 sm:py-3.5 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <span className="text-xs sm:text-sm font-bold tracking-wider sm:tracking-widest uppercase text-[#F48FB1] truncate">
                      {exp.id} // {exp.company.toUpperCase()}
                    </span>
                    <div className="hidden lg:block w-4 h-[1px] bg-[#E6B88A]/50 shrink-0"></div>
                    <span className="hidden lg:inline text-[11px] tracking-wider uppercase text-[#EADBC8]/75 truncate">
                      {exp.role}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[#FBCFE8] px-2 sm:px-2.5 py-0.5 border border-[#C83E59]/45 bg-[#12070B] rounded-full">
                      {exp.type}
                    </span>
                    <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase text-[#E6B88A] bg-[#E11D48]/15 border border-[#E6B88A]/30 px-2.5 py-0.5 rounded-full">
                      <Briefcase className="w-2.5 h-2.5 text-[#F48FB1]" />
                      Role
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 sm:p-6 md:p-8 lg:p-10">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 md:gap-6 mb-4 sm:mb-6">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-lg sm:text-2xl md:text-3xl font-bold text-[#FFFBF5] tracking-tight mb-1 sm:mb-2">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-sm sm:text-base md:text-lg font-semibold text-[#F48FB1]">
                          {exp.company}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-start gap-1.5 sm:gap-2 text-xs text-[#EADBC8]/85 shrink-0 md:min-w-[235px]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E11D48] shrink-0" />
                        <span className="whitespace-nowrap">{exp.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E6B88A] shrink-0" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-[1px] bg-gradient-to-r from-[#E11D48]/60 via-[#E6B88A]/40 to-transparent mb-4 sm:mb-6"></div>

                  <ul className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-base text-[#F5E6DC]/90 leading-relaxed">
                        <span className="text-[#F48FB1] text-base sm:text-lg leading-none mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.proofImage && (
                    <div className="mb-6 sm:mb-8">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedProof({
                            src: exp.proofImage!,
                            label: exp.proofLabel || `${exp.company} — ${exp.role}`,
                          })
                        }
                        className="group/proof flex items-center gap-3 sm:gap-4 w-full sm:w-auto text-left bg-[#281019] hover:bg-[#341420] border border-[#C83E59]/45 hover:border-[#E6B88A]/70 rounded-xl p-2.5 sm:p-3 transition-all"
                      >
                        <div className="relative w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden border border-[#E6B88A]/40 bg-black shrink-0">
                          <img
                            src={exp.proofImage}
                            alt={exp.proofLabel || exp.company}
                            className="w-full h-full object-cover group-hover/proof:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs sm:text-sm font-semibold text-[#FFFBF5] group-hover/proof:text-[#F48FB1] transition-colors truncate">
                            {exp.proofLabel || "View Official Selection / Certificate"}
                          </span>
                          <span className="text-[11px] text-[#EADBC8]/75 flex items-center gap-1 mt-0.5">
                            <Maximize2 className="w-3 h-3 text-[#E6B88A]" />
                            Click to view screenshot / certificate
                          </span>
                        </div>
                      </button>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-2">
                    {exp.skills.map((skill, i) => (
                      <span 
                        key={i}
                        className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-[#EADBC8] bg-[#12070B] border border-[#C83E59]/35 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-md group-hover:border-[#E6B88A]/50 group-hover:text-[#FFFBF5] transition-all shadow-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedProof && (
        <div
          className="fixed inset-0 z-50 bg-[#0D0508]/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProof(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#1A0B11] border border-[#C83E59]/50 rounded-2xl p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-3 px-1">
              <p className="text-xs sm:text-sm font-semibold text-[#F48FB1] truncate">
                {selectedProof.label}
              </p>
              <button
                type="button"
                onClick={() => setSelectedProof(null)}
                className="p-1.5 rounded-full bg-[#2D101B] hover:bg-[#9F1239] text-[#FFFBF5] transition-colors"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-full max-h-[75vh] overflow-auto rounded-xl bg-black flex justify-center">
              <img
                src={selectedProof.src}
                alt={selectedProof.label}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}

      <div className="font-serif absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14vw] font-black text-[#E11D48]/[0.04] pointer-events-none select-none tracking-tighter">
        EXPERIENCE
      </div>
    </section>
  );
}
