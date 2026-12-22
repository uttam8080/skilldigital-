"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, ChevronRight, X } from "lucide-react";
import { BRAND, CATEGORIES } from "@/data/landingData";

gsap.registerPlugin(ScrollTrigger);

export default function CategoriesSection() {
  const sectionRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [modalCategory, setModalCategory] = useState(null);

  const count = CATEGORIES.length;
  const current = CATEGORIES[selectedIndex] || CATEGORIES[0];

  // Pin section on desktop so scrolling steps through all 8 headings before moving to the next section
  useEffect(() => {
    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${(count - 1) * 320}`,
        pin: true,
        pinSpacing: true,
        scrub: 0.25,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(
            count - 1,
            Math.max(0, Math.round(self.progress * (count - 1)))
          );
          setSelectedIndex((prev) => (prev === idx ? prev : idx));
        },
      });
    });

    return () => mm.revert();
  }, [count]);

  const progressPercent = ((selectedIndex + 1) / count) * 100;

  return (
    <section
      id="categories"
      className="relative overflow-hidden pt-16 sm:pt-20"
    >
      {/* Unpinned Heading — scrolls naturally away before the Arc List pins */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl pb-8 text-center lg:pb-6"
        >
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-[38px] lg:leading-tight">
            Eight Practical Tracks.{" "}
            <span className="gradient-text">One Library.</span>
          </h2>
          <p className="mt-2.5 text-sm text-slate-400 sm:text-base">
            Scroll to move through all eight tracks one by one. Click the active title or image
            to view the topics inside.
          </p>
        </motion.div>
      </div>

      {/* Pinned Stage ONLY: Left Image + Right Arc List + Progress Bar (no heading inside!) */}
      <div
        ref={sectionRef}
        className="flex flex-col justify-center pb-16 lg:h-screen lg:pt-[72px] lg:pb-6"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Clean Pure Image Preview */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setModalCategory(current)}
              aria-label={`Open ${current.title} topics`}
              className="group relative mx-auto block aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-3xl bg-slate-200 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.3)] focus:outline-none focus:ring-2 focus:ring-indigo-500/60 lg:max-h-[395px] lg:max-w-[340px]"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </AnimatePresence>
            </button>
          </div>

          {/* RIGHT: Clean Radial Arc List (shows 1 crisp active + before & after subtly) */}
          <div className="lg:col-span-7">
            <div
              className="relative hidden h-[320px] w-full overflow-hidden lg:flex lg:items-center"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
              }}
              role="tablist"
              aria-label="Category tracks arc list"
            >
              <div className="relative h-full w-full">
                {CATEGORIES.map((category, idx) => {
                  const offset = idx - selectedIndex;
                  const absOffset = Math.abs(offset);
                  const isActive = offset === 0;
                  const isVisible = absOffset <= 1;

                  const angleDeg = offset * 8;
                  const yPos = offset * 88;
                  const xPos = isActive ? 0 : 28;
                  const opacity = isActive ? 1 : absOffset === 1 ? 0.36 : 0;

                  return (
                    <motion.button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        if (isActive) {
                          setModalCategory(category);
                        } else {
                          setSelectedIndex(idx);
                        }
                      }}
                      animate={{
                        x: xPos,
                        y: yPos,
                        rotate: angleDeg,
                        scale: isActive ? 1.12 : 0.78,
                        opacity: isActive ? 1 : absOffset === 1 ? 0.32 : 0,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 26,
                      }}
                      style={{
                        top: "50%",
                        left: "36px",
                        marginTop: "-32px",
                        transformOrigin: "left center",
                        pointerEvents: isVisible ? "auto" : "none",
                      }}
                      className="group absolute flex flex-col items-start text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        <ChevronRight
                          className={`-ml-7 h-5 w-5 shrink-0 text-indigo-600 transition-opacity duration-200 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        <span
                          className={`whitespace-nowrap font-display transition-all duration-300 ${
                            isActive
                              ? "text-3xl font-bold text-slate-950 xl:text-[34px]"
                              : "text-xl font-normal text-slate-500 group-hover:text-slate-800 xl:text-2xl"
                          }`}
                        >
                          {category.title}
                        </span>
                      </div>
                      {isActive && (
                        <motion.span
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-1.5 pl-1 text-xs font-medium text-indigo-600"
                        >
                          {category.badge} &bull; {category.videoCount} sample videos &mdash; click to explore
                        </motion.span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Subtle Track Progress Bar (desktop) */}
            <div className="mt-4 hidden items-center gap-3 pl-9 lg:flex">
              <span className="text-xs font-semibold tabular-nums text-indigo-600">
                {String(selectedIndex + 1).padStart(2, "0")}
              </span>
              <div className="h-1 w-40 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-medium tabular-nums text-slate-400">
                {String(count).padStart(2, "0")}
              </span>
            </div>

            {/* Mobile Clean List Switcher */}
            <div className="flex flex-col gap-2 lg:hidden">
              {CATEGORIES.map((category, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => {
                      setSelectedIndex(idx);
                      if (isActive) setModalCategory(category);
                    }}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left transition ${
                      isActive
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <div>
                      <p className="font-display text-base">{category.title}</p>
                      {isActive && (
                        <p className="mt-0.5 text-xs text-indigo-600">
                          {category.badge} &bull; {category.videoCount} sample videos
                        </p>
                      )}
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-indigo-600" : "text-slate-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Category Topics Modal (dark glass) */}
      <AnimatePresence>
        {modalCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setModalCategory(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card gradient-border relative w-full max-w-lg rounded-3xl p-6 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="category-modal-title"
            >
              <button
                type="button"
                onClick={() => setModalCategory(null)}
                className="absolute right-4 top-4 rounded-xl border border-slate-700/80 bg-slate-900/70 p-2 text-slate-300 transition-colors hover:text-white"
                aria-label="Close category preview"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200">
                {modalCategory.badge} &bull; {modalCategory.videoCount} sample videos
              </span>

              <h3
                id="category-modal-title"
                className="mt-3 font-display text-2xl font-bold text-white"
              >
                {modalCategory.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {modalCategory.description}
              </p>

              <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Sample Topics Covered
                </p>
                <ul className="space-y-2.5">
                  {modalCategory.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#pricing"
                  onClick={() => setModalCategory(null)}
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  Unlock All Categories — {BRAND.price}
                </a>
                <button
                  type="button"
                  onClick={() => setModalCategory(null)}
                  className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
