"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { BRAND, PRICING_FEATURES } from "@/data/landingData";

export default function PricingSection({ onOpenNotice }) {
  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            One Clear Plan. <span className="gradient-text">Zero Surprises.</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            No tiers designed to upsell you later. Pay once and access the included video library.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative mx-auto mt-12 max-w-2xl"
        >
          {/* Ambient glow behind card */}
          <div className="pointer-events-none absolute -inset-1 rounded-[32px] bg-gradient-to-r from-violet-600/35 via-blue-500/25 to-cyan-400/35 blur-2xl opacity-70" />

          <div className="glass-card gradient-border relative overflow-hidden rounded-[28px] p-7 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-800/90 pb-7 sm:flex-row sm:items-center">
              <div>

                <p className="mt-3 text-sm text-slate-300">
                  One-time payment • No recurring subscription
                </p>
              </div>
              <div className="text-left sm:text-right">
                <div className="font-display text-5xl font-extrabold tracking-tight text-white">
                  {BRAND.price}
                </div>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-emerald-400">
                  Pay Once
                </p>
              </div>
            </div>

            <ul className="mt-7 space-y-3.5">
              {PRICING_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-slate-200 sm:text-[15px]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                  <span>{feature}</span>
                </li>
              ))}
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                <span>
                  Future content additions included only if specified in the published offer &amp;
                  access policy
                </span>
              </li>
            </ul>

            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() =>
                onOpenNotice?.({
                  title: "Razorpay Checkout — Stage 6",
                  message:
                    "Real Razorpay order creation, backend HMAC signature verification, PostgreSQL transaction storage, and automatic access granting will be wired in Stage 6. No payment is simulated here.",
                })
              }
              className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-8 py-4 text-base font-semibold text-white shadow-[0_14px_40px_-14px_rgba(99,102,241,0.85)] transition hover:brightness-110"
            >
              Unlock All Videos — {BRAND.price}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </motion.button>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Backend-Verified Razorpay Checkout
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-blue-400" />
                Protected Video Access
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
