"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SAMPLE_TESTIMONIALS } from "@/data/landingData";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((i) => (i - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length);
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % SAMPLE_TESTIMONIALS.length);
  };

  const current = SAMPLE_TESTIMONIALS[activeIndex];

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Feedback Layout <span className="gradient-text">Preview</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
            These entries are clearly marked sample placeholders for development preview.
            Replace them with verified customer reviews before publishing.
          </p>
        </motion.div>

        <div className="glass-card relative mt-10 overflow-hidden rounded-3xl p-7 sm:p-10">
          <Quote className="pointer-events-none absolute right-6 top-6 h-16 w-16 text-violet-500/15" />

          <div className="min-h-[168px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.25 }}
              >
                <span className="inline-flex rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 text-[11px] font-medium text-cyan-300">
                  {current.track}
                </span>
                <p className="mt-5 font-display text-lg leading-relaxed text-slate-100 sm:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-white">{current.name}</p>
                  <p className="text-xs text-slate-400">{current.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-slate-800/80 pt-5">
            <div className="flex items-center gap-2">
              {SAMPLE_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View sample testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-7 bg-gradient-to-r from-violet-400 to-cyan-400"
                      : "w-2 bg-slate-700 hover:bg-slate-600"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
