"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Info, X } from "lucide-react";

export default function NoticeModal({ notice, onClose }) {
  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="glass-card gradient-border relative w-full max-w-md rounded-3xl p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-4 top-4 rounded-xl border border-slate-700/80 bg-slate-900/70 p-2 text-slate-400 transition hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
              <Info className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">{notice.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{notice.message}</p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Got it
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
