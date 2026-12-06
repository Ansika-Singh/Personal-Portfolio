"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PersonalGallerySection() {
  const photos = [
    { src: "/gallery/gallery_1.png", title: "Tech Hackathon Collaboration" },
    { src: "/gallery/gallery_2.png", title: "Focused Coding Session" },
    { src: "/gallery/gallery_3.png", title: "Building in the Zone" },
    { src: "/gallery/gallery_4.jpg", title: "CropIQ Project Presentation" },
    { src: "/gallery/gallery_5.jpg", title: "Team Brainstorming & Development" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % photos.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [photos.length]);

  return (
    <section id="personal-gallery" className="w-full relative mt-8 sm:mt-16 mb-8 sm:mb-16">
      <div className="mb-8 sm:mb-12">
        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2 sm:mb-4 flex items-center gap-3">
          <span className="w-8 sm:w-12 h-[2px] bg-gradient-to-r from-pink-400 via-[#F4C2A6] to-sky-400"></span>
          Personal Gallery
        </h3>
        <p className="text-slate-500 text-xs sm:text-sm tracking-widest uppercase mb-6 sm:mb-10">Behind the scenes moments</p>
      </div>

      <div className="relative w-full h-[260px] sm:h-[380px] md:h-[440px] lg:h-[500px] flex justify-center items-center bg-[#FFFBF8]/80 border border-pink-200/80 rounded-2xl p-2 sm:p-4 md:p-8 overflow-hidden shadow-[0_10px_30px_rgba(219,154,154,0.12)]">
        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 z-40 p-2 sm:p-2.5 rounded-full bg-white/90 hover:bg-pink-50 border border-pink-200 text-slate-800 backdrop-blur-md transition-all shadow-md active:scale-95"
          aria-label="Previous Photo"
        >
          <ChevronLeft size={20} />
        </button>

        <button 
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 z-40 p-2 sm:p-2.5 rounded-full bg-white/90 hover:bg-sky-50 border border-sky-200 text-slate-800 backdrop-blur-md transition-all shadow-md active:scale-95"
          aria-label="Next Photo"
        >
          <ChevronRight size={20} />
        </button>

        <AnimatePresence initial={false}>
          {photos.map((photo, index) => {
            // Find position relative to currentIndex
            let offset = index - currentIndex;
            
            // Adjust for infinite wrap-around
            if (offset < -Math.floor(photos.length / 2)) {
              offset += photos.length;
            } else if (offset > Math.floor(photos.length / 2)) {
              offset -= photos.length;
            }

            // Define animation states for coverflow
            let xPos = "0%";
            let zIndex = 10;
            let scale = 0.6;
            let opacity = 0;

            if (offset === 0) {
              xPos = "0%";
              zIndex = 30;
              scale = 1;
              opacity = 1;
            } else if (offset === 1) {
              xPos = "75%";
              zIndex = 20;
              scale = 0.8;
              opacity = 0.4;
            } else if (offset === -1) {
              xPos = "-75%";
              zIndex = 20;
              scale = 0.8;
              opacity = 0.4;
            } else if (offset > 1) {
              xPos = "140%";
              zIndex = 10;
              scale = 0.5;
              opacity = 0;
            } else if (offset < -1) {
              xPos = "-140%";
              zIndex = 10;
              scale = 0.5;
              opacity = 0;
            }

            return (
              <motion.div
                key={photo.src}
                initial={false}
                animate={{ 
                  x: xPos, 
                  scale, 
                  zIndex, 
                  opacity 
                }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute w-[86%] sm:w-[70%] md:w-[60%] lg:w-[55%] aspect-video rounded-xl overflow-hidden border border-pink-200 shadow-[0_15px_35px_rgba(148,163,184,0.22)] bg-white flex justify-center items-center"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover"
                />
                
                <div 
                  className={`absolute bottom-2 sm:bottom-4 left-2 sm:left-4 transition-opacity duration-500 ${offset === 0 ? "opacity-100 delay-200" : "opacity-0"}`}
                >
                  <span className="text-[9px] sm:text-xs font-bold tracking-wider sm:tracking-widest uppercase text-slate-800 bg-[#FFF8F5]/95 px-2.5 py-1 sm:px-4 sm:py-2 border border-pink-200 rounded-md backdrop-blur-md shadow-md line-clamp-1">
                    {photo.title}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === currentIndex ? "w-6 bg-sky-400" : "w-1.5 bg-slate-300"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
