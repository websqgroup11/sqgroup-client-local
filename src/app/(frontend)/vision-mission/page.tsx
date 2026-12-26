// pages/index.js or app/page.js
import BannerHeader from '@/components/bannerHeader';
import { FaLeaf, FaLightbulb, FaCogs, FaSeedling, FaMicrochip, FaGlobeAmericas } from 'react-icons/fa';
import { MdOutlineHandshake, MdOutlineRocketLaunch, MdOutlineTrendingUp } from 'react-icons/md';
import mvImg from '../../../../public/assets/banners/header-banner/vision-mission1.webp'

export default function VisionMission() {
  return (
    <div className="">
      <BannerHeader bannerTitle='Vision & Mission' image={mvImg.src}></BannerHeader>
      <div className="container mx-auto my-15">

        <div className="group relative bg-white rounded-3xl shadow-xl shadow-emerald-100/50 hover:shadow-2xl hover:shadow-emerald-200/60 transition-all duration-500 p-8 md:p-12 mb-12 border border-emerald-100/30 overflow-hidden">

          <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-200/20 rounded-full blur-3xl group-hover:bg-emerald-300/20 transition-all duration-700"></div>
          {/* <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl group-hover:bg-blue-300/20 transition-all duration-700"></div> */}
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-emerald-100/70 text-emerald-700 group-hover:scale-110 transition-transform duration-300">
                <FaGlobeAmericas className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold text-slate-800">Our Vision</h3>
            </div>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed pl-2 border-l-4 border-emerald-400 pl-6">
              To create an organization that contributes meaningfully to{' '}
              <span className="font-semibold text-emerald-700">power generation</span>,{' '}
              <span className="font-semibold text-emerald-700">industrial advancement</span>,{' '}
              <span className="font-semibold text-emerald-700">agricultural development</span>,{' '}
              <span className="font-semibold text-emerald-700">technological progress</span>,{' '}
              and <span className="font-semibold text-emerald-700">national prosperity</span>.
            </p>
            
 
            <div className="mt-8 flex flex-wrap gap-4 justify-start">
              {[
                { icon: FaLightbulb, label: 'Power' },
                { icon: FaCogs, label: 'Industry' },
                { icon: FaSeedling, label: 'Agriculture' },
                { icon: FaMicrochip, label: 'Technology' },
                { icon: MdOutlineTrendingUp, label: 'Prosperity' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-200/60 text-sm text-slate-700">
                  <item.icon className="w-4 h-4 text-emerald-600" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

    
        <div className="group relative bg-background rounded-3xl shadow-2xl p-8 md:p-12 border border-slate-700/50 overflow-hidden">
      
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-400/20 transition-all duration-700"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-400/20 transition-all duration-700"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-emerald-500/20 text-emerald-300 group-hover:scale-110 transition-transform duration-300">
                <MdOutlineRocketLaunch className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold text-white">Our Mission</h3>
            </div>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed pl-2 border-l-4 border-emerald-400 pl-6">
              Through continuous investment in{' '}
              <span className="font-semibold text-emerald-300">people</span>,{' '}
              <span className="font-semibold text-emerald-300">technology</span>,{' '}
              <span className="font-semibold text-emerald-300">manufacturing excellence</span>,{' '}
              and <span className="font-semibold text-emerald-300">sustainable business practices</span>,{' '}
              we are committed to building a nationally and globally respected organization that delivers trusted solutions, creates opportunities, and supports future generations.
            </p>

        
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: FaLeaf, label: 'Sustainability' },
                { icon: MdOutlineHandshake, label: 'Trust' },
                { icon: FaMicrochip, label: 'Innovation'},
                { icon: MdOutlineTrendingUp, label: 'Growth' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                  <item.icon className='w-7 h-7 mx-auto mb-2 text-gray-200' />
                  <span className="text-sm font-medium text-slate-300">{item.label}</span>
                </div>
              ))}
            </div>

     
            <div className="mt-8 flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-slate-700/50">
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Committed to excellence
              </div>
              <div className="flex gap-3">
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-medium border border-emerald-500/30">
                  Global Impact
                </span>
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-medium border border-blue-500/30">
                  Future Ready
                </span>
              </div>
            </div>
          </div>
        </div>

 
        <div className="mt-12 text-center text-sm text-slate-500">
          <p className="flex items-center justify-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            SQ Group — Building a sustainable future, together.
          </p>
        </div>
      </div>
    </div>
  );
}