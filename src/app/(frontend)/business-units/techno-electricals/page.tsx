"use client"
import { Button } from '@/components/ui/button';
import { 
  ChevronRight, 
  Phone, 
  Users, 
  Award,
  Zap,
  Factory,
  Globe,
  Shield,
  TrendingUp,
  Clock,
  CheckCircle,
  ArrowRight,
  Cpu,
  Gauge,
  BarChart3,
  Calendar,
  Link2,
  Network,
  Settings,
  Mail,
  MapPinned
} from 'lucide-react';
import Image from 'next/image';
import technoImg from '../../../../../public/assets/business-units/techno-electricals/P1.png'
import technoImg2 from '../../../../../public/assets/business-units/techno-electricals/P3.png'
import Link from 'next/link';

export default function Page() {
  const partners = [
    { name: "Wasion Group Limited", country: "China", logo: "🌐", description: "Smart Metering Solutions" },
    { name: "Schneider Electric (Australia) Pty Ltd.", country: "Australia", logo: "⚡", description: "Electrical Distribution" },
    { name: "Itron Inc.", country: "USA", logo: "📊", description: "Advanced Metering Tech" },
    { name: "Universal Trading & Engineering Corporation (UTECO)", country: "USA", logo: "🏗️", description: "Engineering Solutions" },
    { name: "South Carolina Pole and Piling", country: "USA", logo: "🏭", description: "Infrastructure Products" },
    { name: "Marmon Utility LLC", country: "USA", logo: "⚙️", description: "Utility Solutions" },
    { name: "Transformadores e Servicos de Energia das Americas (Toshiba)", country: "Brazil", logo: "🔋", description: "Transformer Technology" },
    { name: "LS Vina Cable & System", country: "Vietnam", logo: "🔌", description: "Cable Systems" },
    { name: "Middle South Meter Co., Ltd.", country: "Global", logo: "📟", description: "Metering Equipment" },
    { name: "ENTEC Electric & Electronic Co., Ltd.", country: "Korea", logo: "💡", description: "Electronic Solutions" }
  ];

  return (
    <div className="">
     <div className="mx-3 sm:mx-4 md:mx-6 mt-30 sm:mt-4 md:mt-5 mb-10 sm:mb-16 md:mb-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
  <div className="flex flex-col lg:flex-row">

    <div className="lg:w-1/2">
      <Image
        src={technoImg}
        alt="Techno Electricals"
        width={1200}
        height={800}
        priority
        className="w-full h-[300px] lg:h-[600px] object-cover"
      />
    </div>

    <div className="flex items-center lg:w-1/2 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] p-6 sm:p-8 md:p-10 lg:p-12">
      <div className="max-w-xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 bg-[#FF6B35]/20 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6">
          <Calendar className="w-4 h-4 text-[#FF6B35]" />
          <span className="text-[#FF6B35] text-sm font-medium">
            Established 1997
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
          Techno Electricals Ltd.
        </h1>

        <p className="text-[#FF6B35] text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
          Power Sector Solution Provider
        </p>

        <p className="text-gray-300 mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
          Techno Electricals Ltd. is one of Bangladesh's most experienced and
          respected power sector solution providers, specializing in electrical
          utility products, power distribution systems, metering technologies,
          and international sourcing solutions.
        </p>

        <div className="flex flex-wrap gap-3 sm:gap-4 items-center">
          <Button className="bg-[#FF6B35] hover:bg-[#e55a2a] text-white px-6 sm:px-8 py-4 sm:py-6 rounded-full">
            Explore Techno
            <ArrowRight className="ml-2 w-4 h-4 rotate-90" />
          </Button>

          <Link href={'/contact'}
            className="bg-green-800 border-white/20 text-white hover:bg-green-900 px-16 py-3  rounded-full items-center "
          >
            Contact
          </Link>
        </div>
      </div>
    </div>

  </div>
</div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="py-10 sm:py-12 md:py-16">
          <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12 lg:gap-16">
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4">
                <Award className="w-3 h-3 sm:w-4 sm:h-4 text-[#FF6B35]" />
                <span className="text-[#FF6B35] text-xs sm:text-sm font-medium">25+ Years Excellence</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                Engineering Excellence Since <span className="text-[#FF6B35]">1997</span>
              </h2>
              <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">
                Techno Electricals Ltd. is one of Bangladesh's most experienced and respected power sector solution providers, specializing in electrical utility products, power distribution systems, metering technologies, and international sourcing solutions.
              </p>
              <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">
                Established in 1997, the company initially commenced operations as an indenting and engineering solutions provider representing globally renowned manufacturers and technology partners for Bangladesh's power sector.
              </p>
              <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
                Over the years, Techno Electricals has successfully executed numerous large-scale supply contracts and infrastructure projects for major power utilities and government organizations across the country.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF6B35] flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base">ISO Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF6B35] flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base">25+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF6B35] flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base">Global Partnerships</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF6B35] flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base">Millions of Meters</span>
                </div>
              </div>
              <Button className="bg-[#FF6B35] hover:bg-[#e55a2a] text-white px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base rounded-full w-full sm:w-auto">
                Our Journey
                <ArrowRight className="ml-2 w-3 h-3 sm:w-4 sm:h-4" />
              </Button>
            </div>
            <div className="w-full lg:w-1/2 mt-6 lg:mt-0">
              <div className="relative">
                <Image
                  src={technoImg2}
                  alt="Electrical Engineering"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-xl object-cover w-full h-auto"
                />
                <div className="absolute -bottom-4 sm:-bottom-6 right-2 sm:right-4 bg-[#FF6B35] p-4 sm:p-6 rounded-2xl shadow-2xl">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="bg-white/20 p-2 sm:p-3 rounded-full">
                      <Users className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-xl sm:text-2xl">1000+</p>
                      <p className="text-white/80 text-xs sm:text-sm">Projects Completed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="py-10 sm:py-12 md:py-16 border-t border-gray-100">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4">
              <Cpu className="w-3 h-3 sm:w-4 sm:h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-xs sm:text-sm font-medium">Core Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Power Sector Expertise</h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-4xl mx-auto px-4">
              The company has developed extensive expertise in supplying advanced electrical equipment and solutions for power generation, transmission, distribution, automation, and utility modernization projects. 
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-gradient-to-br from-[#0B2545] to-[#1a3a5c] p-6 sm:p-8 rounded-2xl text-center group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-[#FF6B35]/20 p-3 sm:p-4 rounded-full w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 flex items-center justify-center group-hover:bg-[#FF6B35] transition-all duration-300">
                <Zap className="w-8 h-8 sm:w-10 sm:h-10 text-[#FF6B35] group-hover:text-white transition-all duration-300" />
              </div>
              <h3 className="text-white font-semibold text-base sm:text-lg mb-1 sm:mb-2">Power Distribution</h3>
              <p className="text-gray-400 text-xs sm:text-sm">Advanced distribution systems</p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border-2 border-gray-100 text-center group hover:border-[#FF6B35] transition-all duration-300 hover:-translate-y-2">
              <div className="bg-[#FF6B35]/10 p-3 sm:p-4 rounded-full w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 flex items-center justify-center group-hover:bg-[#FF6B35] transition-all duration-300">
                <Gauge className="w-8 h-8 sm:w-10 sm:h-10 text-[#FF6B35] group-hover:text-white transition-all duration-300" />
              </div>
              <h3 className="text-gray-900 font-semibold text-base sm:text-lg mb-1 sm:mb-2">Metering Technologies</h3>
              <p className="text-gray-500 text-xs sm:text-sm">Smart & prepayment solutions</p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border-2 border-gray-100 text-center group hover:border-[#FF6B35] transition-all duration-300 hover:-translate-y-2">
              <div className="bg-[#FF6B35]/10 p-3 sm:p-4 rounded-full w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 flex items-center justify-center group-hover:bg-[#FF6B35] transition-all duration-300">
                <Globe className="w-8 h-8 sm:w-10 sm:h-10 text-[#FF6B35] group-hover:text-white transition-all duration-300" />
              </div>
              <h3 className="text-gray-900 font-semibold text-base sm:text-lg mb-1 sm:mb-2">Global Sourcing</h3>
              <p className="text-gray-500 text-xs sm:text-sm">International partnerships</p>
            </div>

            <div className="bg-gradient-to-br from-[#0B2545] to-[#1a3a5c] p-6 sm:p-8 rounded-2xl text-center group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-[#FF6B35]/20 p-3 sm:p-4 rounded-full w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 flex items-center justify-center group-hover:bg-[#FF6B35] transition-all duration-300">
                <Settings className="w-8 h-8 sm:w-10 sm:h-10 text-[#FF6B35] group-hover:text-white transition-all duration-300" />
              </div>
              <h3 className="text-white font-semibold text-base sm:text-lg mb-1 sm:mb-2">Automation</h3>
              <p className="text-gray-400 text-xs sm:text-sm">Utility modernization</p>
            </div>
          </div>
        </div>

        <div className="py-10 sm:py-12 md:py-16 border-t border-gray-100">
          <div className="bg-gradient-to-br from-[#0f3460] via-[#16213e] to-[#1a1a2e] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-[#FF6B35]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-[#FF6B35]/5 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12 lg:gap-16">
                <div className="w-full lg:w-1/2">
                  <div className="inline-flex items-center gap-2 bg-[#FF6B35]/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4">
                    <Factory className="w-3 h-3 sm:w-4 sm:h-4 text-[#FF6B35]" />
                    <span className="text-[#FF6B35] text-xs sm:text-sm font-medium">Manufacturing Excellence</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
                    Leading Meter Manufacturer in Bangladesh
                  </h2>
                  <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">
                    In addition to engineering and supply operations, Techno Electricals has established itself as a major manufacturer of electricity meters in Bangladesh.
                  </p>
                  <p className="text-gray-300 mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
                    Through advanced manufacturing systems and international technology collaboration, the company has produced and supplied millions of high-quality electromechanical, electronic, and smart prepayment meters for nationwide electrification programs.
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-white/5 backdrop-blur-sm p-3 sm:p-4 rounded-xl border border-white/10">
                      <p className="text-xl sm:text-2xl font-bold text-[#FF6B35]">Millions+</p>
                      <p className="text-gray-400 text-xs sm:text-sm">Meters Produced</p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm p-3 sm:p-4 rounded-xl border border-white/10">
                      <p className="text-xl sm:text-2xl font-bold text-[#FF6B35]">Nationwide</p>
                      <p className="text-gray-400 text-xs sm:text-sm">Electrification Programs</p>
                    </div>
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/10">
                      <div className="bg-[#FF6B35]/20 p-2 sm:p-3 rounded-full w-fit mb-2 sm:mb-3">
                        <Gauge className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF6B35]" />
                      </div>
                      <h4 className="text-white font-semibold text-sm sm:text-base mb-1">Electromechanical Meters</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Traditional metering</p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/10">
                      <div className="bg-[#FF6B35]/20 p-2 sm:p-3 rounded-full w-fit mb-2 sm:mb-3">
                        <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF6B35]" />
                      </div>
                      <h4 className="text-white font-semibold text-sm sm:text-base mb-1">Electronic Meters</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Digital technology</p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/10">
                      <div className="bg-[#FF6B35]/20 p-2 sm:p-3 rounded-full w-fit mb-2 sm:mb-3">
                        <Network className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF6B35]" />
                      </div>
                      <h4 className="text-white font-semibold text-sm sm:text-base mb-1">Smart Prepayment</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Payment solutions</p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/10">
                      <div className="bg-[#FF6B35]/20 p-2 sm:p-3 rounded-full w-fit mb-2 sm:mb-3">
                        <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF6B35]" />
                      </div>
                      <h4 className="text-white font-semibold text-sm sm:text-base mb-1">Tech Collaboration</h4>
                      <p className="text-gray-400 text-xs sm:text-sm">Global partnerships</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="py-10 sm:py-12 md:py-16 border-t border-gray-100">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4">
              <Link2 className="w-3 h-3 sm:w-4 sm:h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-xs sm:text-sm font-medium">Global Partnerships</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Strategic Partners Worldwide</h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-4">
              Strategic partnerships with internationally recognized manufacturers from the United States, Europe, Australia, China, Korea, and other global markets.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="bg-white p-4 sm:p-6 rounded-2xl border-2 border-gray-100 text-center group hover:border-[#FF6B35] transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300">
                  {partner.logo}
                </div>
                <h4 className="text-gray-900 font-semibold text-xs sm:text-sm mb-1 line-clamp-2">
                  {partner.name}
                </h4>
                <p className="text-[#FF6B35] text-[10px] sm:text-xs font-medium">{partner.country}</p>
                <p className="text-gray-400 text-[10px] sm:text-xs mt-1">{partner.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 bg-gradient-to-r from-[#FF6B35]/10 to-[#FF6B35]/5 p-4 sm:p-6 rounded-2xl border border-[#FF6B35]/20">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-[#FF6B35] flex-shrink-0" />
                <div>
                  <p className="text-gray-900 font-semibold text-sm sm:text-base">
                    Trusted by Global Industry Leaders
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm hidden sm:block">
                    Strategic partnerships with world-class manufacturers from USA, Europe, Australia, China, Korea & more
                  </p>
                </div>
              </div>
              <Button variant="outline" className="border-[#FF6B35] hover:bg-[#FF6B35] text-white text-sm sm:text-base w-full sm:w-auto">
                View All Partners
                <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        <div className="py-10 sm:py-12 md:py-16 border-t border-gray-100">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4">
              <Award className="w-3 h-3 sm:w-4 sm:h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-xs sm:text-sm font-medium">Our Impact</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Driving Bangladesh's Power Sector</h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-4">
              Driven by engineering excellence, innovation, and quality assurance, Techno Electricals continues to support the modernization of Bangladesh's power sector.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="text-center p-4 sm:p-6 bg-gradient-to-br from-[#0B2545] to-[#1a3a5c] rounded-2xl">
              <div className="bg-[#FF6B35]/20 p-3 sm:p-4 rounded-full w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-[#FF6B35]" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white">500+</p>
              <p className="text-gray-400 text-xs sm:text-sm">Large-Scale Projects</p>
            </div>

            <div className="text-center p-4 sm:p-6 bg-white rounded-2xl border-2 border-gray-100">
              <div className="bg-[#FF6B35]/10 p-3 sm:p-4 rounded-full w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 flex items-center justify-center">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-[#FF6B35]" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">50+</p>
              <p className="text-gray-600 text-xs sm:text-sm">Government Organizations</p>
            </div>

            <div className="text-center p-4 sm:p-6 bg-white rounded-2xl border-2 border-gray-100">
              <div className="bg-[#FF6B35]/10 p-3 sm:p-4 rounded-full w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 flex items-center justify-center">
                <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-[#FF6B35]" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">10+</p>
              <p className="text-gray-600 text-xs sm:text-sm">Global Partners</p>
            </div>

            <div className="text-center p-4 sm:p-6 bg-gradient-to-br from-[#0B2545] to-[#1a3a5c] rounded-2xl">
              <div className="bg-[#FF6B35]/20 p-3 sm:p-4 rounded-full w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 flex items-center justify-center">
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-[#FF6B35]" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white">ISO</p>
              <p className="text-gray-400 text-xs sm:text-sm">Quality Certified</p>
            </div>
          </div>
        </div>

        <div className="py-10 sm:py-12 md:py-16">
          <div className="bg-gradient-to-r from-[#FF6B35] to-[#e55a2a] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
                Powering Bangladesh's Future
              </h2>
              <p className="text-white/90 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
                Connect with Techno Electricals Ltd. to explore how our power sector solutions can support your electrification and infrastructure development needs.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 flex-wrap">
                <Link href={'/contact'} className="flex items-center bg-white text-[#FF6B35] hover:bg-gray-100 py-3 px-10 text-sm sm:text-base rounded-full w-full sm:w-auto">
                  Contact Us
                  <Phone className="ml-2 w-3 h-3 sm:w-4 sm:h-4" />
                </Link>
                <Button className="bg-white/20 border-white text-white hover:bg-white/30 px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base rounded-full w-full sm:w-auto">
                  Request a Quote
                </Button>
                <Button className="bg-white/20 border-white text-white hover:bg-white/30 px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base rounded-full w-full sm:w-auto">
                  <Mail className="mr-2 w-3 h-3 sm:w-4 sm:h-4" />
                  Email Us
                </Button>
              </div>
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-8 text-white/80 text-sm sm:text-base">
                <div className="flex items-center gap-2">
                  <MapPinned className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>Dhaka, Bangladesh</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>9:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}