"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({ children }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    if (prefersReduced) {
      return undefined;
    }

    // Initialize Lenis silky inertia smooth scroll synced to GSAP ticker
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Smooth in-page anchor navigation via Lenis (with sticky navbar offset)
    const handleAnchorClick = (event) => {
      const anchor = event.target?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      if (href === "#top") {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.15 });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -64, duration: 1.15 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    const ctx = gsap.context(() => {
      // 1. Smooth scroll-scrubbed INNER content lift (never moves outer bg wrapper, so SectionDividers never split!)
      const sections = gsap.utils.toArray("[data-gsap-reveal]");
      sections.forEach((section) => {
        const inner = section.firstElementChild || section;
        gsap.fromTo(
          inner,
          { y: 40, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 95%",
              end: "top 52%",
              scrub: 0.65,
            },
          }
        );

        // 3. Smooth right-to-left text reveal on section headings & lead copy
        const heading = section.querySelector("h2");
        if (heading) {
          gsap.fromTo(
            heading,
            {
              x: 64,
              opacity: 0,
              clipPath: "inset(0% 0% 0% 100%)",
            },
            {
              x: 0,
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: heading,
                start: "top 90%",
                toggleActions: "play none none reverse",
              },
            }
          );

          const subtitle = heading.nextElementSibling;
          if (subtitle && subtitle.tagName === "P") {
            gsap.fromTo(
              subtitle,
              {
                x: 42,
                opacity: 0,
                clipPath: "inset(0% 0% 0% 100%)",
              },
              {
                x: 0,
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.85,
                delay: 0.12,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: heading,
                  start: "top 90%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          }
        }

        // 4. Staggered card wave reveal inside grids
        const cards = section.querySelectorAll(".glass-card");
        if (cards.length >= 3) {
          gsap.fromTo(
            cards,
            { y: 36, scale: 0.96 },
            {
              y: 0,
              scale: 1,
              duration: 0.75,
              stagger: { amount: 0.35, from: "start" },
              ease: "power3.out",
              scrollTrigger: {
                trigger: cards[0],
                start: "top 90%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      // 5. Subtle scroll-linked scale on hero preview container as you scroll down
      const hero = document.querySelector("#top");
      if (hero) {
        gsap.to(hero, {
          y: 48,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      }
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      document.removeEventListener("click", handleAnchorClick);
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
