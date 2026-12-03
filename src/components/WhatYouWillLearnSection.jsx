import React, { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import { TraditionalMandala } from "./BotanicalElements";
import { useLanguage } from "../context/LanguageContext";

const LEARNING_ILLUSTRATIONS = {
  handBalance: (
    <svg viewBox="0 0 64 64" fill="none" className="w-9 h-9 sm:w-11 sm:h-11 text-forest-900" aria-hidden="true">
      {/* Ground line */}
      <path d="M14 54h36" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.35" />
      {/* Hands & Arms */}
      <path d="M25 54V41l3-6m11 19V41l-3-6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Torso */}
      <path d="M28 35l4-10 4 10z" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Head */}
      <circle cx="32" cy="40" r="3.2" fill="currentColor" />
      {/* Vertical balanced legs */}
      <path d="M30 25L28 10m6 15l4-13" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      {/* Balance halo */}
      <circle cx="32" cy="10" r="2" fill="#D99A18" />
    </svg>
  ),
  flexibility: (
    <svg viewBox="0 0 64 64" fill="none" className="w-9 h-9 sm:w-11 sm:h-11 text-forest-900" aria-hidden="true">
      <path d="M12 50h40" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.35" />
      {/* Extended seated leg */}
      <path d="M18 48h28" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      {/* Torso arching forward gracefully */}
      <path d="M18 48c2-11 10-18 22-18" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      {/* Reaching arms */}
      <path d="M31 32l14 11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {/* Head */}
      <circle cx="42" cy="27" r="3.4" fill="currentColor" />
      {/* Flexibility arc */}
      <path d="M16 32c5-12 20-16 31-10" stroke="#D99A18" strokeWidth="1.8" strokeDasharray="3 3" strokeLinecap="round" />
    </svg>
  ),
  bodyControl: (
    <svg viewBox="0 0 64 64" fill="none" className="w-9 h-9 sm:w-11 sm:h-11 text-forest-900" aria-hidden="true">
      {/* Standing leg */}
      <path d="M32 34v19" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M27 53h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.35" />
      {/* Horizontal Warrior III torso & extended leg */}
      <path d="M13 30l19 4 17-3" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Arms extending forward */}
      <path d="M32 34l16-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {/* Head */}
      <circle cx="51" cy="25" r="3.3" fill="currentColor" />
      {/* Center of gravity ring */}
      <circle cx="32" cy="34" r="6" stroke="#D99A18" strokeWidth="1.8" strokeDasharray="3 2" />
    </svg>
  ),
  breathingControl: (
    <svg viewBox="0 0 64 64" fill="none" className="w-9 h-9 sm:w-11 sm:h-11 text-forest-900" aria-hidden="true">
      {/* Meditating silhouette */}
      <circle cx="32" cy="18" r="4" fill="currentColor" />
      <path d="M23 44c0-9 4-16 9-16s9 7 9 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M17 48c5-4 25-4 30 0" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      {/* Rhythmic breath waves */}
      <path d="M12 24c4-3 8 3 12 0m16 0c4-3 8 3 12 0" stroke="#D99A18" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M14 31c3-2 6 2 9 0m18 0c3-2 6 2 9 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
    </svg>
  ),
  bailout: (
    <svg viewBox="0 0 64 64" fill="none" className="w-9 h-9 sm:w-11 sm:h-11 text-forest-900" aria-hidden="true">
      <path d="M12 52h40" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.35" />
      {/* Controlled exit arc */}
      <path d="M20 20c12-6 24 4 26 22" stroke="#D99A18" strokeWidth="2.2" strokeDasharray="3.5 3" strokeLinecap="round" />
      <path d="M42 38l4 5 4-5" stroke="#D99A18" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Cartwheel / bailout figure */}
      <circle cx="28" cy="36" r="3.2" fill="currentColor" />
      <path d="M24 50l4-10 10-8m-10 8l-9-8m19 0l8-10m-8 10l6 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  pranayama: (
    <svg viewBox="0 0 64 64" fill="none" className="w-9 h-9 sm:w-11 sm:h-11 text-forest-900" aria-hidden="true">
      {/* Lotus base */}
      <path d="M16 49c5-4 27-4 32 0" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      {/* Torso */}
      <path d="M24 45l3-15h10l3 15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Mudra hand raised to nose */}
      <path d="M37 32l3 8-7-14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27 32l-4 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {/* Head */}
      <circle cx="32" cy="19" r="3.8" fill="currentColor" />
      {/* Prana energy lotus aura */}
      <path d="M32 8v4m-10 3l3 3m17-3l-3 3" stroke="#D99A18" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  yogaTheory: (
    <svg viewBox="0 0 64 64" fill="none" className="w-9 h-9 sm:w-11 sm:h-11 text-forest-900" aria-hidden="true">
      {/* Open classical text / manuscript */}
      <path d="M12 22c6-3 14-3 20 2 6-5 14-5 20-2v25c-6-3-14-3-20 2-6-5-14-5-20-2V22z" fill="currentColor" opacity="0.08" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M32 24v25" stroke="currentColor" strokeWidth="2.2" />
      {/* Text lines */}
      <path d="M17 29h9m-9 6h9m-9 6h7m12-12h9m-9 6h9m-9 6h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
      {/* Lotus emblem above manuscript */}
      <path d="M32 10c2.5 3.5 2.5 7 0 9-2.5-2-2.5-5.5 0-9zm-6 3c3 1 5 3.5 5 6-3 0-5-2.5-5-6zm12 0c-3 1-5 3.5-5 6 3 0 5-2.5 5-6z" fill="#D99A18" />
    </svg>
  ),
  beginnerYoga: (
    <svg viewBox="0 0 64 64" fill="none" className="w-9 h-9 sm:w-11 sm:h-11 text-forest-900" aria-hidden="true">
      {/* Rising sun */}
      <path d="M22 22a10 10 0 0 1 20 0" stroke="#D99A18" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 8v3m-12 4l2 2m22-2l-2 2" stroke="#D99A18" strokeWidth="2" strokeLinecap="round" />
      {/* Mountain / Sun Salutation Namaste pose */}
      <circle cx="32" cy="21" r="3.6" fill="currentColor" />
      <path d="M32 25v14m0-11l-7-6m7 6l7-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 39l-5 13m5-13l5 13" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M20 52h24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.35" />
    </svg>
  )
};

const LEARNING_CATEGORIES = [
  {
    id: "hand-balance",
    iconKey: "handBalance",
    title: "Hand Balance Training",
    titleKn: "ಹ್ಯಾಂಡ್ ಬ್ಯಾಲೆನ್ಸ್ ತರಬೇತಿ",
    subtitle: "Wrist conditioning, core alignment & inversions",
    subtitleKn: "ಮಣಿಕಟ್ಟು ಬಲವರ್ಧನೆ, ಕೋರ್ ಸ್ಥಿರತೆ ಮತ್ತು ಇನ್ವರ್ಶನ್"
  },
  {
    id: "flexibility",
    iconKey: "flexibility",
    title: "Flexibility Development",
    titleKn: "ನಮ್ಯತೆ ಅಭಿವೃದ್ಧಿ",
    subtitle: "Safe joint mobility & deep muscle lengthening",
    subtitleKn: "ಸುರಕ್ಷಿತ ಕೀಲು ಚಲನೆ ಮತ್ತು ಸ್ನಾಯುಗಳ ನಮ್ಯತೆ"
  },
  {
    id: "body-control",
    iconKey: "bodyControl",
    title: "Body Control",
    titleKn: "ದೇಹ ನಿಯಂತ್ರಣ",
    subtitle: "Neuromuscular stability & graceful posture flow",
    subtitleKn: "ದೇಹದ ಸಮತೋಲನ ಮತ್ತು ಸ್ಥಿರ ಆಸನ ನಿಯಂತ್ರಣ"
  },
  {
    id: "breathing-control",
    iconKey: "breathingControl",
    title: "Breathing Control",
    titleKn: "ಶ್ವಾಸ ನಿಯಂತ್ರಣ",
    subtitle: "Diaphragmatic rhythm & calm nervous balance",
    subtitleKn: "ಲಯಬದ್ಧ ಉಸಿರಾಟ ಮತ್ತು ಮನಸ್ಸಿನ ಶಾಂತತೆ"
  },
  {
    id: "handstand-bailout",
    iconKey: "bailout",
    title: "Handstand Bailout Techniques",
    titleKn: "ಹ್ಯಾಂಡ್‌ಸ್ಟ್ಯಾಂಡ್ ಸುರಕ್ಷಿತ ನಿರ್ಗಮನ",
    subtitle: "Fearless cartwheel exits & safe landing drills",
    subtitleKn: "ಭಯರಹಿತ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ಕೆಳಗಿಳಿಯುವ ತಂತ್ರಗಳು"
  },
  {
    id: "pranayama",
    iconKey: "pranayama",
    title: "Pranayama",
    titleKn: "ಪ್ರಾಣಾಯಾಮ",
    subtitle: "Classical Nadi Shodhana, Bhramari & pranic vitality",
    subtitleKn: "ನಾಡಿ ಶೋಧನ, ಭ್ರಮರಿ ಮತ್ತು ಪ್ರಾಣಶಕ್ತಿ ವರ್ಧನೆ"
  },
  {
    id: "yoga-theory",
    iconKey: "yogaTheory",
    title: "Yoga Theory",
    titleKn: "ಯೋಗ ಸಿದ್ಧಾಂತ",
    subtitle: "Ashtanga philosophy, anatomy & mindful living",
    subtitleKn: "ಅಷ್ಟಾಂಗ ಯೋಗ ತತ್ವಶಾಸ್ತ್ರ ಮತ್ತು ಜೀವನಶೈಲಿ"
  },
  {
    id: "beginner-yoga",
    iconKey: "beginnerYoga",
    title: "Beginner Yoga",
    titleKn: "ಆರಂಭಿಕ ಯೋಗ",
    subtitle: "Gentle foundational asanas & morning sadhana",
    subtitleKn: "ಸುಲಭ ಮೂಲ ಆಸನಗಳು ಮತ್ತು ದೈನಂದಿನ ಸಾಧನೆ"
  }
];

export default function WhatYouWillLearnSection() {
  const { language } = useLanguage();
  const isKn = language === "kn";
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 bg-cream-soft border-t border-b border-honey/20 relative overflow-hidden"
    >
      <TraditionalMandala className="absolute -top-24 -right-24 opacity-30 pointer-events-none" size={340} />
      <TraditionalMandala className="absolute -bottom-24 -left-24 opacity-30 pointer-events-none" size={340} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <SectionHeader
            badge={isKn ? "ಸಮಗ್ರ ಯೋಗ ಪಠ್ಯಕ್ರಮ" : "Structured Yogic Curriculum"}
            sanskrit={isKn ? "अभ्यास • ज्ञान • संतुलन" : "Abhyasa • Jnana • Santulana"}
            title={isKn ? "ನೀವು ಏನು ಕಲಿಯುವಿರಿ" : "What You Will Learn"}
            subtitle={
              isKn
                ? "ಶಾಸ್ತ್ರೀಯ ಹಠಯೋಗ, ಶ್ವಾಸ ವಿಜ್ಞಾನ ಮತ್ತು ದೇಹ ಸಮತೋಲನದ ಎಂಟು ಪ್ರಮುಖ ವಿಭಾಗಗಳಲ್ಲಿ ಹಂತ-ಹಂತದ ತರಬೇತಿ."
                : "Step-by-step mastery across eight foundational pillars of classical yoga, breath science, and body balance."
            }
          />
        </div>

        {/* 4-column x 2-row grid on desktop, 2 cards per row on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {LEARNING_CATEGORIES.map((item, idx) => (
            <div
              key={item.id}
              style={{ transitionDelay: isVisible ? `${idx * 70}ms` : "0ms" }}
              className={`group bg-white/95 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-honey/25 shadow-soft hover:shadow-elevated hover:border-honey/60 hover:-translate-y-1.5 transition-all duration-500 ease-out flex flex-col items-center text-center ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {/* Circular Icon Container */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cream border-2 border-honey/35 flex items-center justify-center mb-3.5 sm:mb-4 shadow-sm group-hover:scale-110 group-hover:bg-honey/15 group-hover:border-honey transition-all duration-300">
                {LEARNING_ILLUSTRATIONS[item.iconKey]}
              </div>

              <h3 className="font-heading text-sm sm:text-lg font-bold text-forest-900 group-hover:text-forest-700 transition-colors leading-snug mb-1.5">
                {isKn ? item.titleKn : item.title}
              </h3>

              <p className="text-[11px] sm:text-xs text-earth/75 leading-relaxed">
                {isKn ? item.subtitleKn : item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
