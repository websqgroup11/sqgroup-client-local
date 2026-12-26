
'use client';

import { useCallback, useEffect, useState } from "react";


const ScrollToTop = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = useCallback(()=>{
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0 ;
    setScrollProgress(progress);
    setIsVisible(scrollTop > 300)
  },[])

  useEffect(()=> {
    window.addEventListener('scroll', handleScroll, {passive:true});
    return () => window.removeEventListener('scroll', handleScroll);
  },[handleScroll]);

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const size = 56;
  const strokeWidth = 3.5;
  const radius = (size - strokeWidth)/2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - scrollProgress);


  return (
    <button 
    onClick={scrollToTop} 
    aria-label="Scroll to top"
    className={`fixed lg:bottom-6 bottom-18 lg:right-6 right-2 md:bottom-9 md:right-9 z-[1000]
        w-14 h-14 md:w-[56px] md:h-[56px] p-0 border-0 bg-transparent
        cursor-pointer outline-none
        transition-all duration-400
        ${isVisible
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-5 scale-90 pointer-events-none'
        }
        `}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 -rotate-90  lg:w-full lg:h-full w-[44px] h-[44px]"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#ffe4d5e0"
          strokeWidth={strokeWidth}
        />
        <circle
          className="progress-ring-circl"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#ff6a00"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ filter: 'drop-shadow(0 0 6px rgba(255,106,0,0.5))' }}
        />
      </svg>

       <div className="absolute inset-[6px] rounded-full bg-btnPrimary  flex items-center justify-center transition-all duration-300 hover:bg-btnSecondary hover:shadow-[0_0_24px_rgba(255,106,0,0.25)] active:scale-95 lg:w-[43.5px] w-8 lg:h-[43.5px] h-8">
        <svg
          className="transition-transform duration-300 hover:-translate-y-0.5"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f0ece4"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5" />
          <path d="M5 12l7-7 7 7" />
        </svg>
      </div>

       <style jsx>{`
        .progress-ring-circle {
          transition: stroke-dashoffset 0.15s ease-out;
        }
      `}</style>

    </button>
  );
};

export default ScrollToTop;