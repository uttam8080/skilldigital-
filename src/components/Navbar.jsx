"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import PillNav from "@/components/PillNav";
import { BRAND, NAV_LINKS } from "@/data/landingData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#080B14]/80 backdrop-blur-xl border-b border-slate-800/70 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* React Bits PillNav (Logo + Animated Pills + Auto-collapsing Mobile Menu) */}
        <div className="min-w-0 flex-1">
          <PillNav
            logo="/logo.png"
            logoAlt={BRAND.name}
            logoHref="#top"
            items={NAV_LINKS}
            theme="dark"
            layout="split"
            surface="glass"
            itemStyle="pill"
            hoverEffect="fill"
            indicator="dot"
            highlightColor="#6366f1"
            barColor="rgba(15, 23, 42, 0.72)"
            size="md"
          />
        </div>

        {/* Get Access CTA */}
        <a
          href="#pricing"
          className="group hidden shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex"
        >
          Get Access
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      </div>
    </header>
  );
}
