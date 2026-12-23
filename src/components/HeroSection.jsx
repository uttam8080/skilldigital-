"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Compass,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { BRAND, HERO_FLOATING_TAGS } from "@/data/landingData";
import HeroPhotoAccordion from "@/components/HeroPhotoAccordion";

const ICON_MAP = {
  Sparkles,
  Search,
  TrendingUp,
  Workflow,
  Briefcase,
};

const PARTICLES = [
  { top: "14%", left: "12%", size: "h-1.5 w-1.5", color: "bg-violet-400/50", duration: 6 },
  { top: "24%", left: "82%", size: "h-2 w-2", color: "bg-cyan-400/40", duration: 8 },
  { top: "62%", left: "8%", size: "h-1 w-1", color: "bg-blue-400/60", duration: 5.5 },
  { top: "74%", left: "88%", size: "h-1.5 w-1.5", color: "bg-purple-400/45", duration: 7 },
  { top: "38%", left: "26%", size: "h-1 w-1", color: "bg-cyan-300/40", duration: 9 },
  { top: "48%", left: "72%", size: "h-1.5 w-1.5", color: "bg-indigo-400/45", duration: 6.5 },
];

export default function HeroSection({ onOpenPayment }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-16"
    >
      {/* Background gradients & subtle grid */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute inset-0 bg-radial-hero"
      />
      <div className="pointer-events-none absolute inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_35%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 -right-24 h-[340px] w-[340px] rounded-full bg-cyan-500/10 blur-[100px]" />

      {/* Soft black left-side gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent"
      />

      {/* Subtle floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            className={`absolute rounded-full ${p.size} ${p.color}`}
            style={{ top: p.top, left: p.left }}
            animate={{ y: [0, -14, 0], opacity: [0.35, 0.85, 0.35] }}
            transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-3xl leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-[42px] xl:text-[46px]"
            >
              One Investment.{" "}
              <span className="gradient-text block">Unlimited Knowledge.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base lg:mx-0"
            >
              Master AI, Digital Marketing, SEO, Automation, and the skills shaping the
              future. Learn from carefully curated premium video resources.
            </motion.p>

            {/* Price & access strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-5 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
            >
              <button
                type="button"
                onClick={() => onOpenPayment?.()}
                className="group flex cursor-pointer items-baseline gap-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-violet-300/70 hover:bg-gradient-to-r hover:from-violet-600/90 hover:via-blue-600/85 hover:to-cyan-500/85 hover:shadow-[0_10px_30px_-8px_rgba(139,92,246,0.75)] focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
              >
                <span className="font-display text-xl font-normal text-emerald-200 transition-colors duration-300 group-hover:text-white sm:text-2xl">
                  {BRAND.price}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300 transition-colors duration-300 group-hover:text-cyan-100">
                  One-time payment
                </span>
              </button>
              <div className="flex items-center gap-2 text-xs text-slate-300 sm:text-sm">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>
                  Lifetime access{" "}
                  <span className="text-xs text-slate-400">(subject to access policy)</span>
                </span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <motion.a
                href="#pricing"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_-12px_rgba(99,102,241,0.75)] transition-all hover:brightness-110 sm:w-auto"
              >
                Get Instant Access
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </motion.a>

              <motion.a
                href="#categories"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-md transition-colors hover:border-slate-500 hover:bg-slate-800/60 hover:text-white sm:w-auto"
              >
                <Compass className="h-4 w-4 text-cyan-300" />
                Explore Categories
              </motion.a>
            </motion.div>

            {/* Truthful capability markers (no invented stats) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400 lg:justify-start"
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-violet-400" />8 Skill Categories
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                No Recurring Billing
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                Desktop, Tablet & Mobile
              </span>
            </motion.div>
          </div>

          {/* Right Split Photo Accordion (4 Learning Stages) */}
          <div className="lg:col-span-6">
            <HeroPhotoAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
