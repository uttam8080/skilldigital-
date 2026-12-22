"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { BRAND } from "@/data/landingData";

export default function FinalCta() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="glass-card gradient-border relative overflow-hidden rounded-[32px] px-6 py-14 text-center sm:px-12 sm:py-16"
        >
          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-violet-600/25 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/20 blur-[90px]" />

          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-xs font-medium text-violet-200">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              Ready When You Are
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your Next Skill Could{" "}
              <span className="gradient-text">Change Everything.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
              Stop collecting random information. Start learning valuable skills.
            </p>
            <div className="mt-8 flex justify-center">
              <motion.a
                href="#pricing"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-8 py-4 text-base font-semibold text-white shadow-[0_14px_40px_-14px_rgba(59,130,246,0.85)] transition hover:brightness-110"
              >
                Get Complete Access – {BRAND.price}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
