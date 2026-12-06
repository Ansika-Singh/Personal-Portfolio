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
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[94%] sm:w-auto max-w-4xl flex flex-col items-center">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full sm:w-auto bg-[#160A0F]/90 backdrop-blur-md border border-[#C83E59]/35 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-[0_10px_30px_rgba(17,7,11,0.55)] flex items-center justify-between sm:justify-center gap-3 sm:gap-5 lg:gap-7"
      >
        <a
          href="#hero"
          onClick={(e) => handleScroll(e, "#hero")}
          className="hidden sm:inline-flex items-center gap-1.5 font-serif text-sm font-bold text-[#F8EDE3] hover:text-[#F48FB1] transition-colors whitespace-nowrap"
        >
          <SakuraIcon className="w-4 h-4 text-[#F48FB1]" />
          <span>Ansika</span>
        </a>

        {/* Desktop & Tablet Links */}
        <ul className="hidden md:flex items-center gap-4 lg:gap-6 whitespace-nowrap">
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
          className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#9F1239] via-[#E11D48] to-[#BE123C] hover:from-[#BE123C] hover:to-[#F43F5E] border border-[#E6B88A]/45 text-[#FFFBF5] text-xs sm:text-sm font-bold px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all shadow-[0_0_18px_rgba(225,29,72,0.4)] hover:shadow-[0_0_24px_rgba(244,143,177,0.55)] whitespace-nowrap"
        >
          <Download size={14} className="sm:w-4 sm:h-4" />
          <span>Resume</span>
        </a>
      </motion.nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 w-full bg-[#160A0F]/95 backdrop-blur-xl border border-[#C83E59]/40 rounded-2xl p-4 shadow-2xl flex flex-col gap-1"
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
