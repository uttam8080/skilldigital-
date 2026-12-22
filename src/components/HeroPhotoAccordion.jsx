"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const HERO_STAGES = [
  {
    step: "01",
    title: "AI & LLMs",
    subtitle: "Prompting, research & creative workflows",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80&auto=format&fit=crop",
  },
  {
    step: "02",
    title: "Growth & SEO",
    subtitle: "Audience building & search traffic",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&auto=format&fit=crop",
  },
  {
    step: "03",
    title: "Automation",
    subtitle: "No-code systems & AI agents",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80&auto=format&fit=crop",
  },
  {
    step: "04",
    title: "Build & Earn",
    subtitle: "Web dev & freelancing mastery",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=80&auto=format&fit=crop",
  },
];

export default function HeroPhotoAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      className="flex h-[300px] w-full gap-2.5 sm:h-[360px] lg:h-[400px]"
      role="group"
      aria-label="Four learning stages photo accordion"
    >
      {HERO_STAGES.map((stage, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={stage.step}
            type="button"
            onClick={() => setActiveIndex(idx)}
            onMouseEnter={() => setActiveIndex(idx)}
            aria-expanded={isActive}
            aria-label={`${stage.step} ${stage.title}: ${stage.subtitle}`}
            className={`group relative h-full overflow-hidden rounded-3xl border text-left transition-[flex,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus:ring-2 focus:ring-cyan-400/60 ${
              isActive
                ? "flex-[3.6] border-violet-400/50 shadow-[0_24px_60px_-20px_rgba(139,92,246,0.5)]"
                : "flex-[1] border-white/15 hover:border-white/35"
            }`}
          >
            {/* Background Photo */}
            <img
              src={stage.image}
              alt={stage.title}
              draggable={false}
              className={`h-full w-full object-cover object-center transition-transform duration-700 ${
                isActive ? "scale-105 opacity-100" : "scale-100 opacity-65 group-hover:opacity-85"
              }`}
            />

            {/* Dark Readability Gradient */}
            <div
              className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                isActive
                  ? "bg-gradient-to-t from-black/90 via-black/30 to-black/15"
                  : "bg-gradient-to-t from-black/85 via-black/50 to-black/30"
              }`}
            />

            {/* Step Badge */}
            <span
              className={`absolute left-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-semibold backdrop-blur-md transition-colors duration-300 sm:left-4 sm:top-4 ${
                isActive
                  ? "border-cyan-300/60 bg-violet-600/80 text-white"
                  : "border-white/25 bg-black/45 text-slate-200"
              }`}
            >
              {stage.step}
            </span>

            {/* Active Horizontal Caption */}
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 p-4 transition-all duration-400 sm:p-5 ${
                isActive
                  ? "translate-y-0 opacity-100 delay-100"
                  : "translate-y-3 opacity-0"
              }`}
            >
              <h3 className="whitespace-nowrap font-display text-lg text-white sm:text-xl">
                {stage.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-slate-200/90 sm:text-sm">
                {stage.subtitle}
              </p>
            </div>

            {/* Collapsed Vertical Label */}
            <div
              className={`pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 sm:block transition-opacity duration-300 ${
                isActive ? "opacity-0" : "opacity-90"
              }`}
            >
              <span
                className="block whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-white/90"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                {stage.title}
              </span>
            </div>
          </button>
        );
      })}
    </motion.div>
  );
}
