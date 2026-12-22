"use client";

const BRAND_LOGOS = [
  {
    name: "Meta",
    content: (
      <span className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight">
        <svg viewBox="0 0 36 24" className="h-5 w-7 fill-none stroke-current" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9.5 6C6 6 3 9 3 12.5S5.5 19 8.8 19c4 0 6.7-5 9.2-9 2.5 4 5.2 9 9.2 9 3.3 0 5.8-2.8 5.8-6.5S30 6 26.5 6c-3.8 0-6.5 4.2-8.5 7.5C16 10.2 13.3 6 9.5 6Z" />
        </svg>
        <span>Meta</span>
      </span>
    ),
  },
  {
    name: "Google",
    content: (
      <span className="text-xl font-medium tracking-tight">Google</span>
    ),
  },
  {
    name: "Snapchat",
    content: (
      <span className="inline-flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
          <path d="M12 2.5c-2.9 0-5.1 2-5.1 5 0 1 .1 2 .2 2.6-.3.1-.7.2-1 .2-.5 0-.8-.2-1-.2-.3 0-.5.2-.5.5 0 .5.6.8 1.3 1 .2.1.4.2.5.4-.4 1.3-1.6 2.8-3.3 3.4-.3.1-.5.3-.5.6 0 .4.5.7 1.4.9.3.1.5.2.6.5.1.3.2.7.7.7.3 0 .8-.1 1.4-.2.8-.1 1.3.1 2 .6.9.6 1.9 1.1 3.3 1.1s2.4-.5 3.3-1.1c.7-.5 1.2-.7 2-.6.6.1 1.1.2 1.4.2.5 0 .6-.4.7-.7.1-.3.3-.4.6-.5.9-.2 1.4-.5 1.4-.9 0-.3-.2-.5-.5-.6-1.7-.6-2.9-2.1-3.3-3.4.1-.2.3-.3.5-.4.7-.2 1.3-.5 1.3-1 0-.3-.2-.5-.5-.5-.2 0-.5.2-1 .2-.3 0-.7-.1-1-.2.1-.6.2-1.6.2-2.6 0-3-2.2-5-5.1-5Z" />
        </svg>
      </span>
    ),
  },
  {
    name: "amazon",
    content: (
      <span className="inline-flex flex-col items-center leading-none">
        <span className="text-xl font-bold tracking-tight">amazon</span>
        <svg viewBox="0 0 80 14" className="-mt-0.5 h-2.5 w-16 fill-none stroke-current" strokeWidth="2.4" strokeLinecap="round">
          <path d="M6 4 Q40 16 70 5" />
          <path d="M65 3 L72 5 L68 11" />
        </svg>
      </span>
    ),
  },
  {
    name: "shopify",
    content: (
      <span className="inline-flex items-center gap-1.5 text-lg font-bold italic tracking-tight">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path d="M19.5 6.5h-2.1C17 4.2 15.2 2.5 13 2.5s-4 1.7-4.4 4H6.5L5 20.5h14.5l1.5-14h-1.5Zm-6.5-2.2c1.1 0 2 .9 2.3 2.2h-4.6c.3-1.3 1.2-2.2 2.3-2.2Zm-1.2 11.7c-.9-.4-1.3-.9-1.3-1.6 0-.9.8-1.6 2-1.6.8 0 1.4.2 1.8.5l-.5 1.3c-.4-.2-.8-.4-1.3-.4-.4 0-.7.2-.7.5 0 .3.2.4.8.7 1 .4 1.6 1 1.6 1.9 0 1.1-.8 1.9-2.2 1.9-.9 0-1.7-.3-2.1-.6l.5-1.3c.4.3 1 .5 1.6.5.5 0 .8-.2.8-.6 0-.3-.2-.5-1-.9Z" />
        </svg>
        <span>shopify</span>
      </span>
    ),
  },
  {
    name: "TikTok",
    content: (
      <span className="inline-flex items-center gap-1.5 text-lg font-bold tracking-tight">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path d="M16.6 5.8A4.3 4.3 0 0 1 15.2 3h-3v12.4a2.4 2.4 0 1 1-1.7-2.3V10a5.4 5.4 0 1 0 4.7 5.4V9a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-2.9-1.6Z" />
        </svg>
        <span>TikTok</span>
      </span>
    ),
  },
  {
    name: "Microsoft",
    content: (
      <span className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight">
        <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current">
          <rect x="0" y="0" width="9" height="9" />
          <rect x="11" y="0" width="9" height="9" />
          <rect x="0" y="11" width="9" height="9" />
          <rect x="11" y="11" width="9" height="9" />
        </svg>
        <span>Microsoft</span>
      </span>
    ),
  },
  {
    name: "YouTube",
    content: (
      <span className="inline-flex items-center gap-1.5 text-lg font-bold tracking-tight">
        <svg viewBox="0 0 28 20" className="h-5 w-7 fill-current">
          <path d="M26.9 3.1a3.4 3.4 0 0 0-2.4-2.4C22.4.1 14 .1 14 .1s-8.4 0-10.5.6A3.4 3.4 0 0 0 1.1 3.1C.5 5.2.5 10 .5 10s0 4.8.6 6.9a3.4 3.4 0 0 0 2.4 2.4c2.1.6 10.5.6 10.5.6s8.4 0 10.5-.6a3.4 3.4 0 0 0 2.4-2.4c.6-2.1.6-6.9.6-6.9s0-4.8-.6-6.9ZM11.2 14.3V5.7L18.5 10l-7.3 4.3Z" />
        </svg>
        <span>YouTube</span>
      </span>
    ),
  },
  {
    name: "Alibaba.com",
    content: (
      <span className="inline-flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight">Alibaba.com</span>
        <span className="text-[7px] font-medium tracking-wide opacity-70">
          Global trade starts here.
        </span>
      </span>
    ),
  },
  {
    name: "IBM",
    content: (
      <span className="font-mono text-2xl font-black tracking-[0.14em] opacity-95">
        IBM
      </span>
    ),
  },
  {
    name: "Outbrain",
    content: (
      <span className="inline-flex items-center gap-0.5 text-lg font-bold tracking-tight">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-current text-[9px] font-black">
          oo
        </span>
        <span>utbrain</span>
      </span>
    ),
  },
  {
    name: "ManyChat",
    content: (
      <span className="inline-flex items-center gap-1.5 text-lg font-bold tracking-tight">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path d="M12 3a6 6 0 0 0-6 6c0 1.4.4 2.6 1.2 3.6l-.9 3.6c-.2.7.5 1.3 1.2 1l3.1-1.3c.5.1.9.1 1.4.1a6 6 0 0 0 0-12Zm-2.2 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm4.4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
        </svg>
        <span>ManyChat</span>
      </span>
    ),
  },
];

export default function BrandMarquee() {
  return (
    <section
      aria-label="Brand logos showcase"
      className="brand-marquee-wrapper relative overflow-hidden border-t border-white/15 bg-gradient-to-r from-[#2e1065] via-[#5b21b6] to-[#1d4ed8] py-12 sm:py-16"
    >
      {/* Edge fade masks matched to the purple-to-blue gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#2e1065] to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#1d4ed8] to-transparent sm:w-32"
      />

      {/* Infinite Right-to-Left Scrolling Track */}
      <div className="brand-marquee-track flex w-max items-center">
        {[0, 1].map((loopIdx) => (
          <div
            key={loopIdx}
            aria-hidden={loopIdx === 1 ? "true" : undefined}
            className="flex shrink-0 items-center gap-16 pr-16 sm:gap-24 sm:pr-24"
          >
            {BRAND_LOGOS.map((brand) => (
              <div
                key={`${loopIdx}-${brand.name}`}
                className="cursor-default select-none scale-[1.4] text-white/95 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.52] hover:text-white hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.75)] sm:scale-[1.58] sm:hover:scale-[1.68]"
              >
                {brand.content}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
