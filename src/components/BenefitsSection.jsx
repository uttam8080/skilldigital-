"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Clock,
  CreditCard,
  Layers,
  RefreshCw,
  Smartphone,
  Target,
} from "lucide-react";
import { BENEFITS, BRAND, CATEGORIES } from "@/data/landingData";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Layers,
  Target,
  Clock,
  CreditCard,
  Smartphone,
  RefreshCw,
};

export default function BenefitsSection() {
  const statsRef = useRef(null);
  const [counts, setCounts] = useState({
    categories: CATEGORIES.length,
    price: BRAND.priceNumber,
    monthly: 0,
    hours: 24,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (prefersReduced || !statsRef.current) return undefined;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".benefit-stat-card");
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const tracker = { categories: 1, price: 1, monthly: 999, hours: 1 };
      gsap.to(tracker, {
        categories: CATEGORIES.length,
        price: BRAND.priceNumber,
        monthly: 0,
        hours: 24,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
        onUpdate: () => {
          setCounts({
            categories: Math.round(tracker.categories),
            price: Math.round(tracker.price),
            monthly: Math.round(tracker.monthly),
            hours: Math.round(tracker.hours),
          });
        },
      });
    }, statsRef);

    return () => ctx.revert();
  }, []);
  return (
    <section id="benefits" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[380px] -translate-y-1/2 bg-gradient-to-r from-violet-600/8 via-blue-600/8 to-cyan-500/8 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Designed Like a Premium SaaS,{" "}
            <span className="gradient-text">Built for Action</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Focused on clarity, practical execution, and transparent one-time pricing — without
            clutter or recurring fees.
          </p>
        </motion.div>

        {/* Truthful product counters animated on scroll via GSAP */}
        <div
          ref={statsRef}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          <div className="benefit-stat-card glass-card rounded-2xl p-5 text-center">
            <div className="font-display text-3xl font-bold text-white tabular-nums">
              {counts.categories}
            </div>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
              Core Categories
            </p>
          </div>
          <div className="benefit-stat-card glass-card rounded-2xl p-5 text-center">
            <div className="font-display text-3xl font-bold text-cyan-300 tabular-nums">
              ₹{counts.price}
            </div>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
              One-Time Price
            </p>
          </div>
          <div className="benefit-stat-card glass-card rounded-2xl p-5 text-center">
            <div className="font-display text-3xl font-bold text-violet-300 tabular-nums">
              ₹{counts.monthly}
            </div>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
              Monthly Subscription
            </p>
          </div>
          <div className="benefit-stat-card glass-card rounded-2xl p-5 text-center">
            <div className="font-display text-3xl font-bold text-blue-300 tabular-nums">
              {counts.hours}/7
            </div>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
              Self-Paced Access
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, index) => {
            const Icon = ICON_MAP[benefit.icon] || Layers;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-violet-500/20 to-cyan-500/15 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
