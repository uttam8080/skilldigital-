"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandMarquee from "@/components/BrandMarquee";
import CategoriesSection from "@/components/CategoriesSection";
import SampleVideosSection from "@/components/SampleVideosSection";
import VideoCatalogGrid from "@/components/VideoCatalogGrid";
import RotatingCards from "@/components/RotatingCards";
import BenefitsSection from "@/components/BenefitsSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import NoticeModal from "@/components/NoticeModal";
import QrPaymentModal from "@/components/QrPaymentModal";
import VideoMorphingDock from "@/components/VideoMorphingDock";
import SectionDivider from "@/components/SectionDivider";
import { SAMPLE_VIDEOS } from "@/data/landingData";

export default function LandingShell() {
  const [notice, setNotice] = useState(null);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(null);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white text-slate-900">
      <Navbar onOpenNotice={setNotice} />
      <main className="overflow-x-clip">
        {/* Band 1: Deep Midnight Indigo Hero + Right-to-Left Brand Logo Strip */}
        <div className="section-indigo">
          <HeroSection onOpenPayment={() => setPaymentOpen(true)} />
          <BrandMarquee />
        </div>
        <SectionDivider
          variant="curve-opacity"
          topBackground="linear-gradient(to right, #2e1065, #5b21b6, #1d4ed8)"
          bottomColor="#ffffff"
          height={78}
        />

        {/* Band 2: Crisp White (GSAP pinned Arc List — scrolls through all 8 tracks before advancing) */}
        <div className="section-white theme-light">
          <CategoriesSection />
        </div>
        <SectionDivider variant="tilt" topColor="#ffffff" bottomColor="#0c2152" height={64} />

        {/* Band 3: Rich Royal Blue (ONLY the 3D Circular Carousel showcase) */}
        <div className="section-royal-blue" data-gsap-reveal>
          <SampleVideosSection onPlayVideo={setPlayingVideo} />
        </div>
        <SectionDivider variant="curve-opacity" topColor="#0d255b" bottomColor="#f3f6ff" height={76} />

        {/* Band 4: Soft Ice Indigo (Separate filterable video catalog grid) */}
        <div className="section-soft-indigo theme-light" data-gsap-reveal>
          <VideoCatalogGrid onPlayVideo={setPlayingVideo} />
        </div>
        <SectionDivider variant="tilt-reverse" topColor="#f0f4ff" bottomColor="#ffffff" height={58} />

        {/* Band 5: Crisp White (blends cleanly with portrait photos) */}
        <div className="section-white theme-light" data-gsap-reveal>
          <RotatingCards />
        </div>
        <SectionDivider variant="curve-opacity" topColor="#ffffff" bottomColor="#f0f9ff" height={68} />

        {/* Band 6: Soft Sky Blue */}
        <div className="section-soft-sky theme-light" data-gsap-reveal>
          <BenefitsSection />
        </div>
        <SectionDivider variant="tilt" topColor="#eef8ff" bottomColor="#ffffff" height={58} />

        {/* Band 7: Crisp White */}
        <div className="section-white theme-light" data-gsap-reveal>
          <PricingSection onOpenPayment={() => setPaymentOpen(true)} />
        </div>
        <SectionDivider variant="curve-opacity" topColor="#ffffff" bottomColor="#f3f6ff" height={68} />

        {/* Band 8: Soft Ice Indigo */}
        <div className="section-soft-indigo theme-light" data-gsap-reveal>
          <TestimonialsSection />
        </div>
        <SectionDivider variant="tilt-reverse" topColor="#f0f4ff" bottomColor="#ffffff" height={58} />

        {/* Band 9: Crisp White */}
        <div className="section-white theme-light" data-gsap-reveal>
          <FaqSection />
        </div>
        <SectionDivider variant="curve-opacity" topColor="#ffffff" bottomColor="#0e162e" height={76} />
      </main>
      <Footer onOpenNotice={setNotice} />
      <NoticeModal notice={notice} onClose={() => setNotice(null)} />
      <QrPaymentModal isOpen={paymentOpen} onClose={() => setPaymentOpen(false)} />
      <VideoMorphingDock
        video={playingVideo}
        allVideos={SAMPLE_VIDEOS}
        onSelectVideo={setPlayingVideo}
        onClose={() => setPlayingVideo(null)}
      />
    </div>
  );
}
