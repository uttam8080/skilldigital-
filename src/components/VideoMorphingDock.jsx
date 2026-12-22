"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Link2,
  ListVideo,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { BRAND } from "@/data/landingData";

const DOCK_TABS = [
  { id: "player", label: "Watch", icon: Play },
  { id: "details", label: "Details", icon: BookOpen },
  { id: "queue", label: "Up Next", icon: ListVideo },
];

export default function VideoMorphingDock({
  video,
  allVideos = [],
  onSelectVideo,
  onClose,
}) {
  const [activeTab, setActiveTab] = useState("player");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveTab("player");
    setCopied(false);
  }, [video?.id]);

  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [video, onClose]);

  const handleCopyLink = async () => {
    try {
      const shareUrl = `${window.location.origin}/#videos`;
      await navigator.clipboard?.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const relatedVideos = video
    ? allVideos.filter((v) => v.id !== video.id).slice(0, 6)
    : [];

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04060C]/85 p-3 sm:p-6 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="morphing-video-title"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/18 blur-[120px]" />

          {/* Morphing Panel */}
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 18 }}
            transition={{
              layout: { type: "spring", stiffness: 320, damping: 30 },
              opacity: { duration: 0.2 },
              scale: { type: "spring", stiffness: 340, damping: 28 },
            }}
            onClick={(e) => e.stopPropagation()}
            className={`glass-card gradient-border relative w-full overflow-hidden rounded-[28px] shadow-[0_32px_100px_-24px_rgba(0,0,0,0.9)] ${
              activeTab === "player"
                ? "max-w-3xl"
                : activeTab === "queue"
                ? "max-w-xl"
                : "max-w-lg"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {activeTab === "player" && (
                <motion.div
                  key="tab-player"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.18 }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 px-5 pb-3 pt-4 sm:px-6">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                          {video.categoryTitle}
                        </span>
                        <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200">
                          Sample Preview
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                          <Clock className="h-3 w-3 text-violet-300" />
                          {video.duration}
                        </span>
                      </div>
                      <h3
                        id="morphing-video-title"
                        className="mt-2 truncate font-display text-lg font-bold text-white sm:text-xl"
                      >
                        {video.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close video player"
                      className="shrink-0 rounded-full border border-slate-700/80 bg-slate-900/70 p-2 text-slate-400 transition hover:border-slate-500 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Video Frame */}
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    <video
                      key={video.id}
                      src={video.videoUrl}
                      poster={video.thumbnail}
                      controls
                      autoPlay
                      playsInline
                      className="h-full w-full object-cover"
                    >
                      Your browser does not support HTML5 video playback.
                    </video>
                  </div>

                  {/* Slim Footer Bar */}
                  <div className="flex flex-col items-start justify-between gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:px-6">
                    <p className="line-clamp-1 text-xs text-slate-400 sm:text-sm">
                      {video.description}
                    </p>
                    <a
                      href="#pricing"
                      onClick={onClose}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-glow transition hover:brightness-110"
                    >
                      Unlock All — {BRAND.price}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}

              {activeTab === "details" && (
                <motion.div
                  key="tab-details"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.18 }}
                  className="p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                        Lesson Overview
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close details"
                      className="rounded-full border border-slate-700/80 bg-slate-900/70 p-1.5 text-slate-400 transition hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h3
                    id="morphing-video-title"
                    className="mt-4 font-display text-xl font-bold text-white"
                  >
                    {video.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-slate-200">
                      {video.categoryTitle}
                    </span>
                    <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-slate-200">
                      {video.level}
                    </span>
                    <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-cyan-300">
                      {video.duration}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {video.description}
                  </p>

                  <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-xs leading-relaxed text-slate-400">
                    <span className="font-semibold text-amber-200">Preview Note:</span>{" "}
                    This is a sample video preview. In the full protected library (Stage 7),
                    authenticated customers receive signed playback URLs and synced watch
                    progress.
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab("player")}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-white transition hover:border-violet-400/50"
                    >
                      <Play className="h-4 w-4 fill-current text-cyan-300" />
                      Back to Video
                    </button>
                    <a
                      href="#pricing"
                      onClick={onClose}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                    >
                      Get Access — {BRAND.price}
                    </a>
                  </div>
                </motion.div>
              )}

              {activeTab === "queue" && (
                <motion.div
                  key="tab-queue"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.18 }}
                  className="p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                        Up Next in Library
                      </p>
                      <h3
                        id="morphing-video-title"
                        className="mt-0.5 font-display text-lg font-bold text-white"
                      >
                        Switch Sample Video
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close queue"
                      className="rounded-full border border-slate-700/80 bg-slate-900/70 p-1.5 text-slate-400 transition hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 max-h-[340px] space-y-2 overflow-y-auto pr-1">
                    {relatedVideos.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelectVideo?.(item);
                          setActiveTab("player");
                        }}
                        className="group flex w-full items-center gap-3 rounded-2xl border border-slate-800/90 bg-slate-900/55 p-2.5 text-left transition hover:border-violet-400/45 hover:bg-slate-800/70"
                      >
                        <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-xl bg-black">
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="h-full w-full object-cover opacity-85 transition group-hover:scale-105 group-hover:opacity-100"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                            <Play className="h-4 w-4 fill-white text-white" />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-medium uppercase tracking-wider text-cyan-300">
                            {item.categoryTitle} • {item.duration}
                          </p>
                          <p className="mt-0.5 truncate text-sm font-semibold text-white group-hover:text-violet-200">
                            {item.title}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Floating Spring-Animated Morphing Icon Dock */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 360, damping: 28, delay: 0.05 }}
            onClick={(e) => e.stopPropagation()}
            className="mt-4 flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-[#0B1020]/90 p-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
          >
            {DOCK_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="morphing-dock-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 shadow-glow"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}

            <div className="mx-1 h-5 w-px bg-slate-700/80" />

            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy link to video library"
              title={copied ? "Copied!" : "Copy link"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Link2 className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close morphing dock"
              title="Close (Esc)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-rose-500/20 hover:text-rose-300"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
