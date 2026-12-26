'use client';

import { Quote } from 'lucide-react';
import chairmanImg from '../../../../public/assets/leaders/A-Z-M-Monjurul-Quader.png'

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 overflow-x-hidden">
      <div className="relative overflow-hidden">
        <div className="hidden lg:block absolute -left-45 -top-45 w-[500px] h-[500px] bg-gradient-to-br from-[#22661d] via-[#1c4d18] to-[#3ba134] rounded-full"></div>
        <div className="hidden lg:block absolute -right-42 -bottom-42 w-80 h-80 bg-gradient-to-tl from-[#1c5518] via-[#1c4d18] to-[#3ba134] rounded-full"></div>
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-32 sm:py-16 lg:pb-32 lg:pt-44">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10">
            
            <div className="col-span-1 lg:col-span-2">
              <div className="relative w-full lg:bottom-32">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-4 sm:p-6 lg:p-8">
                  <img
                    src={chairmanImg.src}
                    alt="A Z M Monjurul Quader"
                    className="w-full h-auto rounded-lg object-cover"
                  />
                  <div className="mt-3 sm:mt-4 lg:mt-5 py-2 sm:py-3 border-l-4 sm:border-l-5 border-orange-600">
                    <p className="text-gray-900 text-lg sm:text-xl font-bold ml-2 sm:ml-3">A Z M Monjurul Quader</p>
                    <p className="text-orange-600 text-base sm:text-lg font-semibold ml-2 sm:ml-3">Chairman</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-1 lg:col-span-3 space-y-6 sm:space-y-8">
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base lg:text-lg mb-3 sm:mb-4">
                    <Quote className='w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rotate-180 inline-block mr-3 sm:mr-5 text-gray-400' />
                    For more than six decades, SQ Group has contributed to Bangladesh's industrial growth by building businesses that create value, generate employment, and strengthen the nation's industrial capabilities. Today, <span className="text-orange-600 font-semibold">
                      SQ Electricals Limited represents one of the most significant milestones in that journey.</span>
                  </p>
                  <p className='text-gray-600 leading-relaxed text-sm sm:text-base lg:text-lg mb-3 sm:mb-4'>
                     Established at the <span className="text-orange-600 font-semibold">National Special Economic Zone (NSEZ), Mirsarai,</span> SQ Electricals has been built with a vision that extends far beyond manufacturing. Our ambition is to create a world-class industrial platform that supports Bangladesh's energy security, infrastructure development, export growth, and long-term economic prosperity.
                  </p>
                  <p className='text-gray-600 leading-relaxed text-sm sm:text-base lg:text-lg mb-3 sm:mb-4'>
                      As Bangladesh continues its transformation into a modern, technology-driven economy, reliable electrical infrastructure has become essential to every aspect of national development. From homes and hospitals to industries, commercial establishments, transportation systems, and renewable energy projects, dependable electrical products are the foundation of sustainable progress. Through continuous investment in advanced manufacturing technologies, engineering excellence, skilled people, and rigorous quality systems, SQ Electricals is committed to delivering products that meet the highest standards of safety, reliability, and performance.
                  </p>
                  <p className='text-gray-600 leading-relaxed text-sm sm:text-base lg:text-lg mb-3 sm:mb-4'>
                    At the heart of our philosophy is a simple but unwavering commitment: <span className="text-orange-600 font-semibold">to provide the highest quality products at the most competitive and affordable prices.</span> We believe that superior quality should be accessible to everyone, and through innovation, operational excellence, and manufacturing efficiency, we strive to create greater value for our customers without compromising on safety, durability, or performance.
                    Sustainability is equally central to our vision. We believe that long-term business success is achieved by balancing economic growth with environmental stewardship and social responsibility. Our commitment extends beyond manufacturing to responsible resource utilization, employment generation, community development, and supporting Bangladesh's transition toward a cleaner, more sustainable future.
                  </p>
                  <p className='text-gray-600 leading-relaxed text-sm sm:text-base lg:text-lg mb-3 sm:mb-4'>
                     The establishment of SQ Electricals has already created employment opportunities for hundreds of families, and as our expansion continues, we expect our workforce to exceed 2,000 employees by June 2027, making the company one of Bangladesh's largest employers in the electrical manufacturing sector.
                    As we look to the future, our commitment remains clear—to build a company that future generations will be proud of, one that advances Bangladesh's industrial transformation while creating lasting value for our customers, employees, business partners, communities, and the nation.
                    <Quote className='w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 inline-block ml-3 sm:ml-5 text-gray-400' />
                  </p>
                </div>
                <div className='flex gap-5 items-center py-5'>
                  <div className='h-[3px] w-full bg-orange-600 rounded-full'/>
                  <div className='h-[20px] w-[45px] bg-orange-600 rounded-full'/>
                  <div className='h-[3px] w-full bg-orange-600 rounded-full'/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}