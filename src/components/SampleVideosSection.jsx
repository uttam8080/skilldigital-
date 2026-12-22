"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import CircularCarousel from "@/components/CircularCarousel";
import { SAMPLE_VIDEOS } from "@/data/landingData";

export default function SampleVideosSection({ onPlayVideo }) {
  const carouselItems = useMemo(
    () =>
      SAMPLE_VIDEOS.map((v) => ({
        src: v.thumbnail,
        alt: v.title,
        title: v.title,
        subtitle: `${v.categoryTitle} • ${v.duration}`,
      })),
    []
  );

  const handleCarouselClick = (_item, index) => {
    const video = SAMPLE_VIDEOS[index];
    if (video) onPlayVideo?.(video);
  };

  return (
    <section id="videos" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-blue-400/15 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Preview What&apos;s <span className="gradient-text">Inside the Vault</span>
          </h2>
          <p className="mt-4 text-base text-blue-100/80 sm:text-lg">
            Drag to spin the panorama showcase or click any card to launch a sample preview video.
          </p>
        </motion.div>

        {/* 3D Panorama CircularCarousel Showcase */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="relative mt-8 h-[450px] w-full text-slate-100 sm:h-[540px]"
        >
          <CircularCarousel
            items={carouselItems}
            preset="panorama"
            intro="rise"
            cardWidth={240}
            aspectRatio={1.25}
            gap={26}
            speed={12}
            fadeColor="#123274"
            depthFade={0.55}
            cornerRadius={16}
            captions
            onItemClick={handleCarouselClick}
          />
        </motion.div>
      </div>
    </section>
  );
}
