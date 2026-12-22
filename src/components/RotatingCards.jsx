"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EXPERT_CARDS } from "@/data/landingData";

const BREAKPOINT_CONFIGS = {
  mobile: {
    cardWidth: 104,
    cardHeight: 142,
    radius: 245,
    topPadding: 28,
    stageHeight: 320,
  },
  tablet: {
    cardWidth: 142,
    cardHeight: 192,
    radius: 340,
    topPadding: 36,
    stageHeight: 415,
  },
  desktop: {
    cardWidth: 164,
    cardHeight: 222,
    radius: 415,
    topPadding: 44,
    stageHeight: 490,
  },
};

export default function RotatingCards({
  items = EXPERT_CARDS,
  autoSpeed = 4.5, // degrees per second (moves top arc smoothly right to left)
}) {
  // Repeat items so the full 360° circular ring is balanced with comfortable gaps
  const ringItems = useMemo(() => {
    if (items.length >= 10) return items;
    // 10 slots gives extra breathing room between pill cards while filling the arc
    return [...items, ...items].slice(0, 10);
  }, [items]);

  const count = ringItems.length;
  const step = 360 / count;

  const [dims, setDims] = useState(BREAKPOINT_CONFIGS.desktop);
  const [angle, setAngle] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const hoverRef = useRef(false);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const rafRef = useRef(0);
  const reducedRef = useRef(false);

  useEffect(() => {
    const updateDims = () => {
      const w = window.innerWidth;
      if (w < 640) setDims(BREAKPOINT_CONFIGS.mobile);
      else if (w < 1024) setDims(BREAKPOINT_CONFIGS.tablet);
      else setDims(BREAKPOINT_CONFIGS.desktop);
    };
    updateDims();
    window.addEventListener("resize", updateDims, { passive: true });
    return () => window.removeEventListener("resize", updateDims);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    reducedRef.current = Boolean(mq?.matches);

    let prev = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;

      if (!draggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.15) {
          angleRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.08, dt);
        } else if (!hoverRef.current && !reducedRef.current) {
          angleRef.current -= autoSpeed * dt;
        }
        setAngle(angleRef.current);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [autoSpeed]);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    setIsDragging(true);
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastXRef.current;
    const dt = Math.max((now - lastTimeRef.current) / 1000, 0.008);
    const deltaAngle = dx * 0.24;
    angleRef.current += deltaAngle;
    velocityRef.current = Math.max(-220, Math.min(220, deltaAngle / dt));
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
    setAngle(angleRef.current);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  const focusSlot = (idx) => {
    const cardBaseAngle = idx * step;
    let target = -cardBaseAngle;
    target += 360 * Math.round((angleRef.current - target) / 360);
    velocityRef.current = (target - angleRef.current) * 3.0;
  };

  const closestIndex = useMemo(() => {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < count; i++) {
      const a = (((i * step + angle) % 360) + 540) % 360 - 180;
      const dist = Math.abs(a);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    return bestIdx;
  }, [angle, count, step]);

  return (
    <section
      id="featured-cards"
      className="relative overflow-hidden py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Marketing &amp; Growth <span className="gradient-text">Icons</span>
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Drag left or right to spin the ring of pill cards. Click any portrait to bring it
            to the top.
          </p>
        </motion.div>
      </div>

      {/* Responsive Radial Pill-Arc Stage with Bottom Fade */}
      <div
        className={`relative mx-auto mt-8 w-full max-w-[1360px] select-none overflow-hidden sm:mt-10 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          height: `${dims.stageHeight}px`,
          touchAction: "pan-y",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0.35) 86%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0.35) 86%, rgba(0,0,0,0) 100%)",
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => {
          hoverRef.current = true;
        }}
        onMouseLeave={() => {
          hoverRef.current = false;
          setHoveredIdx(null);
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Rotating pill cards ring"
      >
        <div
          className="absolute left-1/2 h-0 w-0"
          style={{
            top: `${dims.topPadding + dims.radius + dims.cardHeight / 2}px`,
            transform: `rotate(${angle}deg)`,
          }}
        >
          {ringItems.map((item, idx) => {
            const cardAngle = idx * step;
            const isHovered = hoveredIdx === idx;
            const isTop = idx === closestIndex;

            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => focusSlot(idx)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                aria-label={`${item.name} — ${item.role}`}
                style={{
                  width: `${dims.cardWidth}px`,
                  height: `${dims.cardHeight}px`,
                  marginLeft: `-${dims.cardWidth / 2}px`,
                  marginTop: `-${dims.cardHeight / 2}px`,
                  transform: `rotate(${cardAngle}deg) translateY(-${dims.radius}px) ${
                    isHovered ? "scale(1.06)" : "scale(1)"
                  }`,
                }}
                className={`absolute left-0 top-0 overflow-hidden rounded-full bg-[#11172A] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85)] transition-[transform,box-shadow] duration-300 focus:outline-none ${
                  isHovered || isTop
                    ? "ring-2 ring-white/25 shadow-[0_28px_70px_-16px_rgba(139,92,246,0.4)]"
                    : "ring-1 ring-white/10"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  draggable={false}
                  className={`h-full w-full object-cover object-top transition-transform duration-500 ${
                    isHovered ? "scale-105" : "scale-100"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Box-free Editorial Name Callout inside the empty hollow center of the arc (never overlaps other images) */}
        <AnimatePresence>
          {hoveredIdx !== null && ringItems[hoveredIdx] && (() => {
            const totalDeg = hoveredIdx * step + angle;
            const rad = (totalDeg * Math.PI) / 180;
            const sin = Math.sin(rad);
            const cos = Math.cos(rad);
            const centerY = dims.topPadding + dims.radius + dims.cardHeight / 2;

            // Point strictly toward the open hollow center of the arch so text never hits neighbor cards
            const innerDist = dims.radius - dims.cardHeight / 2 - 10;
            const anchorX = sin * innerDist;
            const anchorY = centerY - cos * innerDist;

            return (
              <div
                key={`${ringItems[hoveredIdx].id}-${hoveredIdx}`}
                className="pointer-events-none absolute inset-0 z-30"
              >
                {/* Dot anchored cleanly on the inner edge of the hovered card */}
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  style={{
                    left: `calc(50% + ${anchorX}px)`,
                    top: `${anchorY}px`,
                    transform: "translate(-50%, -50%)",
                  }}
                  className="absolute block h-2.5 w-2.5 rounded-full bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.65)]"
                />

                {/* Vertical connector line dropping from the dot */}
                <motion.span
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  exit={{ scaleY: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  style={{
                    left: `calc(50% + ${anchorX}px)`,
                    top: `${anchorY}px`,
                    transformOrigin: "top center",
                    transform: "translateX(-50%)",
                  }}
                  className="absolute block h-7 w-[1.5px] bg-gradient-to-b from-indigo-600 to-indigo-300 sm:h-9"
                />

                {/* Pure box-free text sitting strictly in the open white space of the arch */}
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, delay: 0.08, ease: "easeOut" }}
                  style={{
                    left: "50%",
                    top: `${Math.min(dims.stageHeight - 108, Math.max(dims.topPadding + dims.cardHeight + 48, anchorY + 42))}px`,
                    transform: "translateX(-50%)",
                  }}
                  className="absolute text-center"
                >
                  <p className="whitespace-nowrap font-display text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl">
                    {ringItems[hoveredIdx].name}
                  </p>
                  <p className="mt-0.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-600 sm:text-xs">
                    {ringItems[hoveredIdx].role}
                  </p>
                </motion.div>
              </div>
            );
          })()}
        </AnimatePresence>
      </div>
    </section>
  );
}
