"use client"
import AgricultureAmbition from "@/components/agricultureAmbition";
import AgricultureCounter from "@/components/agricultureCounter";
import AgricultureFourSection from "@/components/agricultureFourSection";
import AgricultureGrowth from "@/components/agricultureGrowth";
import WhySQAgriculture from "@/components/whySQAgriculture";
import { Earth, Section, TreePine } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import agricultureImg2 from '../../../../../public/assets/business-units/agricultural/agricultureImg02.webp'
import ecosystemImg1 from '../../../../../public/assets/business-units/agricultural/ecosystemImg4.webp'
import ecosystemImg2 from '../../../../../public/assets/business-units/agricultural/ecosystemImg6.webp'
import ecosystemImg3 from '../../../../../public/assets/business-units/agricultural/ecosystemImg5.webp'

import businessImg1 from '../../../../../public/assets/business-units/agricultural/business/businessImg1.webp'
import businessImg2 from '../../../../../public/assets/business-units/agricultural/business/businessImg2.webp'
import businessImg3 from '../../../../../public/assets/business-units/agricultural/business/businessImg3.webp'
import businessImg4 from '../../../../../public/assets/business-units/agricultural/business/businessImg4.webp'
import businessImg5 from '../../../../../public/assets/business-units/agricultural/business/businessImg5.webp'
import businessImg6 from '../../../../../public/assets/business-units/agricultural/business/businessImg6.webp'

import solutionImg1 from '../../../../../public/assets/business-units/agricultural/solutionImg1.webp'
import solutionImg2 from '../../../../../public/assets/business-units/agricultural/solutionImg2.webp'

import whyImg1 from '../../../../../public/assets/business-units/agricultural/whyImg1.webp'
import whyImg2 from '../../../../../public/assets/business-units/agricultural/whyImg2.webp'

import mechanisationImg1 from '../../../../../public/assets/business-units/agricultural/mechanisationImg1.webp'
import mechanisationImg2 from '../../../../../public/assets/business-units/agricultural/mechanisationImg2.webp'

import farmImg1 from '../../../../../public/assets/business-units/agricultural/farmImg1.webp'

const publicPath = process.env.NEXT_PUBLIC_BASE_PATH ? `/${process.env.NEXT_PUBLIC_BASE_PATH}`.replace(/\/\/+/, "/") : "";
const video2 = `${publicPath}/assets/banners/banner-video/sqHeroBanner.mp4`;
const video5 = `${publicPath}/assets/business-units/agricultural/banner-video/agriculturalVideo.mp4`;



type MediaType = "youtube" | "mp4" | "image";

interface MediaItem {
  id: number;
  type: MediaType;
  title: string;
  thumbnail: string;
  src: string;
}


const mediaItems: MediaItem[] = [
  {
    id: 1,
    type: "youtube",
    title: "GYXI - Stovery Harvester",
    thumbnail: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=640&h=360&fit=crop&auto=format",
    src: "https://www.youtube.com/embed/UqmE1xWizmw?si=d1pOCEty75IJEOuP",
  },
  {
    id: 2,
    type: "mp4",
    title: "Smart Irrigation System",
    thumbnail: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=640&h=360&fit=crop&auto=format",
    src: video5,
  },
  {
    id: 3,
    type: "image",
    title: "Precision Farming Fields",
    thumbnail: "https://img.magnific.com/free-photo/representation-ecology-sustainability_23-2151896724.jpg?t=st=1789015704~exp=1789019304~hmac=f89339d22406c4121e1762de0e122e3f5aa75943ac6af9744595fa1910143502&w=1480",
    src: "https://img.magnific.com/free-photo/representation-ecology-sustainability_23-2151896724.jpg?t=st=1789015704~exp=1789019304~hmac=f89339d22406c4121e1762de0e122e3f5aa75943ac6af9744595fa1910143502&w=1480",
  },
  {
    id: 4,
    type: "image",
    title: "Green Wheat Season",
    thumbnail: "https://images.unsplash.com/photo-1564417947365-8dbc9d0e718e?w=640&h=360&fit=crop&auto=format",
    src: "https://images.unsplash.com/photo-1564417947365-8dbc9d0e718e?w=1280&h=720&fit=crop&auto=format",
  },
];

const BUSINESSES = [
  {
    id: 1,
    title: "Farm Mechanisation",
    short:
      "Modern agricultural machinery supported by service, spare parts and financing solutions to improve productivity and reduce labour dependency.",
    description:
      "Modern agricultural machinery supported by service, spare parts and financing solutions to improve productivity and reduce labour dependency. The portfolio includes combine harvesters, rice transplanters, tractors, rotavators, threshers, maize shellers, pumps and seedling trays, supported by a nationwide after-sales network.",
    image:businessImg1,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },

  {
    id: 2,
    title: "Crop Solutions",
    short:
      "Seeds, fertilizers, micronutrients and crop-protection solutions designed to support yield, soil health and responsible crop production.",
    description:
      "Seeds, fertilizers, micronutrients and crop-protection solutions designed to support yield, soil health and responsible crop production. The portfolio includes hybrid seeds, balanced fertilization, organic and bio-fertilizers, and a broad range of crop-protection products.",
    image:businessImg2,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M12 22V12" />
        <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
        <path d="M8 5.4A10 10 0 0 1 22 12" />
        <path d="M2 12A10 10 0 0 1 16 5.4" />
        <circle cx="12" cy="5" r="3" />
      </svg>
    ),
  },

  {
    id: 3,
    title: "Animal Nutrition & Health",
    short:
      "Feed, veterinary medicines, vaccines and specialist support for poultry, cattle, fish and shrimp.",
    description:
      "Feed, veterinary medicines, vaccines and specialist support for poultry, cattle, fish and shrimp—helping farmers improve animal health, productivity and farm performance.",
    image:businessImg3,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },

  {
    id: 4,
    title: "Farming & Aquaculture",
    short:
      "Practical crop, livestock and aquaculture operations connecting agricultural knowledge with real farming conditions.",
    description:
      "Practical crop, livestock and aquaculture operations that connect agricultural knowledge with real farming conditions and commercial production.",
    image:businessImg4,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M2 16.1A5 5 0 0 1 5.9 20" />
        <path d="M2 12.05A9 9 0 0 1 9.95 20" />
        <path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
        <line x1="2" y1="20" x2="2.01" y2="20" />
      </svg>
    ),
  },

  {
    id: 5,
    title: "Post-Harvest Solutions",
    short:
      "Treatment, handling and quality-management capabilities designed to reduce post-harvest losses.",
    description:
      "Treatment, handling and quality-management capabilities designed to reduce post-harvest losses and help agricultural products meet increasingly demanding market requirements.",
    image:businessImg5,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },

  {
    id: 6,
    title: "Packaging & Market Access",
    short:
      "Integrated packaging and preparation solutions that protect product quality.",
    description:
      "Integrated packaging and preparation solutions that protect product quality and create opportunities for higher-value domestic and export markets.",
    image:businessImg6,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
];


  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
          <path d="M17 8c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v1h10V8z" />
          <circle cx="12" cy="5" r="1.5" />
          <path d="M7 15l2.5-2.5L11 14l3-3.5 3 3.5" />
        </svg>
      ),
      title: "Mechanisation",
      desc: "Improves timeliness and productivity across farm operations.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M17 8C8 10 5.9 16.17 3.82 21H5.71C6.86 18.44 8.07 17.17 10 17c2 0 2.5 1 4 1 3.5 0 4.5-3.5 4.5-3.5C17.5 14 16 15 14 15c-1.5 0-2.5-1-4-1s-2.5 1-4 1v-1c2.5-2 5-4 11-6V8z" />
        </svg>
      ),
      title: "Quality Seed",
      desc: "Establishes yield potential for every growing season.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M12 3L4 9v12h5v-7h6v7h5V9L12 3zm0 7a2 2 0 110-4 2 2 0 010 4z" />
        </svg>
      ),
      title: "Crop Nutrition",
      desc: "Supports healthy growth and long-term soil productivity.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M12 2a10 10 0 100 20A10 10 0 0012 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
        </svg>
      ),
      title: "Crop Protection",
      desc: "Protects the farmer's investment against pests and disease.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zm9.75 0a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM4.75 17.5a4.75 4.75 0 019.5 0v.5H4.75v-.5zm10.25 0a4.75 4.75 0 019.5 0v.5h-9.5v-.5z" />
        </svg>
      ),
      title: "Animal Nutrition",
      desc: "Strengthens livestock and fisheries performance.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M20 4H4v2l8 5 8-5V4zm0 4.236l-8 5-8-5V20h16V8.236z" />
        </svg>
      ),
      title: "Post-Harvest",
      desc: "Preserves quality and value after production.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M3 3h18v4H3V3zm0 6h12v2H3V9zm0 4h12v2H3v-2zm0 4h18v4H3v-4zm14-8h4v6h-4V9z" />
        </svg>
      ),
      title: "Packaging",
      desc: "Helps convert production into greater commercial value.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      ),
      title: "Market Access",
      desc: "Market connectivity converts production into commercial value.",
    },
  ];

  // const steps = [
  //   { label: "Inputs", color: "bg-amber-500" },
  //   { label: "Farming", color: "bg-green-600" },
  //   { label: "Harvest", color: "bg-yellow-500" },
  //   { label: "Quality", color: "bg-emerald-500" },
  //   { label: "Market", color: "bg-orange-500" },
  // ];


export default function page() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalItem, setModalItem] = useState<MediaItem | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartX = useRef<number>(0);

  const active = mediaItems[activeIndex];

  const [activeCard, setActiveCard] = useState<number | null>(null);

  function openModal(item: MediaItem) {
    setModalItem(item);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setModalItem(null);
  }

  function handleSlide(dir: "prev" | "next") {
    setActiveIndex((i) =>
      dir === "next"
        ? (i + 1) % mediaItems.length
        : (i - 1 + mediaItems.length) % mediaItems.length
    );
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) handleSlide(diff > 0 ? "next" : "prev");
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeModal();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      <div className="relative w-full">
       <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          // poster="/images/hero-poster.jpg"
          className="w-full h-full object-cover"
        >
          <source
            src={video5}
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-black/60" />
      </div>

        <div className="container mx-auto">
            <div className="relative z-10 flex flex-col justify-between min-h-[calc(100vh-80px)] px-6 md:px-12 pb-12 lg:pt-12 pt-32 md:pt-16">
            <div className="">
              <p className="text-lime-400 text-xs tracking-widest uppercase mb-5 flex items-center gap-2">
                <span className="inline-block w-4 h-px bg-lime-400" />
                Provide Future Proof Solutions
              </p>

              <h1 className="text-5xl max-w-lg md:text-7xl font-display font-bold text-white leading-none mb-3 tracking-tight">
                SQ <span className="text-lime-500">Agriculture</span>
              </h1>
              <h1 className="text-5xl max-w-lg md:text-7xl font-display font-bold text-white leading-none mb-8 tracking-tight italic">
                Solutions.
              </h1>

              <p className="text-white/60 text-sm md:text-base leading-relaxed mb-4 max-w-2xl">
               SQ Agriculture is the integrated agricultural business of SQ Group, built around one purpose: helping Bangladesh's farmers produce more, farm better and create greater value from every harvest.
              Our businesses support farmers across the agricultural value chain—from mechanisation, seeds, crop nutrition and crop protection to animal feed, animal healthcare, aquaculture, farming, post-harvest treatment and market preparation.
              </p>
              <p className="text-white/60 text-sm md:text-base leading-relaxed mb-10 max-w-2xl">
              By combining quality products with field knowledge, technical support, service infrastructure and market connectivity, SQ Agriculture is helping accelerate the transition towards a more productive, resilient and commercially sustainable agricultural sector.
              Better Farming. Better Harvests. Better Lives.
              Recommended hero image: modern Bangladeshi agriculture showing a combine harvester or rice transplanter operating in a green paddy field with farmers. This immediately establishes mechanization + Bangladesh.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link href='#farms' className="flex items-center gap-2 cursor-pointer bg-white text-black text-sm font-semibold rounded-full px-5 py-2.5 hover:bg-lime-50 transition-colors">
                  Start Investing
                  <span className="w-5 h-5 rounded-full bg-lime-600 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-3 h-3 text-white fill-none stroke-white stroke-2">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
                <Link href={'#businesses'} className="flex items-center gap-2 border border-white/40 text-white text-sm font-semibold rounded-full px-5 py-2.5 hover:bg-white/10 transition-colors">
                  Meet the Farmers
                  <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-3 h-3 text-white fill-none stroke-white stroke-2">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>

            <div className="self-end w-full md:w-auto mt-12 md:mt-0">
              <div
                className="lg:absolute bottom-16 right-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden cursor-pointer w-full md:w-[280px] lg:w-[420px] shadow-2xl"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {/* Link-out icon */}
                <button
                  className="absolute top-3 right-3 z-20 w-7 h-7 cursor-pointer rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors shadow"
                  onClick={() => openModal(active)}
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-black stroke-2">
                    <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <div className="px-4 pt-4 pb-2">
                  <p className="text-white text-sm font-semibold truncate">{active.title}</p>
                  <span className="inline-block mt-1 text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-full bg-lime-500/30 text-green-300">
                    {active.type === "youtube" ? "▶ YouTube" : active.type === "mp4" ? "▶ Video" : "📷 Photo"}
                  </span>
                </div>

                <div
                  className="relative mx-4 mb-4 rounded-xl overflow-hidden aspect-video bg-black/40 group"
                  onClick={() => openModal(active)}
                >
                  <img
                    src={active.thumbnail}
                    alt={active.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {(active.type === "youtube" || active.type === "mp4") && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-black ml-0.5">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between px-4 pb-4">
                  <div className="flex gap-1.5">
                    {mediaItems.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        className={`rounded-full transition-all duration-300 ${
                          i === activeIndex
                            ? "w-5 h-1.5 bg-white"
                            : "w-1.5 h-1.5 bg-white/40"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleSlide("prev")}
                      className="w-6 h-6 rounded-full cursor-pointer bg-white/20 hover:bg-white/40 transition-colors flex items-center justify-center"
                    >
                      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-none stroke-white stroke-2">
                        <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleSlide("next")}
                      className="w-6 h-6 rounded-full cursor-pointer bg-white/20 hover:bg-white/40 transition-colors flex items-center justify-center"
                    >
                      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-none stroke-white stroke-2">
                        <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {modalOpen && modalItem && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={closeModal}
            >
              <div
                className="relative w-full max-w-3xl bg-[#111] rounded-2xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                  <div>
                    <p className="text-white font-semibold text-sm">{modalItem.title}</p>
                    <span className="text-white/50 text-xs uppercase tracking-wider">
                      {modalItem.type === "youtube" ? "YouTube Video" : modalItem.type === "mp4" ? "MP4 Video" : "Photo"}
                    </span>
                  </div>
                  <button
                    onClick={closeModal}
                    className="w-8 h-8 rounded-full cursor-pointer bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-white stroke-2">
                      <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                <div className="aspect-video w-full bg-black">
                  {modalItem.type === "youtube" && (
                    <iframe
                      src={modalItem.src + "?autoplay=1"}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                  {modalItem.type === "mp4" && (
                    <video
                      ref={videoRef}
                      src={modalItem.src}
                      controls
                      autoPlay
                      className="w-full h-full object-contain"
                    />
                  )}
                  {modalItem.type === "image" && (
                    <img
                      src={modalItem.src}
                      alt={modalItem.title}
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>

                <div className="flex gap-3 p-4 overflow-x-auto scrollbar-hide">
                  {mediaItems.map((item, i) => (
                    <button
                      key={item.id}
                      onClick={() => { setModalItem(item); setActiveIndex(i); }}
                      className={`flex-shrink-0 relative rounded-lg overflow-hidden w-20 h-14 transition-all ${
                        modalItem.id === item.id ? "ring-2 ring-green-400" : "opacity-60 hover:opacity-90"
                      }`}
                    >
                      <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                      {(item.type === "youtube" || item.type === "mp4") && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <section id="home" className="pt-16">
        <div className="container mx-auto px-6 pb-16">

          <div className="flex items-center gap-2 mb-5">
            <div className="w-7 h-7 rounded-md flex items-center justify-center bg-lime-500/20">
              🌱
            </div>
            <span className="text-sm font-semibold tracking-wide text-lime-500">
              About Our Ecosystem
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-12">

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight max-w-3xl font-[Outfit,sans-serif] text-[#111111]">
              One Agricultural
              <br />
              <span className="text-lime-500">
                Ecosystem
              </span>
            </h1>

            <div className="lg:max-w-md lg:pt-4">
              <p className="text-gray-500 text-base leading-relaxed">
                Agriculture does not begin or end with a single product.
                A successful harvest depends on the right machinery, quality
                seed, balanced nutrition, responsible crop protection,
                technical knowledge and timely field operations.
              </p>

              <p className="text-gray-500 text-base leading-relaxed mt-4">
                Livestock and fisheries require the same integration of
                nutrition, healthcare and farm management.
              </p>

              <a
                href="#businesses"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold mt-6 bg-lime-500 text-white hover:opacity-90 transition-opacity"
              >
                Explore Our Platforms
                <span>→</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 h-auto lg:h-[500px]">

            <div className="relative rounded-2xl overflow-hidden h-64 lg:h-auto">
              <Image
                src={ecosystemImg1.src}
                alt="Agricultural field"
                className="w-full h-full object-cover"
                width={200}
                height={500}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#1C3A2E]/50 to-transparent" />
            </div>

            <div className="flex flex-col gap-3">

              <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-5 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3 bg-lime-500/30">
                  <TreePine className="text-lime-600"></TreePine>
                </div>

                <p className="font-bold text-sm">
                  Fresh & Natural
                </p>

                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  Organic inputs for healthier yields and sustainable soil
                </p>
              </div>

              <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-5 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3 bg-lime-500/30">
                  <Earth className="text-lime-600"></Earth>
                </div>

                <p className="font-bold text-sm">
                  Sustainable Farming
                </p>

                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  Integrated practices that protect land and boost productivity
                </p>
              </div>

            </div>

            <div className="flex flex-col gap-3">

              <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="text-4xl font-black text-lime-500">
                  95%
                </div>

                <p className="text-xs font-semibold text-gray-600 mt-1">
                  Client Satisfaction
                </p>
              </div>

              <div className="relative rounded-2xl overflow-hidden flex-1">
                <Image
                  src={ecosystemImg2.src}
                  alt="Agricultural machinery"
                  className="w-full h-full object-cover"
                  width={200}
                  height={500}
                />
              </div>

            </div>

            <div className="relative rounded-2xl overflow-hidden h-64 lg:h-auto">

              <Image
                src={ecosystemImg3.src}
                alt="Farmer working in field"
                className="w-full h-full object-cover"
                width={200}
                height={500}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              <a
                href="#businesses"
                className="absolute top-4 right-4 px-4 py-2.5 rounded-full text-sm font-semibold bg-lime-500 text-white hover:opacity-90 transition-opacity"
              >
                Contact Us →
              </a>

              <div className="absolute bottom-4 left-4 right-4 rounded-xl p-4 bg-lime-500">
                <p className="text-white text-sm font-bold">
                  Quality You Can Trust
                </p>

                <p className="text-gray-100 text-xs mt-1">
                  Six integrated platforms serving every stage of agriculture.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

    <section id="businesses" className="bg-white py-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-6 rounded-full bg-lime-500" />

              <span className="text-sm font-semibold tracking-[0.2em] uppercase text-lime-500">
                Our Business
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight font-['Outfit'] text-[#111111]">
              SQ Agricultural{" "}
              <span className="text-lime-500">
                Business
              </span>
            </h2>
          </div>
          <div className="max-w-xl">
            <p className="text-gray-500 text-base leading-relaxed">
             SQ Agriculture connects the entire agricultural value chain—from farm inputs and mechanisation to animal health, farming, post-harvest management and market access. 
            </p>

            <p className="text-gray-500 text-base leading-relaxed mt-3">
              Through six interconnected business platforms, we provide integrated solutions that help farmers and agricultural enterprises improve productivity, protect quality and build sustainable growth.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {BUSINESSES.map((business) => (
            <div
              key={business.id}
              className="group relative min-h-[390px] rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setActiveCard(business.id)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <Image
                src={business.image}
                alt={business.title}
                width={400}
                height={300}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 transition-all duration-500 ${
                  activeCard === business.id
                    ? "bg-gradient-to-t from-[#1c3a2e]/98 via-[#1c3a2e]/65 to-[#1c3a2e]/20"
                    : "bg-gradient-to-t from-[#111111]/90 via-[#111111]/20 to-transparent"
                }`}
              />
              <div className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold bg-lime-500 text-white">
                {String(business.id).padStart(2, "0")}
              </div>

              <div className="absolute inset-0 p-6 flex flex-col justify-end">

                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                    activeCard === business.id
                      ? "bg-lime-500 text-white"
                      : "bg-lime-500/20 text-lime-500"
                  }`}
                >
                  {business.icon}
                </div>
                <h3 className="text-white text-xl font-bold leading-tight mb-2 font-['Outfit']">
                  {business.title}
                </h3>

               
                 <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeCard === business.id
                      ? "max-h-0 opacity-0 mt-0"
                      : "max-h-[180px] opacity-100 mt-3"
                  }`}
                >
                  <p className="text-gray-200 text-sm leading-relaxed">
                  {business.short}
                </p>
                </div>

                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeCard === business.id
                      ? "max-h-[180px] opacity-100 mt-3"
                      : "max-h-0 opacity-0 mt-0"
                  }`}
                >
                  <p className="text-gray-200 text-sm leading-relaxed">
                    {business.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-4">

                  <div className="flex-1 h-px bg-lime-500/40" />

                  <span className="flex items-center gap-1.5 text-xs font-semibold text-lime-500">
                    Explore

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3.5 h-3.5 group-hover:-rotate-90 duration-200"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
   
    <section className=" pb-16">
      <div className="mx-auto min-h-[500px] overflow-hidden relative bg-lime-500 ">

        <Image
          src={farmImg1.src}
          alt="Aerial view of agricultural fields"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          width={1300}
          height={300}
        />

        <div className="container mx-auto">
          <div className="relative z-10 flex flex-col items-center justify-between gap-6 px-10 py-12 md:flex-row">

          <div>
            <h3 className="mb-2 text-4xl font-black text-white font-['Outfit']">
              Ready to Transform Your Farm?
            </h3>

            <p className="text-sm text-gray-200">
              Connect with SQ Agriculture and access the full ecosystem today.
            </p>
          </div>

          <div className="flex lg:flex-row flex-col flex-shrink-0 gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-lime-600 transition-opacity hover:opacity-90"
            >
              Contact Us
            </Link>

            <Link
              href="#businesses"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-80"
            >
              Our Platforms
            </Link>
          </div>

        </div>
        </div>
      </div>
    </section>

    <section>
      <div className="min-h-screen bg-white font-sans">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12 gap-5 items-start">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lime-500">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21H5.71C6.86 18.44 8.07 17.17 10 17c2 0 2.5 1 4 1 3.5 0 4.5-3.5 4.5-3.5C17.5 14 16 15 14 15c-1.5 0-2.5-1-4-1s-2.5 1-4 1v-1c2.5-2 5-4 11-6V8z" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-gray-700 tracking-wide uppercase">
                Why Choose SQ Agriculture
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              From Farm Inputs to{" "}
              <span className="text-lime-500">Market Access</span>
            </h1>

            <p className="text-gray-600 text-base leading-relaxed mb-8 max-w-lg">
              SQ Agriculture's long-term strength lies in connecting activities
              that traditionally operate separately — supporting more of the
              farmer's journey from inputs to market.
            </p>

            <div className="lg:flex items-first gap-6">
              <div className="rounded-2xl overflow-hidden w-72 h-64 shrink-0">
                <img
                  src={whyImg1.src}
                  alt="Farmer tending plants inside a greenhouse"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="relative flex items-center justify-center w-36 h-36 lg:mt-0 mt-5 rounded-full border-4 border-green-800 bg-green-800 text-white shrink-0 overflow-hidden">
                
                <div className="absolute inset-0 animate-spin [animation-duration:10s]">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full"
                  >
                    <defs>
                      <path
                        id="textCircle"
                        d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="none"
                      />
                    </defs>

                    <text
                      fill="#fbbf24"
                      fontSize="7"
                      fontWeight="700"
                      letterSpacing="2"
                      className="uppercase"
                    >
                      <textPath href="#textCircle" startOffset="0%">
                        Fresh · Organic · Quality · Nature · Fresh · Organic ·
                      </textPath>
                    </text>
                  </svg>
                </div>

                <div className="relative z-10 text-3xl font-extrabold text-amber-400">
                  100%
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col gap-3">
            <div className="self-end absolute top-5 right-5 bg-white rounded-2xl shadow-lg px-6 py-4 mr-4 mb-2 z-10">
              <div className="text-3xl font-extrabold text-gray-900">25+</div>
              <div className="text-xs font-bold tracking-widest uppercase text-gray-500 mt-1">
                Years of Farming
              </div>
            </div>

         
            <div className="rounded-2xl overflow-hidden h-96 w-full">
              <Image
                src={whyImg2.src}
                alt="Rows of green crops in field at sunset"
                className="w-full h-full object-cover"
                width={400}
                height={300}
              />
            </div>
          </div>
        </div>
      </div>

      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-lime-500 mb-2">
            Supporting More of the Farmer's Journey
          </p>
          <h2 className="text-3xl font-extrabold text-gray-900">
            Our Integrated Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-gray-50 rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-full bg-lime-500/10 flex items-center justify-center text-lime-500 mb-4 shrink-0">
                {f.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-2xl overflow-hidden">
          <div className="h-56 overflow-hidden rounded-2xl">
            <Image
              src={solutionImg2.src}
              alt="Farmer standing in green crop field"
              className="w-full h-full object-cover"
              width={400}
              height={300}
            />
          </div>
          <div className="h-56 overflow-hidden rounded-2xl">
            <Image
              src={solutionImg1.src}
              alt="Green grass field near mountains"
              className="w-full h-full object-cover"
              width={400}
              height={300}
            />
          </div>
        </div>
      </div>
    </div>
    </section>

    <section id="farms" className=" bg-lime-500">
      <div className="w-full container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 px-4" >
        <div className="relative h-[480px]">

          <div className="absolute left-0 top-0 w-full lg:w-[400px] h-[440px] rounded-[2rem] overflow-hidden bg-[#2d6a40]">
            <Image
              src={mechanisationImg1.src}
              alt="Tractor working in a Bangladesh field"
              className="w-full h-full object-cover"
              width={400}
              height={300}
            />
          </div>

          <div className="absolute right-4 top-14 w-52 h-60 rounded-2xl overflow-hidden border-4 border-[#1a4a2e] shadow-2xl bg-[#2d6a40]">
            <Image
              src={mechanisationImg2.src}
              alt="Farmer harvesting in a rice field"
              className="w-full h-full object-cover object-top"
              width={400}
              height={300}
            />
          </div>

          <div className="absolute top-4 right-0 flex items-center gap-2 bg-[#c8e05a] px-3 py-2 rounded-xl shadow-md">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="#1a4a2e" />
            </svg>
            <span className="text-xs font-bold text-[#1a4a2e]">6-Hour Service</span>
          </div>

          <div className="absolute bottom-6 left-2 flex items-center gap-3 bg-[#f5f0e8] px-4 py-3 rounded-2xl shadow-lg">
            <div className="w-10 h-10 rounded-full bg-[#c8e05a] flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2a5 5 0 100 10A5 5 0 0012 2zm0 12c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z" fill="#1a4a2e" />
              </svg>
            </div>
            <div>
              <p className="text-xl font-bold text-[#1a4a2e] leading-tight" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                500+
              </p>
              <p className="text-xs font-medium text-[#4a7a5a]">Authorized Parts Dealers</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">

          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-[#c8e05a] flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#1a4a2e" />
              </svg>
            </div>
            <span className="text-xs font-semibold tracking-widest uppercase text-lime-100">
              Farm Mechanisation
            </span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold leading-tight text-white" style={{ fontFamily: "'Work Sans', sans-serif" }}>
            Making Modern Farming{" "}
            <span className="text-lime-800">More Accessible</span>
          </h1>

          <p className="text-sm leading-relaxed text-white">
            Labour availability and the need for greater productivity are accelerating farm mechanisation across Bangladesh.
            SQ Farm Mechanization provides machinery covering key stages of the crop cycle, while combining equipment sales
            with after-sales service, spare-parts availability and farmer financing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-[#1e5535] p-4 rounded-xl">
              <div className="w-9 h-9 rounded-lg bg-[#c8e05a] flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zm-.5 1.5 1.96 2.5H17V9.5h2.5zM6 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm13 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" fill="#1a4a2e" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Full Crop Cycle Coverage</p>
                <p className="text-xs mt-0.5 text-[#7ab090] leading-relaxed">
                  Machinery for every stage from soil prep to harvest
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-[#1e5535] p-4 rounded-xl">
              <div className="w-9 h-9 rounded-lg bg-[#c8e05a] flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" fill="#1a4a2e" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">After-Sales Service</p>
                <p className="text-xs mt-0.5 text-[#7ab090] leading-relaxed">
                  Six-hour objective at own sales and service centres
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm italic text-lime-800 border-l-2 border-lime-800 pl-4">
            "Our objective is not simply to sell machines. It is to keep farmers productive when timing matters most."
          </p>

          <div className="flex items-center gap-4 mt-1">
            <button className="flex items-center gap-3 bg-[#c8e05a] text-[#1a4a2e] px-6 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity">
              Learn More
              <span className="w-7 h-7 rounded-full bg-[#1a4a2e] flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M8 5l8 7-8 7" stroke="#c8e05a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <button className="text-sm font-medium text-white underline underline-offset-4 hover:opacity-70 transition-opacity">
              Our Services
            </button>
          </div>
        </div>
      </div>
    </section>
    
    <section>
      <AgricultureCounter></AgricultureCounter>
    </section>

    <section>
      <AgricultureFourSection></AgricultureFourSection>
    </section>
    
    <section className="mt-20">
      <WhySQAgriculture></WhySQAgriculture>
    </section>

    <section>
       <AgricultureGrowth></AgricultureGrowth>
    </section>

    <section>
      <AgricultureAmbition></AgricultureAmbition>
    </section>

    <section className="mt-15 pb-16 rounded-2xl">
      <div className="mx-auto container relative bg-lime-500 rounded-2xl ">

        <img
          src={agricultureImg2.src}
          alt="Aerial view of agricultural fields"
          className="absolute inset-0 w-full h-full object-cover object- opacity-60 rounded-2xl"
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative z-10 flex flex-col items-center justify-between gap-6 px-10 py-12">

          <div className="text-center">
            <h3 className="mb-2 text-4xl font-black text-white text-shadow-2xs font-['Outfit']">
              Powered by Practical Agriculture
            </h3>

            <p className="text-sm text-gray-200 text-shadow-2xs">
              Behind SQ Agriculture's businesses are crop, livestock, aquaculture, post-harvest and packaging activities that allow the Group to apply agricultural knowledge in real farming environments and better understand the complete farm-to-market value chain.
            </p>
          </div>

          <div className="flex lg:flex-row flex-col flex-shrink-0 gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-lime-600 transition-opacity hover:opacity-90"
            >
              Contact Us
            </Link>

            <Link
              href="#businesses"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-80"
            >
              Our Platforms
            </Link>
          </div>

        </div>
        </div>
      </div>
    </section>

    </div>
  );
}

