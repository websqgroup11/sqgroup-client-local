import { useState, useRef, useEffect } from "react";
import bgImage from "../../public/assets/business-units/agricultural/map_img.webp";
import Link from "next/link";

const reasons = [
  {
    title: "Integrated Portfolio",
    body: "Solutions spanning crops, mechanisation, livestock, fisheries and post-harvest agriculture.",
  },
  {
    title: "Nationwide Reach",
    body: "Distribution, dealer, service and field networks designed to bring products and knowledge closer to farmers.",
  },
  {
    title: "Service Commitment",
    body: "Strong after-sales capability—particularly in farm mechanisation—helps protect farmer productivity when equipment downtime matters.",
  },
  {
    title: "Technical Knowledge",
    body: "Agricultural products are supported by practical guidance from technical and field teams.",
  },
  {
    title: "Access & Affordability",
    body: "Financing initiatives make modern machinery more accessible to farmers.",
  },
  {
    title: "Bangladesh Focus",
    body: "Solutions are built around the realities of Bangladesh's crops, climate, farming systems and rural economy.",
  },
  {
    title: "Farm-to-Market Vision",
    body: "Our ambitions extend beyond farm inputs towards post-harvest quality, packaging and market connectivity.",
  },
];

function AccordionItem({
  item,
  isOpen,
  onClick,
}: {
  item: { title: string; body: string };
  isOpen: boolean;
  onClick: () => void;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (bodyRef.current) {
      setHeight(isOpen ? bodyRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div className="rounded-lg overflow-hidden">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-5 py-4 text-left transition-colors duration-300"
        style={{
          background: isOpen ? "#c8e04a" : "rgba(255,255,255,0.06)",
          color: isOpen ? "#2d4a1e" : "rgba(255,255,255,0.9)",
        }}
      >
        <span className="font-semibold text-sm">{item.title}</span>
        <span
          className="text-lg leading-none font-light ml-4 shrink-0 transition-transform duration-300"
          style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          +
        </span>
      </button>

      <div
        style={{
          height: `${height}px`,
          overflow: "hidden",
          transition: "height 0.35s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <div
          ref={bodyRef}
          className="px-5 py-4 text-sm leading-relaxed"
          style={{
            background: "rgba(255,255,255,0.04)",
            color: "rgba(255,255,255,0.75)",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {item.body}
        </div>
      </div>
    </div>
  );
}

export default function WhySQAgriculture() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className=" w-full flex items-center justify-center relative overflow-hidden">
  
      <img
        src={bgImage.src}
        alt="Agricultural background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ background: "rgba(30, 55, 18, 0.78)" }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row gap-12 items-start">
    
        <div className="flex-1 min-w-0 lg:max-w-sm">
        
          <div className="flex items-center gap-2 mb-4">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#c8e04a]"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z"
                fill="currentColor"
              />
            </svg>
            <span
              className="text-sm font-semibold tracking-widest uppercase"
              style={{ color: "#c8e04a" }}
            >
              WHY SQ AGRICULTURE
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
            Built Around
            <br />
            Farmer Value
          </h2>

          <div className="w-16 h-px bg-white/40 mb-5" />

          <p className="text-white/75 text-sm leading-relaxed font-medium mb-8 max-w-xs">
            Comprehensive agricultural solutions designed for Bangladesh's
            farmers—spanning inputs, machinery, and market connectivity.
          </p>


          <Link href={'/contact'}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-bold text-sm text-[#2d4a1e] transition-opacity hover:opacity-90 active:scale-95"
            style={{ background: "#c8e04a" }}
          >
            Contact Us
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 17L17 7M17 7H7M17 7v10"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Right Card */}
        <div
          className="flex-1 min-w-0 rounded-2xl p-6 lg:p-8"
          style={{
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <h3 className="text-xl font-bold text-white mb-5">
            Why Choose SQ Agriculture
          </h3>

          <div className="flex flex-col gap-3">
            {reasons.map((item, i) => (
              <AccordionItem
                key={i}
                item={item}
                isOpen={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
