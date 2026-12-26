"use client"
import { Button } from '@/components/ui/button';
import {
  Phone,
  Award,
  Factory,
  Globe,
  Shield,
  CheckCircle,
  ArrowRight,
  Package,
  Truck,
  Sparkles,
  ArrowDown,
  Users
} from 'lucide-react';
import Image from 'next/image';
import sqelectricalsImg1 from '../../../../../public/assets/plants/sq-electricals-mirsarai/hero1.png'
import sqelectricalsImg2 from '../../../../../public/assets/plants/sq-electricals-mirsarai/hero2.png'
import sqelectricalsImg4 from '../../../../../public/assets/plants/sq-electricals-mirsarai/hero4.png'
import sqelectricalsImg7 from '../../../../../public/assets/plants/sq-electricals-mirsarai/meter.jpg'
import sqelectricalsImg14 from '../../../../../public/assets/plants/sq-electricals-mirsarai/manufacture2.png'
import sqelectricalsImg17 from '../../../../../public/assets/plants/sq-electricals-mirsarai/switch-scockets.png'
import sqelectricalsImg19 from '../../../../../public/assets/plants/sq-electricals-mirsarai/copper1.png'
import sqelectricalsImg20 from '../../../../../public/assets/plants/sq-electricals-mirsarai/15.png'
import sqelectricalsImg21 from '../../../../../public/assets/plants/sq-electricals-mirsarai/05.png'
import sqelectricalsImg23 from '../../../../../public/assets/plants/sq-electricals-mirsarai/cathod1.jpeg'
import sqelectricalsImg24 from '../../../../../public/assets/plants/sq-electricals-mirsarai/copperRod3.jpg'
import sqelectricalsImg25 from '../../../../../public/assets/plants/sq-electricals-mirsarai/superenamel.png'
import sqelectricalsImg26 from '../../../../../public/assets/plants/sq-electricals-mirsarai/lead-extruder.jpeg'
import sqelectricalsImg27 from '../../../../../public/assets/plants/sq-electricals-mirsarai/lights.png'
import sqelectricalsImg28 from '../../../../../public/assets/plants/sq-electricals-mirsarai/switch-socket (2).png'
import Link from 'next/link';

export default function Page() {
  return (
    <div className="">
      <div className="lg:pt-15 pt-30 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 bg-gradient-to-br from-[#0B2545] via-[#1a3a5c] to-[#0B2545] p-8 lg:p-16">
       
        <div className="flex items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-5 py-2.5 rounded-full lg:mb-8 mb-3 w-fit border border-white/10">
              <Sparkles className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-white text-sm font-medium tracking-wide">Industry Leader Since 1985</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              SQ Electricals
              <span className="text-[#FF6B35]"> Ltd.</span>
            </h1>
            <p className="text-xl font-semibold text-[#FF6B35] mb-6">
              Powering Progress Through Integrated Electrical Manufacturing Excellence
            </p>
            <p className="text-gray-300 text-base leading-relaxed mb-8 max-w-xl">
              The home of the renowned "SQ" brand, SQ Electricals Ltd. is the flagship manufacturing company 
              of SQ Group and a key pillar of its vision to become a comprehensive "Total Power Solution" 
              provider in Bangladesh and beyond.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-[#FF6B35] text-black px-8 py-6 text-base rounded-full">
                <span className="text-white">Scroll Bottom </span>
                <ArrowDown className="ml-2 w-4 h-4 text-white" />
              </Button>
              <Link href="/contact">
                <Button variant="outline" className="border-white/20 hover:bg-green-900 hover:text-white cursor-pointer text-white px-8 py-6 text-base rounded-full backdrop-blur-sm">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center">
          <div className="grid grid-cols-2 grid-rows-2 gap-2 w-full aspect-square max-h-[600px]">
            <div className="relative rounded-xl overflow-hidden bg-[#1a3a5c]">
              <Image
                src={sqelectricalsImg1}
                alt="Manufacturing facility"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden bg-[#1a3a5c]">
              <Image
                src={sqelectricalsImg2}
                alt="Electrical equipment"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden bg-[#0B2545]">
              <Image
                src={sqelectricalsImg7}
                alt="Team working"
                fill
                className="object-fill hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden bg-[#1a3a5c]">
              <Image
                src={sqelectricalsImg4}
                alt="Manufacturing facility"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:pb-24 pb-10 pt-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#FF6B35]/10 rounded-full blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-[#0B2545] to-[#1a3a5c] p-6 rounded-2xl shadow-xl">
                  <div className="bg-[#FF6B35]/20 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                    <Factory className="w-6 h-6 text-[#FF6B35]" />
                  </div>
                  <h4 className="text-white font-bold text-lg">Modern Facility</h4>
                  <p className="text-gray-400 text-sm">NSEZ, Mirsarai</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                  <div className="bg-[#FF6B35]/10 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                    <Award className="w-6 h-6 text-[#FF6B35]" />
                  </div>
                  <h4 className="text-gray-900 font-bold text-lg">ISO Certified</h4>
                  <p className="text-gray-500 text-sm">Global Standards</p>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                  <div className="bg-[#FF6B35]/10 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                    <Globe className="w-6 h-6 text-[#FF6B35]" />
                  </div>
                  <h4 className="text-gray-900 font-bold text-lg">Export Ready</h4>
                  <p className="text-gray-500 text-sm">Global Reach</p>
                </div>
                <div className="bg-gradient-to-br from-[#0B2545] to-[#1a3a5c] p-6 rounded-2xl shadow-xl">
                  <div className="bg-[#FF6B35]/20 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                    <Shield className="w-6 h-6 text-[#FF6B35]" />
                  </div>
                  <h4 className="text-white font-bold text-lg">Quality Assured</h4>
                  <p className="text-gray-400 text-sm">Advanced Systems</p>
                </div>
              </div>
            </div>
          </div>
    
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
              <Award className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-sm font-medium">Our Excellence</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Powering Bangladesh. <span className="text-[#FF6B35]">Connecting the Future.</span>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Located within the <span className="font-bold text-orange-500">National Special Economic Zone (NSEZ), Mirsarai, Chattogram</span>, SQ Electricals Ltd is one of Bangladesh's most ambitious and technologically advanced electrical manufacturing facilities. Developed on a 20-acre industrial campus, the company has been established to support the nation's growing demand for reliable electrical infrastructure while strengthening Bangladesh's position as a competitive manufacturing and export destination.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Since commencing commercial operations, SQ Electricals Ltd has rapidly emerged as a strategic manufacturing hub dedicated to producing world-class electrical products that meet both local and international standards.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {['ISO Certified', 'State-of-the-art', 'Global Standards', 'Export Ready'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FF6B35]" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

  
      <div className="container mx-auto px-4 lg:pb-24 pb-10">
        <div className="lg:grid lg:grid-cols-7 gap-6 bg-gradient-to-br from-[#0B2545] to-[#1a3a5c] rounded-3xl lg:px-8 lg:py-12 p-5">
          <div className='col-span-2 lg:mb-0 mb-3'>
            <img className="rounded-2xl h-full object-cover" src={sqelectricalsImg17.src} alt="" />
            <h5 className='text-gray-300 text-center mt-2 font-bold'>Smart switch Production Line</h5>
          </div>
          <div className="col-span-3 mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10">
              <Factory className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-white text-sm font-medium">Manufacturing Excellence</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              A Modern Industrial <span className="text-[#FF6B35]">Manufacturing Hub</span>
            </h2>
            <p className="text-gray-300 text-base leading-relaxed mb-4">
              SQ Electricals Ltd has been designed as a fully integrated manufacturing ecosystem where advanced technology, engineering expertise, quality assurance, and operational excellence work together to deliver superior products to customers across multiple industries.
            </p>
            <p className="text-gray-300 text-base leading-relaxed">
              The facility incorporates modern production lines, sophisticated testing laboratories, automated manufacturing processes, warehousing infrastructure, and quality control systems to ensure consistent performance, reliability, and safety across every product manufactured. Driven by a commitment to innovation and continuous improvement, the plant represents a significant investment in Bangladesh's industrial future and manufacturing capabilities.
            </p>
          </div>
          <div className='col-span-2'>
            <img className="rounded-2xl h-full object-cover " src={sqelectricalsImg14.src} alt="" />
            <h5 className='text-gray-300 text-center mt-2 font-bold'>CCV Extrusion Line</h5>
          </div>
        </div>
      </div>

    
        <div className="container mx-auto px-4 lg:pb-24 pb-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
              <Users className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-sm font-medium">Employment & Impact</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Creating Employment and <span className="text-[#FF6B35]">Empowering Communities</span>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Beyond manufacturing excellence, SQ Electricals Ltd is making a meaningful contribution to national economic development through large-scale employment generation and skills development.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              The facility currently provides direct employment to approximately <span className='font-bold text-orange-500'>600 professionals, engineers,</span> technicians, operators, and support personnel. As production capacity expands and new manufacturing lines become fully operational, the workforce is projected to grow to approximately 2,000 employees by June 2027, making SQ Electricals Ltd one of the largest industrial employers within the region.
            </p>
            <p className="text-gray-600 leading-relaxed">
              This growth reflects the company's long-term commitment to developing local talent, creating sustainable career opportunities, and contributing to the socio-economic development of surrounding communities.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-[#0B2545] to-[#1a3a5c] p-6 rounded-2xl text-center">
              <div className="text-4xl font-bold text-[#FF6B35] mb-2">600+</div>
              <p className="text-gray-300 text-sm">Current Employees</p>
            </div>
            <div className="bg-gradient-to-br from-[#FF6B35] to-[#e55a2a] p-6 rounded-2xl text-center">
              <div className="text-4xl font-bold text-white mb-2">2,000</div>
              <p className="text-white/80 text-sm">Projected by 2027</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center col-span-2">
              <div className="text-4xl font-bold text-[#0B2545] mb-2">20+</div>
              <p className="text-gray-600 text-sm">Acre Industrial Campus</p>
            </div>
          </div>
        </div>
      </div>
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
            <Package className="w-4 h-4 text-[#FF6B35]" />
            <span className="text-[#FF6B35] text-sm font-medium">Our Products</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Comprehensive Product Portfolio
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            SQ Electricals Ltd manufactures a diverse range of electrical and power products designed to support residential, commercial, industrial, utility, infrastructure, and export markets.
          </p>
        </div>

      <div>
         <div className="container mx-auto px-4 lg:pb-24 pb-10 ">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="">
              <img className='w-full h-[500px] rounded-2xl object-cover' src={sqelectricalsImg23.src} alt="" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
                <Globe className="w-4 h-4 text-[#FF6B35]" />
                <span className="text-[#FF6B35] text-sm font-medium">SQ Cables</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Purity Begins with Molten  <span className="text-[#FF6B35]">Extrusion & Manufacturing Unit</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                The journey of premium copper products begins with the melting and refining process. SQ Electricals Ltd carefully processes high-purity molten copper under controlled temperatures to ensure exceptional material quality and performance.

              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
               This critical stage removes impurities and prepares the copper for casting into high-grade copper rods used in power transmission, electrical wiring, and industrial manufacturing.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our refining process ensures:
                High copper purity levels
                Enhanced electrical efficiency
                Improved product reliability
                Reduced impurities and defects
                International quality compliance

                Through precision engineering and advanced metallurgical practices, SQ Electricals Ltd transforms molten copper into the foundation of reliable electrical infrastructure.
              </p>
             
            </div>
            
          </div>
        </div>
        <div className="container mx-auto px-4 lg:pb-24 pb-10 ">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="lg:order-1 order-2">
              <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
                <Globe className="w-4 h-4 text-[#FF6B35]" />
                <span className="text-[#FF6B35] text-sm font-medium">SQ Cables</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Precision <span className="text-[#FF6B35]">Copper Rod</span> Manufacturing
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                SQ Electricals Ltd utilizes advanced Upcast Copper Rod Technology to produce high-quality copper rods with exceptional conductivity and consistency. Our automated production line ensures precise control throughout the manufacturing process, delivering premium copper products for electrical cables, conductors, and industrial applications.

              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
               With modern equipment and rigorous quality standards, we manufacture copper rods that offer:
                Excellent electrical conductivity
                Uniform surface quality
                Superior mechanical strength
                High reliability and durability
                Consistent production standards
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our commitment to advanced manufacturing technology enables us to provide dependable copper solutions for the growing electrical and industrial sectors.
              </p>
            </div>
            <div className="lg:order-2 order-1">
              <img className='w-full h-[500px] rounded-2xl object-cover' src={sqelectricalsImg24.src} alt="" />
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 lg:pb-24 pb-10 ">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="lg:order-1 order-2">
             <img className='w-full h-[500px] rounded-2xl object-cover' src={sqelectricalsImg20.src} alt="" />
          </div>
          <div className='lg:order-2 order-1'>
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
              <Globe className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-sm font-medium">Copper</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Copper Busbar <span className='text-orange-500'>Manufacturing</span>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              SQ Electricals manufactures high-conductivity copper busbars using advanced continuous extrusion technology, transforming premium-grade copper into precision-engineered busbars with exceptional electrical conductivity, mechanical strength, and dimensional accuracy.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              By controlling the entire manufacturing process in-house, the company ensures superior metal purity, uniform grain structure, and consistent product quality, minimizing power losses and enhancing long-term reliability. 
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Designed to meet international standards, SQ copper busbars are widely used in substations, switchgear, transformers, panel boards, industrial facilities, commercial buildings, and critical power distribution infrastructure.
            </p>

          </div>
          
        </div>
      </div>
        
        <div className="container mx-auto px-4 lg:pb-24 pb-10 ">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
                <Globe className="w-4 h-4 text-[#FF6B35]" />
                <span className="text-[#FF6B35] text-sm font-medium">SQ Cables</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Precision Cable <span className="text-[#FF6B35]">Extrusion & Manufacturing Unit</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                SQ Electricals utilizes advanced multi-layer co-extrusion technology to manufacture high-performance power cables with <span className='text-orange-500 font-semibold '>XLPE and PVC insulation and sheathing.</span> Precision multi-angle extruders ensure uniform material flow and consistent insulation around copper and aluminum conductors, delivering superior electrical performance and long-term reliability.

              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                The entire extrusion process is continuously monitored by advanced <span className='text-orange-500 font-semibold'>SIKORA X-ray measurement and control systems</span>, which provide real-time, non-contact measurement of insulation eccentricity, wall thickness, concentricity, and diameter. Integrated with automated PLC controls, the system instantly adjusts extrusion parameters to maintain precise dimensional accuracy, minimize material consumption, and eliminate production variations.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
               This state-of-the-art manufacturing technology enables SQ Electricals to produce low, medium, and high-voltage power cables that consistently comply with international standards including IEC, BS, VDE, and BDS, supporting critical power transmission, distribution, industrial infrastructure, and national electrification projects.
              </p>
              
            </div>
            <div className="">
              <img className='w-full h-[500px] rounded-2xl object-cover' src={sqelectricalsImg19.src} alt="" />
            </div>
          </div>
        </div>

         <div className="container mx-auto px-4 lg:pb-24 pb-10 ">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="">
             <img className='w-full h-[500px] rounded-2xl object-cover' src={sqelectricalsImg26.src} alt="" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
              <Globe className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-sm font-medium">Lead Extrusion</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Lead Extrusion Line to <span className="text-[#FF6B35]">Produce Submarine Cable</span>
            </h2>
            <p className="text-gray-600 mb-2 leading-relaxed">
             <span className='text-orange-500 font-semibold'>The Lead Extruder manufactured by HFSAB (H. Folke Sandelin AB), Sweden</span> is a critical component of the submarine cable manufacturing process, designed to apply a seamless lead sheath around the insulated cable core.
            </p>
            <p className="text-gray-600 mb-2 leading-relaxed">
             This lead sheath acts as an impermeable barrier against moisture, seawater, gases, and corrosive substances, ensuring long-term reliability in harsh underwater environments. By providing exceptional mechanical protection and preventing water ingress, the lead sheath significantly enhances the durability and operational life of submarine power cables.
            </p>
            <p className='text-gray-600 mb-2 leading-relaxed'>
               Combined with advanced extrusion technology and precise process control, the lead extrusion system enables the production of high-performance submarine cables that comply with stringent international quality and safety standards for offshore power transmission and interconnection projects.
            </p>
            
          </div>
           
        </div>
      </div>

      <div className="container mx-auto px-4 lg:pb-24 pb-10 ">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
              <Globe className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-sm font-medium">Super Enamel</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Driving Excellence in <span className="text-[#FF6B35]">Super Enamel Wire Manufacturing</span>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
             At SQ Electricals Ltd, we are committed to manufacturing premium-quality Super Enamel Copper Wires through advanced production technology, precision engineering, and rigorous quality control processes. Our modern manufacturing facility ensures uniform insulation coating, excellent conductivity, and superior thermal resistance to meet the evolving demands of the electrical industry
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Designed for reliability and long-lasting performance, our Super Enamel wires are widely used in transformers, motors, generators, fans, pumps, stabilizers, and various industrial electrical applications. By combining innovation with strict quality standards, SQ Electricals Ltd delivers products that customers can trust for efficiency, safety, and durability.
            </p>
           
          </div>
          <div className="">
             <img className='w-full h-[500px] rounded-2xl object-cover' src={sqelectricalsImg25.src} alt="" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:pb-24 pb-10 ">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
           <div className="">
             <img className='w-full h-[500px] rounded-2xl object-cover' src={sqelectricalsImg21.src} alt="" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
              <Globe className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-sm font-medium">Motor Winding</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Fully Automated <span className="text-[#FF6B35]">Fan Motor Winding Unit</span>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
             At the heart of every SQ Fan lies a precision-engineered motor manufactured using fully automated CNC coil winding technology. Advanced multi-spindle winding systems accurately wind high-grade copper conductors onto motor stators, ensuring exceptional winding consistency, optimal magnetic performance, and superior manufacturing precision.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              This intelligent manufacturing process enhances motor efficiency, reduces energy consumption, minimizes heat generation, and ensures quiet, reliable operation throughout the product's lifetime. 
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
            Supported by rigorous in-house quality control and comprehensive performance testing, every SQ Fan motor is engineered to deliver dependable performance, long service life, and energy-efficient comfort. With high-speed automated production capabilities, SQ Electricals consistently meets growing market demand while maintaining the superior quality and reliability that define the trusted SQ Fan brand.
            </p>
          </div>
          
        </div>
      </div>
    
    </div>

     
      <div className="container mx-auto px-4 lg:pb-24 pb-10">
        <div className="lg:grid lg:grid-cols-5 gap-6 bg-gradient-to-br from-[#0B2545] to-[#1a3a5c] rounded-3xl lg:px-8 lg:py-12 p-5">
          <div className='col-span-2 lg:mb-0 mb-3'>
            <img className="rounded-2xl h-full object-cover" src={sqelectricalsImg27.src} alt="" />
            <h5 className='text-gray-300 text-center mt-2 font-bold'>Light Production Line</h5>
          </div>
          <div className="col-span-3 mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10">
              <Factory className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-white text-sm font-medium">Manufacturing Lights</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Advanced Lighting  <span className="text-[#FF6B35]">Manufacturing Line</span>
            </h2>
            <p className="text-gray-300 text-base leading-relaxed mb-4">
              SQ Electricals operates a state-of-the-art lighting manufacturing facility equipped with fully automated production and testing systems to produce high-quality, energy-efficient LED lighting solutions. The integrated production line encompasses Surface Mount Technology (SMT), automated LED driver assembly, precision PCB manufacturing, luminaire assembly, aging, photometric testing, and comprehensive quality inspection, ensuring consistent product performance and reliability.
            </p>
            <p className="text-gray-300 text-base leading-relaxed mb-4">
              Every lighting product undergoes rigorous electrical, thermal, and performance testing to verify luminous efficacy, power efficiency, colour consistency, safety, and long-term durability. Advanced automation and intelligent process controls ensure high manufacturing precision while maintaining strict quality standards throughout production.
            </p>
            <p className="text-gray-300 text-base leading-relaxed">
              Designed in accordance with internationally recognized standards, SQ Electricals' lighting solutions provide superior energy efficiency, extended service life, and dependable performance for residential, commercial, industrial, and public infrastructure applications. Through continuous investment in modern manufacturing technologies, research, and product innovation, SQ Electricals is committed to delivering sustainable lighting solutions that reduce energy consumption while enhancing safety, comfort, and environmental responsibility.
            </p>
          </div>
        </div>
      </div>


        <div className="container mx-auto px-4 lg:pb-24 pb-10 ">
         <div className="grid lg:grid-cols-2 gap-12 items-center">
           <div className="">
             <img className='w-full h-[500px] rounded-2xl object-cover' src={sqelectricalsImg28.src} alt="" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-4 py-2 rounded-full mb-4">
              <Globe className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-[#FF6B35] text-sm font-medium">Motor Winding</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Advanced Switch Socket &  <span className="text-[#FF6B35]">Accessories Manufacturing Line</span>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
             SQ Electricals operates a state-of-the-art manufacturing facility dedicated to producing premium-quality switches, sockets, and electrical accessories that combine safety, reliability, and contemporary design. Equipped with advanced injection molding, precision metal stamping, automated assembly, and intelligent quality inspection systems, the production line ensures exceptional dimensional accuracy, consistent product quality, and high manufacturing efficiency.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Every product undergoes comprehensive electrical, mechanical, thermal, and endurance testing to verify long-term performance and compliance with internationally recognized safety and quality standards.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
            Designed for residential, commercial, and industrial applications, SQ Electricals' switch sockets and accessories deliver superior durability, elegant aesthetics, and dependable performance, providing safe and reliable electrical connectivity for modern living and infrastructure.
            </p>
          </div>
          
        </div>
       </div>

     

      <div className="container mx-auto px-4 lg:pb-24 pb-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2545] via-[#1a3a5c] to-[#0B2545] p-12 lg:p-16">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6B35] rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF6B35] rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10">
              <Phone className="w-4 h-4 text-[#FF6B35]" />
              <span className="text-white text-sm font-medium">Get in Touch</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Power Your <span className="text-[#FF6B35]">Future?</span>
            </h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Contact us today to learn more about our comprehensive electrical solutions and how we can 
              help power your next project with quality and reliability.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="/contact">
                <Button className="bg-[#FF6B35] hover:bg-[#e55a2a] text-white px-8 py-6 text-base rounded-full shadow-lg shadow-[#FF6B35]/25 cursor-pointer">
                  Contact Us Now
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
              <a href="/price">
                <Button variant="outline" className="cursor-pointer border-white/20 text-white px-8 py-6 text-base rounded-full backdrop-blur-sm">
                  View Products
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}