"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { FULL_COURSE_CATALOG } from "@/data/landingData";

const GROUP_ACCENTS = {
  "AI & Automation": "text-violet-700 bg-violet-50 border-violet-200",
  "Paid Advertising": "text-blue-700 bg-blue-50 border-blue-200",
  "Creative & Conversion": "text-fuchsia-700 bg-fuchsia-50 border-fuchsia-200",
  "Growth & Content": "text-cyan-700 bg-cyan-50 border-cyan-200",
  "Business & E-commerce": "text-emerald-700 bg-emerald-50 border-emerald-200",
  "Trending & Playbooks": "text-amber-700 bg-amber-50 border-amber-200",
};

export default function VideoCatalogGrid() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return FULL_COURSE_CATALOG;
    return FULL_COURSE_CATALOG.filter(
      (course) =>
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.group.toLowerCase().includes(q)
    );
  }, [searchQuery]);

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
            Explore all {FULL_COURSE_CATALOG.length} courses included inside Digiminds &mdash;
            from AI &amp; Paid Ads to Copywriting, E-commerce, and Business Automation.
          </p>
        </motion.div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <motion.div
            layout
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredCourses.map((course, idx) => {
                const badgeStyle =
                  GROUP_ACCENTS[course.group] ||
                  "text-indigo-700 bg-indigo-50 border-indigo-200";
                return (
                  <motion.div
                    key={course.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.22 }}
                    className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${badgeStyle}`}
                      >
                        {course.group}
                      </span>
                      <span className="text-[11px] font-semibold tabular-nums text-slate-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-base leading-snug text-slate-900">
                      {course.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {course.description}
                    </p>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-indigo-100 bg-white/80 py-12 text-center">
            <Sparkles className="h-6 w-6 text-indigo-400" />
            <p className="mt-3 text-sm font-medium text-slate-700">
              No courses matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-3 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
