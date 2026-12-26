"use client"
import BannerHeader from '@/components/bannerHeader';
import React, { useEffect } from 'react';
import rdImg from '../../../../public/assets/banners/header-banner/r&d.webp'
import sqelectricalsImg9 from '../../../../public/assets/plants/sq-electricals-mirsarai/busbar.png'
import sqIconImg from '../../../../public/assets/r&d/icon.png'
import { ArrowDown, Shield } from 'lucide-react';
import rdImage1 from '../../../../public/assets/r&d/01.webp'
import rdImage2 from '../../../../public/assets/r&d/02.webp'
import rdImage3 from '../../../../public/assets/r&d/03.webp'
import rdImage4 from '../../../../public/assets/r&d/04.webp'
import rdImage5 from '../../../../public/assets/r&d/05.webp'
import rdImage6 from '../../../../public/assets/r&d/01.webp'
import rdImage7 from '../../../../public/assets/r&d/06.webp'
import rdImage8 from '../../../../public/assets/r&d/07.webp'
import rdImage9 from '../../../../public/assets/r&d/08.webp'
import rdImage12 from '../../../../public/assets/r&d/14.webp'
import rdImage14 from '../../../../public/assets/r&d/16.webp'
import rdImage15 from '../../../../public/assets/r&d/meterTesting.webp'
import Panorama360 from '@/components/panorama360';

const Page = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reloadKey = 'rAndDReloadInProgress';
    const alreadyReloaded = sessionStorage.getItem(reloadKey);

    if (!alreadyReloaded) {
      sessionStorage.setItem(reloadKey, 'true');
      window.location.reload();
      return;
    }

    sessionStorage.removeItem(reloadKey);
    return () => {
      sessionStorage.removeItem(reloadKey);
    };
  }, []);

  const S = 300
  const offset = S * 0.72
  const containerSize = S + offset * 2 + 20

  const photos = [
    { image: rdImage1, alt: "Scientists in lab",        tx: 0,       ty: -offset },
    { image: rdImage2, alt: "Agricultural field",       tx: -offset, ty: 0       },
    { image: rdImage3, alt: "Circuit board technology", tx: 0,       ty: offset  },
    { image: rdImage4, alt: "Electrical power tower",  tx: offset,  ty: 0       },
  ]

  const ROOM_IMG_1 = "https://images.unsplash.com/photo-1646987916641-1f3c8992daa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzg0MTgzNjA1fDA&ixlib=rb-4.1.0&q=80&w=600"
const ROOM_IMG_2 = "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcm1jaGFpciUyMGZ1cm5pdHVyZSUyMGRlc2lnbnxlbnwxfHx8fDE3ODQxODM2MDZ8MA&ixlib=rb-4.1.0&q=80&w=600"

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 font-sans">
        <BannerHeader bannerTitle='R & D' image={rdImg.src}></BannerHeader>
       <div className="bg-white overflow-hidden">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-30 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="flex-1 max-w-xl text-center lg:text-left order-2 lg:order-1">
            <p className="text-red-600 text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-4">
              Research & Development
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Research. Innovate.
              <br />
              Improve. Impact.
            </h1>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-8">
              SQ Group invests in research, advanced technology,
              and skilled professionals to create high-quality,
              safe, and reliable products that meet global standards.
            </p>

            <button className="inline-flex items-center gap-2 bg-btnPrimary text-white text-sm sm:text-base font-semibold px-6 py-3 rounded-full hover:bg-btnSecondary transition-colors">
              Scroll Bottom
              <span><ArrowDown></ArrowDown></span>
            </button>
          </div>

          <div className="flex-1 flex justify-center items-center order-1 lg:order-2 w-full">
            <div
              className="
                relative
                w-[320px] h-[320px]
                sm:w-[420px] sm:h-[420px]
                md:w-[520px] md:h-[520px]
                lg:w-[650px] lg:h-[650px]
              "
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                }}
              />

              <div className="
                  absolute left-1/2 top-[2%]
                  w-[120px] h-[120px]
                  sm:w-[170px] sm:h-[170px]
                  md:w-[220px] md:h-[220px]
                  lg:w-[260px] lg:h-[260px]
                  -translate-x-1/2
                  rotate-45 overflow-hidden rounded-md shadow-xl
              ">
                <img
                  src={rdImage1.src}
                  alt="Scientists in lab"
                  className="absolute inset-0 w-full h-full object-cover -rotate-45 scale-[1.45]"
                />
              </div>

              <div className="
                  absolute -left-[1%] top-[53%]
                  w-[120px] h-[120px]
                  sm:w-[170px] sm:h-[170px]
                  md:w-[220px] md:h-[220px]
                  lg:w-[260px] lg:h-[260px]
                  -translate-y-1/2
                  rotate-45 overflow-hidden rounded-md shadow-xl
              ">
                <img
                  src={rdImage2.src}
                  alt="Agricultural field"
                  className="absolute inset-0 w-full h-full object-cover -rotate-45 scale-[1.45]"
                />
              </div>

              <div className="
                  absolute left-1/2 -bottom-[4%]
                  w-[120px] h-[120px]
                  sm:w-[170px] sm:h-[170px]
                  md:w-[220px] md:h-[220px]
                  lg:w-[260px] lg:h-[260px]
                  -translate-x-1/2
                  rotate-45 overflow-hidden rounded-md shadow-xl
              ">
                <img
                  src={rdImage3.src}
                  alt="Circuit board technology"
                  className="absolute inset-0 w-full h-full object-cover -rotate-45 scale-[1.45]"
                />
              </div>

              <div className="
                  absolute -right-[1%] top-[53%]
                  w-[120px] h-[120px]
                  sm:w-[170px] sm:h-[170px]
                  md:w-[220px] md:h-[220px]
                  lg:w-[260px] lg:h-[260px]
                  -translate-y-1/2
                  rotate-45 overflow-hidden rounded-md shadow-xl
              ">
                <img
                  src={rdImage4.src}
                  alt="Electrical power tower"
                  className="absolute inset-0 w-full h-full object-cover -rotate-45 scale-[1.45]"
                />
              </div>

              <div
                className="
                  absolute left-1/2 top-1/2
                  -translate-x-1/2 -translate-y-1/2
                  w-[70px] h-[70px]
                  sm:w-[90px] sm:h-[90px]
                  md:w-[110px] md:h-[110px]
                  bg-white rotate-45 rounded-md shadow-2xl
                  flex items-center justify-center z-20
                "
              >
                <div className="-rotate-45 text-center">
            
                  <img className='lg:w-20 w-14' src={sqIconImg.src} alt="sqIconImg" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>


        <div className='container mx-auto mt-10 relative'>
          <div className="absolute top-4 left-4 z-20 py-1.5 px-3 rounded-full bg-gradient-to-br from-[#0B2545] via-[#1a3a5c] to-[#0B2545] backdrop-blur-sm border border-white/20">
            <h4 className=" text-white font-semibold">
              360° Panorama View
            </h4>
          </div>
          <Panorama360></Panorama360>
        </div>

        <div className="container mx-auto bg-white font-sans mt-15">
          <div className=" px-6 py-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Quality Control & Analysis Laboratory
            </h1>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-4xl">
            Our Quality Control & Analysis Laboratory plays a vital role in maintaining consistent product quality through detailed inspection, measurement, and performance analysis. By implementing strict quality assurance protocols, SQ Electricals Ltd. delivers dependable and high-performance electrical products to customers.
            </p>
          </div>

          <div className=" px-6 mb-10">
            <div className="grid lg:grid-cols-3 gap-5 h-[500px]">
              <div className="col-span-1 rounded-xl overflow-hidden">
                <img
                  src={rdImage7.src}
                  alt="Person working at desk"
                  className="w-full h-full object-fill object-left"
                />
              </div>
              <div className="col-span-2 rounded-xl overflow-hidden">
                <img
                  src={rdImage8.src}
                  alt="Influencer with lighting equipment"
                  className="w-full h-full object-cover object-right"
                />
              </div>
            </div>
          </div>

          <div className=" px-6 grid grid-cols-1 md:grid-cols-3 gap-10 mb-14">

            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">High Voltage Testing Laboratory</h2>
              <p className="text-gray-500 text-base leading-relaxed">
                The High Voltage Testing Laboratory is equipped with advanced testing systems to evaluate insulation performance, dielectric strength, and electrical safety under demanding operating conditions. These tests ensure that SQ Electricals products meet stringent reliability and safety standards.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Laboratory Facilities</h2>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'Electrical Performance Testing',
                  'High Voltage Testing',
                  'Quality Control & Analysis',
                  'Product Validation Testing',
                  'Safety & Insulation Assessment',
                ].map((service) => (
                  <li key={service} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-400 shrink-0" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">What We Deliver?</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                Through advanced laboratories and experienced engineers, SQ Electricals Ltd. develops safe, reliable, and high-performance electrical solutions that comply with national and international standards.
              </p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-6 pb-14">
            <div className="flex justify-end">
              <div className="w-full md:w-2/3 lg:h-[500px] rounded-xl overflow-hidden">
                <img
                  src={rdImage9.src}
                  alt="Team collaborating"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

       

        <div className="container mx-auto lg:pb-24 pb-10">
          <div className="lg:grid lg:grid-cols-7 gap-4  rounded-3xl  lg:py-12 p-5">
            <div className='col-span-2'>
              <img className="rounded-2xl h-full object-left object-fill" src={rdImage15.src} alt="" />
              <h5 className='text-orange-500 text-center mt-2 font-bold'>Conductivity Meter</h5>
            </div>
            <div className="col-span-3 mx-auto">
                <div className="bg-gradient-to-br from-[#0b4513] via-[#1a5c1d] to-[#0b4518] rounded-3xl p-5 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 h-96 bg-[#FF6B35] rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF6B35] rounded-full blur-3xl" />
            </div>
            <div className="relative z-10 max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10">
                <Shield className="w-4 h-4 text-[#FF6B35]" />
                <span className="text-white text-sm font-medium">Quality Commitment</span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">
                Quality Without <span className="text-[#FF6B35]">Compromise</span>
              </h2>
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                At SQ Electricals Ltd, quality is embedded into every stage of the manufacturing process. Products undergo rigorous testing and inspection procedures to ensure compliance with national and international standards for performance, safety, and durability.
              </p>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 ">
                <h3 className="text-xl font-bold text-[#FF6B35] mb-2">Safety & Quality</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Through continuous investment in advanced testing equipment, quality systems, process automation, and employee development, we strive to exceed customer expectations and build long-term trust.
                </p>
                  <h3 className="text-xl font-bold text-[#FF6B35] my-2">Innovation and Sustainability</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Innovation powers our growth as we invest in modern technology, research, and sustainable manufacturing practices. By embracing resource-efficient processes, we deliver high-quality electrical products while supporting a cleaner and more sustainable future.
                </p>
              </div>
              {/* <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              
              </div> */}
            </div>
          </div>
            </div>
            <div className='col-span-2 mt-3 lg:mt-0'>
              <img className="rounded-2xl h-full object-fill" src={sqelectricalsImg9.src} alt="" />
              <h5 className='text-orange-500 text-center mt-2 font-bold'>CCV Extrusion Line</h5>
            </div>
          </div>
        </div>

      <div className='max-w-5xl mx-auto lg:pb-15 px-4 lg:px-0'>
         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">
              R&D and Quality Control <span className='text-orange-500'> Laboratory</span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-6 border-l-4 border-green-600 pl-5 italic">
              SQ Cable’s research, development, and quality control facility is structured into three independent, specialized testing divisions: the <span className='text-orange-500 font-semibold'>High Voltage (HV) Laboratory</span> , the <span className="text-orange-500 font-semibold">Low Voltage (LV) Laboratory</span>, and the <span className="text-orange-500 font-semibold">Fire Testing Laboratory</span>. This distinct separation ensures optimal safety, environmental isolation, and precise certification of electrical cables according to global standards.
          </p>
      </div>

    <div className='container mx-auto grid lg:grid-row-2 gap-5 px-4 pb-12 md:pb-20'>
       
        <div className="">
          <div className=" bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-3xl p-8 md:p-12 lg:p-14">
        <div className='mb-8'>
          <h5 className='text-black font-bold text-2xl mb-4'>High Voltage (HV) <span className='text-orange-500'>Laboratory:</span></h5>
        <p className="leading-relaxed">
        The SQ Cables <span className="text-orange-500 font-semibold">High Voltage (HV) Laboratory</span> is an ultra-modern, highly secured, and safety-interlocked testing facility engineered for high-stress electrical verification and insulation endurance validation. The facility is fully equipped with highly sophisticated, automated diagnostic systems to handle rigorous type-testing and routine performance evaluations of medium & <span className="text-orange-500 font-semibold">high voltage power cables.</span> 
        </p>
        </div>
        <div className='h-full lg:h-[885px]'>
          <img className='w-full h-full object-cover' src={rdImage5.src} alt="" />
        </div>
          <div className="space-y-5 text-gray-600">
          
              <h5 className='text-black font-bold text-base mt-8'>• AC/PD Resonance Voltage Withstand System (100kV / 1500kVA):</h5>
              <p className="leading-relaxed">
              Used for high-capacity dielectric testing and precise Partial Discharge (PD) measurements under resonant frequency to find microscopic voids in insulation layers.
              </p>

              <h5 className='text-black font-bold text-base'>• High Voltage Alternating Current Test — 4h HV Test (100 kV, 100kVA):</h5>
              <p className="leading-relaxed">
              Engineered to provide continuous, long-duration (4 hours) high-voltage AC stress testing to verify the ultimate thermal and dielectric breakdown thresholds of cable insulation under sustained loads.
              </p>

              <h5 className='text-black font-bold text-base'>• Automatic Tan Delta Measuring System (AI-6000A):</h5>
              <p className="leading-relaxed">
              A microprocessor-driven automated system testing the dielectric loss factor (tan delta) and capacitance to track insulation aging.
              </p>

              <h5 className='text-black font-bold text-base'>• Impulse Voltage Withstand Test System (400 kV, 40 kJ):</h5>
              <p className="leading-relaxed">
              Simulates direct lightning strikes and heavy transient switching surges to confirm structural impulse insulation parameters.
              </p>

              <h5 className='text-black font-bold text-base'>• Heat Cycle Test System (3000A / 22.5V):</h5>
              <p className="leading-relaxed">
              Drives continuous high-current loading profiles to evaluate thermal expansions, electrical performance, and joint integrity under heavy current stress.
              </p>

              <h5 className='text-black font-bold text-base'>• KV Meter (100 kV):</h5>
              <p className="leading-relaxed">
              High-precision kilovolt measurement unit designed for real-time voltage tracking, accurate calibration, and stabilization monitoring during active test cycles.
              </p>

              <h5 className='text-black font-bold text-base'>• Water Penetration / Water Injection Testing System:</h5>
              <p className="leading-relaxed">
              Employs heavy-gauge pressurized stainless steel cylinders to verify water-barrier parameters against moisture entry under real-world pressures.
              </p>

              <h5 className='text-black font-bold text-base'>• Semi-Conductive Shield Resistivity Tester:</h5>
              <p className="leading-relaxed">
              Monitors volume resistivity parameters across insulation screen layers.
              </p>
          </div>

          <div className="mt-8 p-5 bg-green-50 rounded-2xl border border-green-100">
              <p className="text-sm text-green-800 font-medium">
              🚀 Innovation-driven development powering long-term sustainability and competitiveness
              </p>
          </div>

          </div>
        </div>
    </div>
    <div className='container mx-auto grid lg:grid-row-2 gap-5 px-4 pb-12 md:pb-20'>
   
      <div className="">
        <div className=" bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-3xl p-8 md:p-12 lg:p-14">

             <div>
        
        <h2 className="text-3xl md:text-2xl font-bold text-gray-800 mb-6 leading-tight">
            Low Voltage <span className='text-orange-500'>Laboratory:</span>
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed mb-6 border-l-4 border-green-600 pl-5 italic">
            The<span className='text-orange-500 font-semibold'> SQ Cables Low Voltage (LV) and Material Testing Laboratory</span> is a state-of-the-art facility engineered for the comprehensive evaluation, structural validation, and quality certification of low-voltage electrical cables, building wires, and foundational polymer raw materials. This division is exceptionally well-organized and integrated with highly advanced, computerized diagnostic systems that handle everything from microscopic material metrology to high-capacity mechanical failure tracking. By structuring testing setups into dedicated functional zones—including mechanical endurance, thermal/chemical analysis, high-precision metrology, and advanced resistance diagnostics—the laboratory guarantees absolute data precision, automated logging, and strict compliance with international testing frameworks such as IEC, ASTM, and BS standards to uphold the premium production benchmarks of SQ Cables
        </p>

      </div>
       <div className='h-full lg:h-[885px]'>
        <img className='w-full h-full object-cover' src={rdImage2.src} alt="" />
      </div>

        <div className="space-y-5 text-gray-600">
          <h5 className='text-black font-bold text-xl mt-8'>Tensile Testing Machine:</h5>
            <p className="leading-relaxed">
              The laboratory utilizes a highly advanced suite of mechanical testing systems. High-capacity profiles are evaluated using the <span className='text-orange-500 font-semibold'>Computer-controlled Electronic Tensile Tester (100 KN)</span>, which maps stress-strain curves and structural failure points on Copper and Aluminium Rod. For intermediate profiles, the Computer-controlled Electronic Tensile Tester (50 KN) tracks extensive elongation limits and physical degradation in Copper Wire, Aluminium Wire, Steel Wire, and Insulation/Jacket. High-precision, low-force polymer analysis is performed by the Computer-controlled Electronic Tensile Tester (3 KN), capturing intricate elasticity metrics under extended structural displacement. For intermediate validation, the Tensile Testing Machine (5 KN) checks pulling thresholds of insulation layouts, while the specialized Tensile Testing Machine (250 kgf) verifies the exact breaking points of copper wires and polymer compounds like PVC, XLPE, MDPE, and HDPE.
            </p>

            <h5 className='text-black font-bold text-base'>Intelligent Digital Resistance Bridge:</h5>
            <p className="leading-relaxed">
            Automated micro-ohmmeter featuring smart thermal compensation algorithms for precise conductor core resistance verification.
            </p>

            <h5 className='text-black font-bold text-base'>Insulation Resistance Meter:</h5>
            <p className="leading-relaxed">
            High-capacity diagnostic tester engineered to apply direct current stress to verify premium isolation barriers and track leakage currents.
            </p>

            <h5 className='text-black font-bold text-base'>AC High Voltage Tester:</h5>
            <p className="leading-relaxed">
            High-capacity breakdown system engineered for continuous electrical stress and cable insulation validation.
            </p>

            <h5 className='text-black font-bold text-base'>Flexing Test Apparatus:</h5>
            <p className="leading-relaxed">
            Evaluates mechanical endurance, bending limits, and structural durability of flexible cords under cyclic twisting stress.
            </p>

            <h5 className='text-black font-bold text-base'>Hydraulic Cable Slicing Machine:</h5>
            <p className="leading-relaxed">
            Heavy-duty hydraulic cutting system engineered to cleanly slice thick Medium Voltage (MV) cable insulation layers to prepare flawless cross-sections for geometric auditing.
            </p>

            <h5 className='text-black font-bold text-base'>Ageing Test Apparatus with Scanner & Printer:</h5>
            <p className="leading-relaxed">
             Multi-chamber accelerated aging cell that logs thermal degradation data over time to simulate long-term wire wear
            </p>

            <h5 className='text-black font-bold text-base'>Insulation Jacket Profile Projector:</h5>
            <p className="leading-relaxed">
            High-resolution optical magnification screen to non-destructively audit insulation wall thickness and concentricity.
            </p>

            <h5 className='text-black font-bold text-base'>Water Absorption Test Apparatus: </h5>
            <p className="leading-relaxed">
            Specialized thermal bath to calculate volume expansion metrics of polymer specimens submerged in heated water.
            </p>

              <h5 className='text-black font-bold text-base'>Conductivity Meter: </h5>
            <p className="leading-relaxed">
           A high-precision digital instrument used to instantly measure the electrical conductivity of solutions to ensure Metal Purity.
            </p>
        </div>

        <div className="mt-8 p-5 bg-green-50 rounded-2xl border border-green-100">
            <p className="text-sm text-green-800 font-medium">
            🚀 Innovation-driven development powering long-term sustainability and competitiveness
            </p>
        </div>

        </div>
      </div>
     
   </div>

    <div
      className="bg-green-50 w-full flex flex-col container mx-auto mb-10"
    >
      <div className="flex items-center justify-between px-8 pt-6 pb-2">
        <div />
        <a
          href="/contact"
          className="flex items-center gap-1 text-xs tracking-widest uppercase border border-orange-500 rounded-full px-4 py-2 hover:bg-orange-500 hover:text-stone-100 transition-colors"
          style={{ fontFamily: "sans-serif", letterSpacing: "0.12em" }}
        >
          Contact <span className="ml-1 text-base leading-none">›</span>
        </a>
      </div>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-3 relative px-8 pb-8 gap-0">

        <div className="relative flex flex-col col-span-2 z-10">

          <h1
            className="z-20 lg:text-8xl text-5xl font-black leading-[0.88] tracking-tight text-stone-900 mt-2 mb-0 select-none"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Cable Fire Testing
            <br /> Laboratory
          </h1>

          <div className="flex-1 flex items-center justify-center relative mt-[-2rem] lg:mt-[-4rem]">
            <img
              src={rdImage6.src}
              alt="Sage green curved luxury armchair"
              className="w-full object-contain drop-shadow-xl"
              style={{ minHeight: 280 }}
            />
          </div>

        </div>

        <div className="hidden lg:flex flex-col w-full gap-4 pl-6 pt-2 col-span-1">

          <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
            <img
              src={rdImage12.src}
              alt="Luxury living room interior"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="rounded-2xl overflow-hidden h-[450px]" style={{ aspectRatio: "4/3" }}>
            <img
              src={rdImage14.src}
              alt="Modern armchair in room"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
         
      </main>
       <div className="px-8 py-10">
             <div>
              <p className='mb-3 text-base'>
              The <span className='text-orange-500 font-semibold'>SQ Cables Fire Testing Laboratory</span> is a highly specialized, isolated, and heavily ventilated testing division engineered to evaluate the safety, flame retardancy, and survival parameters of power cables under extreme fire conditions. This facility plays a critical role in verifying that cables can suppress fire propagation, minimize toxic emissions, and maintain operational functionality during catastrophic emergencies. Operating in strict compliance with international fire safety frameworks such as IEC, ASTM, and BS standards, this laboratory ensures that all fire-rated and Low Smoke Zero Halogen (LSZH) products manufactured by SQ Cables deliver maximum safety and structural reliability.
           </p>
            </div>
           
             <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Digital Computerized Circuit Integrity Test Apparatus with Mechanical Shock: </h2>
              <p className="mb-3 text-base">
                Evaluates whether fire-resistant cables can maintain electrical circuit continuity when exposed simultaneously to flame and mechanical shock, in accordance with applicable IEC and BS fire-survival testing requirements.
              </p>
            </div>
             <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3"> Oxygen Index with Temperature Index Apparatus: </h2>
              <p className="mb-3 text-base">
                Precision atmospheric analyzer utilized to calculate the minimum oxygen concentration required to maintain flame combustion on cable polymers.
              </p>
            </div>
             <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Halogen Acid Gas Generation with PH and Conductivity Test Apparatus: </h2>
              <p className="mb-3 text-base">
                Specialized electrochemical evaluation framework built to capture toxic fumes, tracking structural acidity profiles and current transmission parameters of gases released from burning jackets.
              </p>
            </div>
             <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3"> Smoke Density Test Apparatus — Advanced Model:</h2>
              <p className="mb-3 text-base">
                 Fully integrated computerized burn chamber engineered to chart light transmittance values and systematically log total smoke obscuration metrics during cable combustion.
              </p>
            </div>
             <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Flammability Test Apparatus: </h2>
              <p className="mb-3 text-base">
                  A calibrated vertical burn chamber utilized to measure flame propagation speeds, ignition resistance, and the self-extinguishing properties of finished cable jackets under direct flame exposure. 
              </p>
            </div>
          </div>
    </div>
    </div>
  );
};

export default Page;