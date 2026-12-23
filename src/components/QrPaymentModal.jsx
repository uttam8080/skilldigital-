"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Smartphone, X } from "lucide-react";
import { BRAND } from "@/data/landingData";

export default function QrPaymentModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#04060C]/80 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-payment-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card gradient-border relative max-h-[92vh] w-full max-w-sm overflow-y-auto rounded-3xl bg-[#0B1020]/95 p-6 text-center shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close payment QR modal"
              className="absolute right-4 top-4 rounded-full border border-slate-700/80 bg-slate-900/80 p-2 text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              <Smartphone className="h-3.5 w-3.5" />
              Scan &amp; Pay via UPI
            </span>

            <h3
              id="qr-payment-title"
              className="mt-3 font-display text-xl text-white sm:text-2xl"
            >
              Complete Payment
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              {BRAND.name} &mdash;{" "}
              <span className="font-semibold text-cyan-300">{BRAND.price}</span>{" "}
              one-time
            </p>

            {/* Clean white-backed QR frame */}
            <div className="mx-auto mt-5 w-full max-w-[260px] overflow-hidden rounded-2xl border-4 border-white bg-white p-2 shadow-xl">
              <img
                src="/qr%20code.jpeg"
                alt={`UPI QR code to pay ${BRAND.price} for ${BRAND.name}`}
                className="mx-auto h-auto w-full rounded-xl object-contain"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-white"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
