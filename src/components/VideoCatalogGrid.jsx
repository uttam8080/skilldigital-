"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, ChevronUp } from "lucide-react";
import { COURSE_GROUPS, FULL_COURSE_CATALOG } from "@/data/landingData";

gsap.registerPlugin(ScrollTrigger);

const GROUP_ACCENTS = {
  "AI & Automation": "text-violet-700 bg-violet-50 border-violet-200",
  "Paid Advertising": "text-blue-700 bg-blue-50 border-blue-200",
  "Creative & Conversion": "text-fuchsia-700 bg-fuchsia-50 border-fuchsia-200",
  "Growth & Content": "text-cyan-700 bg-cyan-50 border-cyan-200",
  "Business & E-commerce": "text-emerald-700 bg-emerald-50 border-emerald-200",
  "Trending & Playbooks": "text-amber-700 bg-amber-50 border-amber-200",
};

export default function VideoCatalogGrid() {
  const gridRef = useRef(null);
  const [activeGroup, setActiveGroup] = useState(COURSE_GROUPS[0]);
  const [showAll, setShowAll] = useState(false);

  const visibleCourses = useMemo(
    () =>
      showAll
        ? FULL_COURSE_CATALOG
        : FULL_COURSE_CATALOG.filter((course) => course.group === activeGroup),
    [activeGroup, showAll]
  );

  // Scroll-triggered staggered card animation via GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (prefersReduced || !gridRef.current) return undefined;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".catalog-scroll-card");
      if (!cards.length) return;

      gsap.fromTo(
        cards,
        {
          y: 44,
          opacity: 0,
          scale: 0.94,
          rotateX: 8,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotateX: 0,
          duration: 0.65,
          stagger: { amount: 0.32, from: "start" },
          ease: "power3.out",
          transformOrigin: "center bottom",
          clearProps: "transform",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeGroup, showAll]);

  const groupCounts = useMemo(() => {
    const map = {};
    for (const g of COURSE_GROUPS) {
      map[g] = FULL_COURSE_CATALOG.filter((c) => c.group === g).length;
    }
    return map;
  }, []);

  return (
    <section id="video-catalog" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Full Course <span className="gradient-text">Catalog</span>
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            All {FULL_COURSE_CATALOG.length} Digiminds courses organized cleanly by category.
            Select a tab to browse each collection.
          </p>
        </motion.div>

        {/* Compact Animated Category Tab Bar */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
          {COURSE_GROUPS.map((group) => {
            const isActive = !showAll && activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => {
                  setShowAll(false);
                  setActiveGroup(group);
                }}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-slate-300/90 bg-white text-slate-700 hover:border-indigo-400 hover:text-indigo-700"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="catalog-active-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 shadow-glow"
                  />
                )}
                <span className="relative z-10">
                  {group}{" "}
                  <span className={isActive ? "text-cyan-100" : "text-slate-400"}>
                    ({groupCounts[group]})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Animated Grid (only active category shown by default!) */}
        <div ref={gridRef} style={{ perspective: "900px" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={showAll ? "all-courses" : activeGroup}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleCourses.map((course, idx) => {
                const badgeStyle =
                  GROUP_ACCENTS[course.group] ||
                  "text-indigo-700 bg-indigo-50 border-indigo-200";
                return (
                  <div
                    key={course.id}
                    className="catalog-scroll-card group glass-card glass-card-hover flex h-full flex-col overflow-hidden rounded-2xl"
                  >
                  {/* Thumbnail */}
                  <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                    <img
                      src={course.image}
                      alt={course.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <span
                      className={`absolute left-3 top-3 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur-md ${badgeStyle}`}
                    >
                      {course.group}
                    </span>
                    <span className="absolute bottom-2.5 right-3 rounded-md bg-black/55 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-white backdrop-blur-sm">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-base leading-snug text-slate-900">
                      {course.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {course.description}
                    </p>
                  </div>
                </div>
              );
            })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Optional Expand / Collapse All 36 Courses Toggle */}
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-5 py-2.5 text-xs font-semibold text-indigo-700 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-50"
          >
            {showAll ? (
              <>
                Show Compact View
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                View All {FULL_COURSE_CATALOG.length} Courses
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
