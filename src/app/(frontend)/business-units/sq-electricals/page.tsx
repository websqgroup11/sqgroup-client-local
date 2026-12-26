"use client"
import { Button } from '@/components/ui/button';
import { 
  ChevronRight, 
  Building2, 
  Home, 
  Wrench, 
  FileText, 
  Award,
  Zap,
  Factory,
  Globe,
  Shield,
  CheckCircle,
  ArrowRight,
  ArrowDown,
  Lightbulb,
  BatteryCharging
} from 'lucide-react';
import Image from 'next/image';
import sqelectricalsImg from '../../../../../public/assets/factory/factory.webp'
import sqelectricalsImg1 from '../../../../../public/assets/business-units/sq-electricals/Suvastu-Suraiya-Trade-Center-Final-photo.jpg (1)2.jpeg'
import sqelectricalsImg2 from '../../../../../public/assets/business-units/sq-electricals/sq-electricals-business.jpeg'
import sqelectricalsImg3 from '../../../../../public/assets/business-units/sq-electricals/sq-electricals3.webp'
import sqelectricalsImg4 from '../../../../../public/assets/business-units/sq-electricals/sq-electricals1.png'
import sqelectricalsImg5 from '../../../../../public/assets/business-units/sq-electricals/sq-electricals2.jpg'
import Link from 'next/link';
import { useState } from "react";
import { X } from "lucide-react";

const youtubeUrl=""
const mp4Url ="/assets/banners/banner-video/sqCables.mp4";

const brand = {
    name: "SQ Electricals Ltd.",
    tagline: "Powering Bangladesh. Connecting Possibilities.",
    description:
      "SQ Electricals Ltd. is the flagship electrical business of SQ Group and the home of the SQ electrical brand. Built on market presence, customer relationships and commitment to Safety & Quality, we serve Bangladesh's evolving electrical needs—from homes and commercial developments to industries, utilities and major infrastructure.",
    ambition:
      "Our ambition extends beyond individual products. We are building an integrated electrical business capable of supporting customers across the power value chain.",
    strap: "One Brand. One Electrical Ecosystem. One Trusted Partner.",
  };

  const businesses = [
    {
      title: "Power & Infrastructure",
      desc: "Power cables, transformers, busbar trunking and power distribution solutions.",
      icon: "⚡",
      bg: "from-blue-500/10 to-cyan-500/10",
      border: "border-blue-200/50",
    },
    {
      title: "Energy Management",
      desc: "Smart meters and technologies supporting increasingly intelligent power networks.",
      icon: "📊",
      bg: "from-orange-500/10 to-teal-500/10",
      border: "border-orange-200/50",
    },
    {
      title: "Building Electricals",
      desc: "Building wires, circuit protection, switches, sockets and electrical accessories.",
      icon: "🏗️",
      bg: "from-amber-500/10 to-orange-500/10",
      border: "border-amber-200/50",
    },
    {
      title: "Lighting & Comfort",
      desc: "Energy-efficient lighting and fan solutions.",
      icon: "💡",
      bg: "from-yellow-500/10 to-amber-500/10",
      border: "border-yellow-200/50",
    },
    {
      title: "Industrial Electrical Solutions",
      desc: "Specialised cables, super enamelled wire and products for industrial and engineering applications.",
      icon: "🏭",
      bg: "from-purple-500/10 to-pink-500/10",
      border: "border-purple-200/50",
    },
  ];

  const markets = [
    { label: "Residential", desc: "Safe, reliable and affordable electrical products for everyday life.", icon: "🏠" },
    { label: "Commercial", desc: "Integrated solutions for offices, shopping centres, hotels, hospitals.", icon: "🏢" },
    { label: "Industrial", desc: "Reliable products for demanding manufacturing and industrial environments.", icon: "⚙️" },
    { label: "Infrastructure", desc: "Solutions for transportation, energy, public infrastructure projects.", icon: "🌉" },
    { label: "Utilities", desc: "Products supporting electricity distribution, transformation and measurement.", icon: "🔌" },
  ];

  const whyItems = [
    { label: "Safety & Quality", desc: "Our fundamental brand promise.", icon: "🛡️" },
    { label: "Complete Solutions", desc: "From everyday products to sophisticated power infrastructure.", icon: "🔧" },
    { label: "Competitive Value", desc: "The right balance of quality, performance and affordability.", icon: "💰" },
    { label: "Supply Reliability", desc: "Supported by integrated manufacturing and nationwide distribution.", icon: "📦" },
    { label: "Technical Capability", desc: "Engineering expertise for increasingly sophisticated requirements.", icon: "🔬" },
    { label: "Customer Reach", desc: "Serving consumer, trade, project and utility markets across Bangladesh.", icon: "🌍" },
    { label: "Long-Term Partnership", desc: "Relationships built beyond individual transactions.", icon: "🤝" },
  ];

  const growthPriorities = [
    "Strengthen Market Leadership — Grow established categories while entering strategically important new segments.",
    "Deepen Customer Relationships — Progress from individual product sales towards integrated solutions and long-term partnerships.",
    "Expand Project & Institutional Business — Increase engagement with developers, industries, utilities, EPC contractors, consultants and government projects.",
    "Build Export Markets — Leverage our manufacturing capability and proximity to Chattogram Port to develop international opportunities.",
    "Accelerate Innovation — Respond to smarter infrastructure, energy efficiency and emerging electrical technologies.",
  ];


  const TEAL = '#FF5722'

const services = [
{
icon: (
<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
<path d="M4 24l7-7 4 4 6-8 7 11H4z" stroke={TEAL} strokeWidth="2" strokeLinejoin="round"/>
<circle cx="22" cy="9" r="3" stroke={TEAL} strokeWidth="2"/>
</svg>
),
title: 'Residential',
desc: 'Safe, reliable and affordable electrical products for everyday life.',
},
{
icon: (
<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
<rect x="5" y="8" width="22" height="16" rx="2" stroke={TEAL} strokeWidth="2"/>
<path d="M10 13h12M10 17h8" stroke={TEAL} strokeWidth="2" strokeLinecap="round"/>
</svg>
),
title: 'Commercial',
desc: 'Integrated solutions for offices, shopping centres, hotels, hospitals, educational institutions and developments.',
},
{
icon: (
<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
<circle cx="16" cy="16" r="11" stroke={TEAL} strokeWidth="2"/>
<path d="M16 10v6l4 2" stroke={TEAL} strokeWidth="2" strokeLinecap="round"/>
</svg>
),
title: 'Industrial',
desc: 'Reliable products and technical solutions for demanding manufacturing and industrial environments.',
},
{
icon: (
<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
<path d="M8 20c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke={TEAL} strokeWidth="2" strokeLinecap="round"/>
<circle cx="16" cy="11" r="3" stroke={TEAL} strokeWidth="2"/>
<path d="M4 26h24" stroke={TEAL} strokeWidth="2" strokeLinecap="round"/>
</svg>
),
title: 'Infrastructure',
desc: 'Electrical solutions for transportation, energy, public infrastructure and major development projects.',
},
{
icon: (
<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
<rect x="4" y="6" width="24" height="16" rx="2" stroke={TEAL} strokeWidth="2"/>
<path d="M10 28h12M16 22v6" stroke={TEAL} strokeWidth="2" strokeLinecap="round"/>
</svg>
),
title: 'Utilities',
desc: 'Products supporting electricity distribution, transformation, measurement and network development.',
},
];


function StarRating() {
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(i => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#FFB800"><path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7z"/></svg>
      ))}
    </div>
  )
}


export default function Page() {
  const [isOpen, setIsOpen] = useState(false);
  const getYoutubeEmbedUrl = (url: string) => {
    try {
      const parsedUrl = new URL(url);

      if (parsedUrl.hostname.includes("youtube.com")) {
        const videoId = parsedUrl.searchParams.get("v");

        if (videoId) {
          return `https://www.youtube.com/embed/${videoId}`;
        }
      }
      if (parsedUrl.hostname.includes("youtu.be")) {
        const videoId = parsedUrl.pathname.substring(1);

        if (videoId) {
          return `https://www.youtube.com/embed/${videoId}`;
        }
      }
      if (url.includes("/embed/")) {
        return url;
      }

      return url;
    } catch {
      return url;
    }
  };

  const youtubeEmbedUrl = youtubeUrl
    ? getYoutubeEmbedUrl(youtubeUrl)
    : null;

  const handleClose = () => {
    setIsOpen(false);
  };
  return (
   <div>
    <div className="">
      <section className="relative min-h-[600px] flex items-center justify-start py-20">
        <Image
          src={sqelectricalsImg2}
          alt="Team collaboration"
          className="absolute inset-0 w-full h-full object-cover "
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
          <div className="relative z-10 px-4 max-w-3xl text-left pt-5 pb-20 ml-20">
          <div>
            <div
              onClick={() => setIsOpen(true)}
              className="w-12 h-12 rounded-full border-2 border-orange-600 flex items-center justify-center mb-6 cursor-pointer hover:bg-white/20 transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="#f54a00"
              >
                <path d="M6 3l7 5-7 5V3z" />
              </svg>
            </div>

            {/* Video Modal */}
            {isOpen && (
              <div
                className="top-32 fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={handleClose}
              >
                <div
                  className="relative w-full max-w-5xl bg-black rounded-xl overflow-hidden shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={handleClose}
                    className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-colors"
                  >
                    <X size={22} />
                  </button>

                  {/* Video Area */}
                  <div className="relative w-full aspect-video">
                    
                    {/* YouTube Video */}
                    {youtubeEmbedUrl ? (
                      <iframe
                        src={youtubeEmbedUrl}
                        title="YouTube video"
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : mp4Url ? (
                      /* MP4 Video */
                      <video
                        className="absolute inset-0 w-full h-full object-contain"
                        controls
                        autoPlay
                        playsInline
                      >
                        <source src={mp4Url} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    ) : (
                      /* No Video */
                      <div className="absolute inset-0 flex items-center justify-center text-white">
                        <p className="text-lg">
                          Video is not available.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
           <div className="flex lg:order-1 order-2  items-center pt-2 lg:px-0 px-4">
              <div className='max-w-2xl'>
                <div className="flex gap-1 items-center">
                  <Zap className="w-4 h-4 text-orange-400" />
                  <span className="text-orange-400 text-base font-medium">Industry Leader Since 1985</span>
                </div>
                <h1 className="lg:text-5xl text-3xl font-bold text-white mb-4 leading-tight">
                  SQ Electricals Ltd.
                </h1>
                <h4 className="lg:text-2xl text-base font-semibold text-gray-100 mb-6 leading-tight">
                  Powering Progress Through Integrated Electrical Manufacturing Excellence
                </h4>
                <p className="text-gray-200 mb-8 text-base leading-relaxed">
                  The home of the renowned "SQ" brand, SQ Electricals Ltd. is the flagship manufacturing company of SQ Group and a key pillar of its vision to become a comprehensive "Total Power Solution" provider in Bangladesh and beyond.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button className="bg-orange-600 text-black px-8 py-6 text-base rounded-full">
                    <span className="text-white">Scroll Bottom </span>
                    <ArrowDown className="ml-2 w-4 h-4 text-white" />
                  </Button>
                  <Link href="/contact">
                    <Button variant="outline" className="border-white/20 text-white bg-transparent hover:bg-green-800 hover:text-white border-2 border-green-800 hover:border-green-500 cursor-pointer px-8 py-6 text-base rounded-full">
                    Contact Us
                  </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-6 h-6 border-2 border-white/60 rounded-full flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="white"><path d="M5 2v6M2 6l3 3 3-3"/></svg>
        </div>
      </section>

     
      <section className=" px-4 pb-20 pt-10 flex gap-15 container mx-auto">
           <div className='flex flex-col gap-6'>
            <div className='lg:order-2 order-1 p-3 lg:p-0'>
              <Image
                src={sqelectricalsImg1}
                alt=''
                className="w-full lg:h-[600px] h-[300px] rounded-2xl object-fill"
              />
            </div>
            <Link href={'/plants/sq-electricals-mirsarai'} className='lg:order-2 order-1 p-3 lg:p-0'>
              <Image
                src={sqelectricalsImg}
                alt=''
                className="w-full lg:h-[500px] h-[300px]  rounded-[100px] object-cover"
              />
            </Link>
           </div>
        <div className="">
        
          <div className="flex flex-col items-center">
            <div className="" style={{ borderColor: TEAL, opacity: 0.3 }} />
            <Image
              src={sqelectricalsImg5}
              alt="Team working"
              className="w-[600px] lg:h-[600px] h-[300px] rounded-full object-cover p-3"
            />
        
              <div className="">
              <div className="inline-flex items-center gap-2 bg-orange-600/10 backdrop-blur-md px-5 py-2 rounded-full text-base font-semibold tracking-wider uppercase border border-black/20 text-orange-600 mb-6">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                {brand.name}
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-[1.05] tracking-tight text-black">
                {brand.tagline}
              </h1>
              <p className="mt-6 text-base md:text-lg text-black max-w-2xl leading-relaxed">
                {brand.description}
              </p>
              <p className='mt-2 text-base md:text-lg text-black max-w-2xl leading-relaxed'>
                {brand.ambition}
              </p>
              <div className="mt-8 flex items-center gap-6 text-white text-base">
                <Link href={'/about-company'} className="flex items-center gap-2 px-5 py-2 bg-btnPrimary rounded-2xl">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Trusted Brand
                </Link>
                <Link href={'/r&d'} className="flex items-center gap-2 px-5 py-2 bg-btnPrimary rounded-2xl">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  Quality Guaranteed
                </Link>
                <Link href={'/plants/sq-electricals-mirsarai'} className="flex items-center gap-2 px-5 py-2 bg-btnPrimary rounded-2xl">
                  <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                  Nationwide Reach
                </Link>
              </div>
              <div className="mt-6 text-base uppercase tracking-[0.2em] text-orange-400 font-semibold">
                {brand.strap}
              </div>
            </div>
          </div>
  
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Markets we serve
</h2>
            <p className="text-gray-400 text-base">From the Home to the National Grid
Serving customers through five principal markets:</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-30">
            {services.map((s) => (
              <div key={s.title} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow group">
                <div className="mb-4">{s.icon}</div>
                <h3 className="font-semibold text-gray-900 text-xl mb-2">{s.title}</h3>
                <p className="text-gray-400 text-base leading-relaxed mb-4">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            A Performance-driven Electricals Company
          </h2>
          <p className="text-gray-400 text-base max-w-3xl mx-auto">
            SQ Electricals is committed to delivering reliable electrical products
            and solutions with a strong focus on quality, performance, safety, and
            customer satisfaction.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start">

          {/* Left Side */}
          <div className="md:w-2/5 space-y-8">
            {[
              {
                step: "Step 1",
                badge: true,
                title: "Product & Requirement Analysis",
                desc:
                  "We understand customer requirements and recommend suitable electrical products and solutions based on application, quality, safety, and budget."
              },
              {
                step: "Step 2",
                badge: false,
                title: "Supply & Project Execution",
                desc:
                  "Our team ensures reliable product sourcing, timely supply, and efficient execution for electrical, commercial, industrial, and project requirements."
              },
              {
                step: "Step 3",
                badge: false,
                title: "Quality & Customer Support",
                desc:
                  "We focus on product quality, dependable service, and continuous customer support to build long-term relationships with our clients and partners."
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-base font-bold"
                    style={{
                      backgroundColor: item.badge ? TEAL : "#f3f4f6",
                      color: item.badge ? "white" : "#9ca3af",
                    }}
                  >
                    {item.step.split(" ")[1]}
                  </div>
                </div>

                <div>
                  {item.badge && (
                    <span
                      className="text-base font-semibold px-2 py-0.5 rounded text-white mb-1 inline-block"
                      style={{ backgroundColor: TEAL }}
                    >
                      {item.step}
                    </span>
                  )}

                  {!item.badge && (
                    <p className="text-base text-orange-600 mb-1">
                      {item.step}
                    </p>
                  )}

                  <h4 className="font-semibold text-gray-900 text-base">
                    {item.title}
                  </h4>

                  {item.badge && (
                    <p
                      className="text-base font-semibold mt-1"
                      style={{ color: TEAL }}
                    >
                      {item.desc}
                    </p>
                  )}

                  {!item.badge && (
                    <p className="text-base text-gray-500 mt-1">
                      {item.desc}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right Side */}
          <div className="md:w-3/5">
            <Image
              src={sqelectricalsImg4}
              alt="Electrical installation and engineering"
              className="w-full h-[400px] rounded-xl object-cover"
            />

            <div className="mt-5">
              <h4 className="font-semibold text-gray-900 mb-2">
                Reliable Electrical Solutions
              </h4>

              <p className="text-gray-400 text-base leading-relaxed">
                SQ Electricals provides a wide range of electrical products and
                solutions designed to support residential, commercial, industrial,
                and infrastructure requirements. Our focus is on dependable
                products, consistent quality, efficient supply, and professional
                customer service.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
    </div>
     <div className="lg:pt-0 px-4 pt-24 container mx-auto">
    
        
      <div className="lg:py-24 py-10 border-t border-gray-100">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
            <Zap className="w-4 h-4 text-[#FF6B35]" />
            <span className="text-[#FF6B35] text-base font-medium">Our Business</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">From Everyday Needs to <span className='text-orange-500'>Critical Infrastructure</span></h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            As Bangladesh urbanises and industrialises, demand is growing for safer, more reliable electrical solutions. SQ Electricals addresses this through five interconnected businesses:
          </p>
        </div>

        <div className="grid grid-cols-1  lg:grid-cols-3 lg:gap-6 gap-3">
          <div className="group bg-gradient-to-br from-[#0b4515] to-[#2d5c1a] p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="bg-[#FF6B35]/20 p-4 rounded-xl w-fit mb-6 group-hover:bg-[#FF6B35] transition-all duration-300">
              <Zap className="w-8 h-8 text-[#FF6B35] group-hover:text-white transition-all duration-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Power & Infrastructure</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Power cables, transformers, busbar trunking and power distribution solutions.
            </p>
            <div className="flex items-center text-[#FF6B35] font-medium group-hover:gap-2 transition-all duration-300">
              Learn More <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          <div className="group bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-[#FF6B35] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="bg-[#FF6B35]/10 p-4 rounded-xl w-fit mb-6 group-hover:bg-[#FF6B35] transition-all duration-300">
              <BatteryCharging className="w-8 h-8 text-[#FF6B35] group-hover:text-white transition-all duration-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Energy Management</h3>
            <p className="text-gray-600 leading-relaxed">
              Smart meters and technologies supporting increasingly intelligent power networks.
            </p>
          </div>

          <div className="group bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-[#FF6B35] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="bg-[#FF6B35]/10 p-4 rounded-xl w-fit mb-6 group-hover:bg-[#FF6B35] transition-all duration-300">
              <Building2 className="w-8 h-8 text-[#FF6B35] group-hover:text-white transition-all duration-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Building Electricals</h3>
            <p className="text-gray-600 leading-relaxed">
              Building wires, circuit protection, switches, sockets and electrical accessories.
            </p>
          </div>

          <div className="group bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-[#FF6B35] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="bg-[#FF6B35]/10 p-4 rounded-xl w-fit mb-6 group-hover:bg-[#FF6B35] transition-all duration-300">
              <Lightbulb className="w-8 h-8 text-[#FF6B35] group-hover:text-white transition-all duration-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Lighting & Comfort</h3>
            <p className="text-gray-600 leading-relaxed">
              Energy-efficient lighting and fan solutions.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-[#0b4515] to-[#2d5c1a]  p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="bg-white/10 p-4 rounded-xl w-fit mb-6 group-hover:bg-[#FF6B35] transition-all duration-300">
              <Factory className="w-8 h-8 text-white group-hover:text-white transition-all duration-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Industrial Electrical Solutions</h3>
            <p className="text-gray-300 leading-relaxed">
              Specialised cables, super enamelled wire and products for industrial and engineering applications.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-[#0b4515] to-[#2d5c1a]  p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="bg-white/10 p-4 rounded-xl w-fit mb-6 group-hover:bg-[#FF6B35] transition-all duration-300">
              <Shield className="w-8 h-8 text-white group-hover:text-white transition-all duration-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Safety & Innovation</h3>
            <p className="text-gray-300 leading-relaxed">
              Committed to safety, quality, reliability, and continuous innovation in electrical manufacturing.
            </p>
          </div>
        </div>

      </div>

      <div className="lg:pb-24 py-10">
        <div className="lg:flex items-center gap-16">
          <div className="lg:w-1/2 w-full">
            <div className="relative">
              <Image
                src={sqelectricalsImg3}
                alt="Team reviewing plans"
                width={600}
                height={400}
                className="rounded-2xl shadow-xl object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#FF6B35] p-6 rounded-2xl shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Factory className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-2xl">20+</p>
                    <p className="text-white/80 text-base">Acres Facility</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 w-full lg:px-0 px-4">
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
              <Award className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-base font-medium">Our Excellence</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Manufacturing Excellence at <span className="text-[#FF6B35]">NSEZ</span>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Located at the National Special Economic Zone (NSEZ), Mirsarai, Chattogram, SQ Electricals Ltd. operates a modern state-of-the-art industrial complex developed with advanced manufacturing technologies, engineering excellence, and integrated production capabilities.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              SQ Electricals Ltd. specializes in the manufacturing of a comprehensive range of electrical products including low, medium, and high-voltage power cables, submarine cables, transformers, smart meters, lighting products, switch sockets, circuit breakers, fans, bus-bar systems, and super enameled wires.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#FF6B35]" />
                <span className="text-gray-700">ISO Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#FF6B35]" />
                <span className="text-gray-700">State-of-the-art</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#FF6B35]" />
                <span className="text-gray-700">Global Standards</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#FF6B35]" />
                <span className="text-gray-700">Export Ready</span>
              </div>
            </div>
            <Link href={'/plants/sq-electricals-mirsarai'} className="group bg-btnPrimary inline-block cursor-pointer text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-orange-500/30 transition-all hover:scale-105 whitespace-nowrap">
                <h5 className='flex items-center gap-2'>
                  <span>Explore Manufacturing</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
                </h5>
              </Link>
          </div>
        </div>
      </div>

      <div className=" bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-0 py-6 md:pb-12 space-y-10 md:space-y-16">
       
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 text-blue-700 px-5 py-2 rounded-full text-base font-bold uppercase tracking-wider border border-blue-200/50">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Why SQ Electricals
                </span>
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Built Around <span className="text-orange-600">Customer Value</span></h3>
              <div className="space-y-3 mt-6">
                {whyItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-gray-100">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h4 className="font-semibold text-slate-800">{item.label}</h4>
                      <p className="text-base text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-700 px-5 py-2 rounded-full text-base font-bold uppercase tracking-wider border border-purple-200/50">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                  Business Model
                </span>
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Brand. Portfolio. <span className="text-orange-600">Reach. Manufacturing.</span></h3>
              <div className="space-y-3 mt-6">
                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-purple-50/50 to-pink-50/50 rounded-xl border border-purple-100/50">
                  <span className="text-3xl">🏷️</span>
                  <div>
                    <h4 className="font-semibold text-slate-800">Trusted Brand</h4>
                    <p className="text-base text-slate-600">The SQ name and our long-standing commitment to Safety & Quality.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50/50 to-cyan-50/50 rounded-xl border border-blue-100/50">
                  <span className="text-3xl">📋</span>
                  <div>
                    <h4 className="font-semibold text-slate-800">Complete Portfolio</h4>
                    <p className="text-base text-slate-600">Complementary products and solutions through one trusted organisation.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-orange-50/50 to-teal-50/50 rounded-xl border border-orange-100/50">
                  <span className="text-3xl">🌐</span>
                  <div>
                    <h4 className="font-semibold text-slate-800">Nationwide Reach</h4>
                    <p className="text-base text-slate-600">Extensive sales, dealer and distribution network across Bangladesh.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-amber-50/50 to-orange-50/50 rounded-xl border border-amber-100/50">
                  <span className="text-3xl">🏭</span>
                  <div>
                    <h4 className="font-semibold text-slate-800">Integrated Manufacturing</h4>
                    <p className="text-base text-slate-600">Strengthening quality control, innovation and cost competitiveness.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <section className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0">
              <img
                src={sqelectricalsImg.src}
                alt="Growth and innovation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1e3b17] via-[#1b3515] to-[#1a3314] opacity-70 "></div>
            </div>
            <div className="relative z-10 p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full text-base font-bold uppercase tracking-wider border border-white/10 text-white/80">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                  Growth Strategy
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Building Bangladesh's <span className="text-orange-500">Next Generation</span> Electrical Company
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
                {growthPriorities.map((item, idx) => {
                  const [title, desc] = item.split("—");
                  return (
                    <div
                      key={idx}
                      className="group bg-white/5 backdrop-blur-sm hover:bg-white/10 rounded-xl p-6 border border-white/10 transition-all hover:scale-[1.02]"
                    >
                      <div className="flex items-start gap-4">
                        <span className="bg-orange-500/20 text-orange-500 font-bold w-8 h-8 rounded-full flex items-center justify-center text-base shrink-0 border border-orange-500/30">
                          {idx + 1}
                        </span>
                        <div>
                          <h4 className="font-bold text-white">{title.trim()}</h4>
                          <p className="text-white/80 text-base mt-1">{desc?.trim()}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-50 via-teal-50 to-cyan-50 p-8 md:p-12 border border-orange-100/50">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-300/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-300/20 rounded-full blur-3xl"></div>
            <div className="relative max-w-4xl">
              <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm px-5 py-2 rounded-full text-base font-bold uppercase tracking-wider border border-orange-200/50 text-orange-700">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                Our Ambition
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-800 mt-4 leading-tight">
                Continuing to Build a <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-600 to-green-600">Trusted Bangladeshi Brand</span>
              </h2>
              <p className="text-slate-700 mt-4 text-lg leading-relaxed">
                Our ambition is to build upon the trust of the SQ brand and establish SQ Electricals as one of Bangladesh's leading
                integrated electrical businesses and, progressively, a competitive supplier to international markets.
              </p>
              <p className="text-slate-700 mt-3 text-lg leading-relaxed">
                As Bangladesh builds, industries expand, cities grow and electrical infrastructure becomes more sophisticated,
                customers increasingly need quality, reliability, competitive value and service from a trusted partner.
              </p>
              <div className="mt-8 bg-white/70 backdrop-blur-sm rounded-2xl px-8 py-6 border border-orange-200/50 inline-block shadow-lg">
                <p className="text-2xl font-bold text-slate-800">SQ Electricals intends to be that partner.</p>
                <div className="flex flex-wrap gap-6 mt-4 text-base font-semibold text-orange-700">
                  <span className="flex items-center gap-2">🏠 Powering homes.</span>
                  <span className="flex items-center gap-2">🏢 Powering businesses.</span>
                  <span className="flex items-center gap-2">🏭 Powering industries.</span>
                  <span className="flex items-center gap-2">🇧🇩 Powering Bangladesh.</span>
                </div>
              </div>
            </div>
          </section>
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 bg-btnPrimary rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-orange-500/20">
                  ⚙️
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Powered by World-Class Manufacturing</h3>
                  <p className="text-slate-600 mt-1 max-w-xl">
                    Behind SQ Electricals is an integrated manufacturing platform at the National Special Economic Zone, Mirsarai,
                    strengthening quality, supply reliability, innovation and competitiveness while supporting our future export ambitions.
                  </p>
                </div>
              </div>
              <Link href={'/plants/sq-electricals-mirsarai'} className="group bg-btnPrimary cursor-pointer text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-orange-500/30 transition-all hover:scale-105 flex items-center gap-2 whitespace-nowrap">
                <span>Explore Manufacturing</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
   </div>
  );
}
