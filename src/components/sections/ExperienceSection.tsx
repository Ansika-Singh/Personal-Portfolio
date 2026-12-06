"use client";
import React, { useState } from "react";
import { Briefcase, Calendar, MapPin, X, Maximize2 } from "lucide-react";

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
      proofImage: "/achievements/gdg_cit_selection.png",
      proofLabel: "Selection Email Screenshot – GDG on Campus, CIT"
    },
    {
      id: "02",
      company: "TechVruk",
      role: "Technical & AI Systems Intern",
      type: "Internship",
      date: "Oct 2026 – Present",
      location: "Remote",
      description: [
        "Earned this internship by participating in a hackathon, finishing among the Top 10 teams, and being directly contacted by TechVruk.",
        "Awarded the Top Performer Certificate of Achievement in the AI Agentic System Challenge for exceptional creativity, high-quality content, and consistent contribution.",
        "Building AI agentic workflows, technical research, and community-driven engineering solutions."
      ],
      skills: ["Agentic AI Systems", "Hackathon Top 10", "LLMs", "AI Engineering", "Technical Content"],
      proofImage: "/achievements/techvruk_top_performer.png",
      proofLabel: "Top Performer Certificate – TechVruk AI Agentic System Challenge"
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
      company: "Tryneu Global Solutions (OPC) Pvt. Ltd.",
      role: "AI Developer Intern",
      type: "Internship",
      date: "Oct 2026 – Present",
      location: "Remote",
      description: [
        "Building, training, and evaluating machine learning and LLM-based models tailored to platform use cases.",
        "Developing AI features including prompt pipelines, RAG (Retrieval-Augmented Generation) systems, and model APIs.",
        "Collecting, cleaning, and preparing high-quality datasets for lead generation, fine-tuning, and model evaluation.",
        "Integrating AI components and microservices seamlessly with production products and platforms."
      ],
      skills: ["Large Language Models (LLMs)", "RAG", "Prompt Engineering", "Machine Learning", "Model APIs", "Python"]
    },
    {
      id: "05",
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
      id: "06",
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
      id: "07",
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
      id: "08",
      company: "One Tappe (Tappverse)",
      role: "Back End Developer",
      type: "Active Role",
      date: "Aug 2026 – Present",
      location: "Remote",
      description: [
        "Contributing to MERN stack web development and robust system architecture.",
        "Engineering REST APIs for seamless data flow and integration.",
        "Implementing AI/LLM-powered recommendation and support features to enhance user experience."
      ],
      skills: ["MERN Stack", "System Design", "REST APIs", "Node.js", "AI Integration"]
    },
    {
      id: "09",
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
      id: "10",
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
      id: "11",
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

  return (
    <section id="experience" className="w-full relative mt-12 sm:mt-20 mb-12 sm:mb-20 overflow-hidden selection:bg-cyan-500/30">
      <div className="mb-12 sm:mb-20 md:mb-24 flex flex-col items-center text-center px-2">
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-4">
          Professional Trajectory
        </h2>
        <div className="flex items-center gap-4 opacity-60">
          <div className="h-[1px] w-8 sm:w-12 bg-cyan-500"></div>
          <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3rem] uppercase text-cyan-400 font-bold">
            Experience & Impact
          </p>
          <div className="h-[1px] w-8 sm:w-12 bg-cyan-500"></div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto relative pb-8 sm:pb-16 md:pb-28">
        {experiences.map((exp, index) => {
          // Dynamic calculation for desktop sticky stacking
          const topPosition = 80 + index * 38;
          const zIndex = 10 + index;
          
          return (
            <div 
              key={exp.id}
              style={{
                zIndex,
                ['--sticky-top' as string]: `${topPosition}px`
              }}
              className={`relative md:sticky md:[top:var(--sticky-top)] transition-all duration-300 ${
                index === experiences.length - 1 ? 'mb-0' : 'mb-6 sm:mb-10 md:mb-28'
              }`}
            >
              <div className="relative overflow-hidden rounded-2xl bg-zinc-950 border border-white/10 shadow-[0_-10px_30px_rgba(0,0,0,0.6)] md:shadow-[0_-15px_40px_rgba(0,0,0,0.8)] transition-all duration-500 hover:border-cyan-500/60 group">
                
                {/* Header */}
                <div className="bg-zinc-900 border-b border-white/5 px-4 sm:px-6 md:px-10 py-3 sm:py-3.5 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-xs sm:text-sm font-bold tracking-wider sm:tracking-widest uppercase text-cyan-400">
                      {exp.id} // {exp.company.toUpperCase()}
                    </span>
                    <div className="hidden sm:block w-4 h-[1px] bg-cyan-500/40"></div>
                    <span className="hidden sm:inline text-[11px] tracking-wider uppercase text-zinc-400">
                      {exp.role}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-cyan-400 px-2 sm:px-2.5 py-0.5 border border-cyan-500/30 bg-[#0a0b0e] rounded-full">
                      {exp.type}
                    </span>
                    <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase text-white bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
                      <Briefcase className="w-2.5 h-2.5 text-cyan-400" />
                      Role
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 sm:p-6 md:p-10">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 md:gap-4 mb-4 sm:mb-6">
                    <div>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight mb-1 sm:mb-2">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-base sm:text-lg font-medium text-cyan-400">
                          {exp.company}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-row md:flex-col items-center md:items-end flex-wrap gap-3 md:gap-2 text-xs text-zinc-400">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-500 shrink-0" />
                        <span>{exp.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-500 shrink-0" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-[1px] bg-gradient-to-r from-cyan-500/40 via-white/10 to-transparent mb-4 sm:mb-6"></div>

                  <ul className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-base text-zinc-300 leading-relaxed">
                        <span className="text-cyan-500 text-base sm:text-lg leading-none mt-0.5">•</span>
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
                        className="group/proof flex items-center gap-3 sm:gap-4 w-full sm:w-auto text-left bg-zinc-900/70 hover:bg-zinc-900 border border-white/10 hover:border-cyan-500/50 rounded-xl p-2.5 sm:p-3 transition-all"
                      >
                        <div className="relative w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden border border-white/10 bg-black shrink-0">
                          <img
                            src={exp.proofImage}
                            alt={exp.proofLabel || exp.company}
                            className="w-full h-full object-cover group-hover/proof:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs sm:text-sm font-semibold text-white group-hover/proof:text-cyan-400 transition-colors truncate">
                            {exp.proofLabel || "View Official Selection / Certificate"}
                          </span>
                          <span className="text-[11px] text-zinc-400 flex items-center gap-1 mt-0.5">
                            <Maximize2 className="w-3 h-3 text-cyan-400" />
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
                        className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-zinc-400 bg-[#0a0b0e] border border-white/10 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-md group-hover:border-cyan-500/30 group-hover:text-white transition-all shadow-sm"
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
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProof(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-zinc-950 border border-white/15 rounded-2xl p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-3 px-1">
              <p className="text-xs sm:text-sm font-semibold text-cyan-400 truncate">
                {selectedProof.label}
              </p>
              <button
                type="button"
                onClick={() => setSelectedProof(null)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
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

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14vw] font-black text-white/[0.02] pointer-events-none select-none tracking-tighter">
        EXPERIENCE
      </div>
    </section>
  );
}
