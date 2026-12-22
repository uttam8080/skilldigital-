"use client";

import {
  ArrowRight,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
  Youtube,
} from "lucide-react";
import { BRAND } from "@/data/landingData";

const FOOTER_BG_IMAGE =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80&auto=format&fit=crop";

const FOOTER_LINKS = [
  { label: "Categories", href: "#categories" },
  { label: "Explore Videos", href: "#videos" },
  { label: "Benefits", href: "#benefits" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const POLICY_LINKS = [
  "About",
  "Contact",
  "Privacy Policy",
  "Terms & Conditions",
  "Refund Policy",
];

const SOCIAL_LINKS = [
  { label: "YouTube", icon: Youtube, href: "#" },
  { label: "Instagram", icon: Instagram, href: "#" },
  { label: "X / Twitter", icon: Twitter, href: "#" },
  { label: "LinkedIn", icon: Linkedin, href: "#" },
  { label: "Website", icon: Globe, href: "#top" },
  { label: "Email", icon: Mail, href: `mailto:${BRAND.supportEmail}` },
];

export default function Footer({ onOpenNotice }) {
  const showPolicy = (title) => {
    onOpenNotice?.({
      title,
      message: `${title} placeholder page. Publish your finalized legal terms, refund eligibility, and contact address here before launching live payments.`,
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-indigo-400/15 bg-[#0C1226]">
      {/* Background Image */}
      <img
        src={FOOTER_BG_IMAGE}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
      />

      {/* Atmospheric Dark Gradient Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E162E] via-[#131B3A]/75 to-[#0B1228]/95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_55%,rgba(139,92,246,0.18),rgba(59,130,246,0.08)_50%,transparent_80%)]"
      />

      {/* Centered Content */}
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
        {/* Logo */}
        <a href="#top" className="group inline-flex flex-col items-center gap-3 focus:outline-none">
          <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-[#0B1020]/90 shadow-glow backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
            <img
              src="/logo.png"
              alt={BRAND.name}
              className="h-full w-full object-contain p-1"
            />
          </div>
          <span className="font-display text-2xl font-bold tracking-tight text-white">
            {BRAND.name}
          </span>
        </a>

        {/* Tagline */}
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
          One investment. Unlimited practical knowledge across AI, Digital Marketing, SEO,
          Automation, Business, Web Development, and Freelancing.
        </p>

        {/* Subtle Quick CTA */}
        <a
          href="#pricing"
          className="group mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-violet-400/50 hover:bg-violet-500/20 sm:text-sm"
        >
          Unlock Complete Access — {BRAND.price}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>

        {/* Navigation Links */}
        <nav
          aria-label="Footer navigation"
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm font-medium text-slate-200"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {SOCIAL_LINKS.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                onClick={
                  social.href === "#"
                    ? (e) => {
                        e.preventDefault();
                        onOpenNotice?.({
                          title: `${social.label} Link Placeholder`,
                          message: `Connect your official ${social.label} profile URL in src/components/Footer.jsx before launching.`,
                        });
                      }
                    : undefined
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0B1020]/65 text-slate-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-violet-500/20 hover:text-white hover:shadow-glow"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>

        {/* Legal Links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
          {POLICY_LINKS.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => showPolicy(label)}
              className="transition-colors hover:text-white"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
