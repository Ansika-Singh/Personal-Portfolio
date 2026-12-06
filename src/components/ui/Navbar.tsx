"use client";
import React, { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SakuraIcon } from "@/components/ui/DemonSlayerMotifs";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contributions", href: "#contributions" },
    { name: "Honors", href: "#honors" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[#12070B]/92 backdrop-blur-md border-b border-[#C83E59]/35 shadow-[0_8px_28px_rgba(12,4,8,0.5)]">
      <motion.nav 
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-3 flex items-center justify-between gap-4"
      >
        <a
          href="#hero"
          onClick={(e) => handleScroll(e, "#hero")}
          className="inline-flex items-center gap-2 font-serif text-base sm:text-lg font-bold text-[#F8EDE3] hover:text-[#F48FB1] transition-colors whitespace-nowrap shrink-0"
        >
          <SakuraIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#F48FB1]" />
          <span>Ansika Singh</span>
        </a>

        {/* Desktop & Tablet Links */}
        <ul className="hidden md:flex items-center gap-4 lg:gap-7 whitespace-nowrap">
          {links.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                onClick={(e) => handleScroll(e, link.href)}
                className="text-xs lg:text-sm font-medium text-[#EADBC8] hover:text-[#F48FB1] transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center gap-1.5 text-xs font-semibold text-[#F8EDE3] hover:text-[#F48FB1] bg-[#2B1019] border border-[#C83E59]/40 px-3 py-1.5 rounded-full"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            <span>Menu</span>
          </button>
          
          {/* Resume Action */}
          <a 
            href="/Ansika_Singh_Resume.pdf" 
            download="Ansika_Singh_Resume.pdf"
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#9F1239] via-[#E11D48] to-[#BE123C] hover:from-[#BE123C] hover:to-[#F43F5E] border border-[#E6B88A]/45 text-[#FFFBF5] text-xs sm:text-sm font-bold px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all shadow-[0_0_16px_rgba(225,29,72,0.35)] hover:shadow-[0_0_24px_rgba(244,143,177,0.55)] whitespace-nowrap"
          >
            <Download size={14} className="sm:w-4 sm:h-4" />
            <span>Resume</span>
          </a>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden w-full bg-[#160A0F]/98 backdrop-blur-xl border-t border-[#C83E59]/30 px-4 py-3 shadow-2xl flex flex-col gap-1"
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-sm font-medium text-[#F8EDE3] hover:text-[#F48FB1] px-3 py-2.5 rounded-lg hover:bg-[#2B1019] transition-all"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
