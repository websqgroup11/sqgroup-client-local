"use client";

import Image from "next/image";
import Link from "next/link";


export default function BannerHeader({
  bannerTitle = '',
  image = '',
}) {
  return (
    <section className="relative lg:h-[400px] h-[300px] w-full overflow-hidden">

      <Image
        src={image}
        alt={bannerTitle}
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

  
      <div className="absolute left-0 top-0 h-full w-[400px] opacity-20">
        <svg
          viewBox="0 0 400 400"
          className="h-full w-full"
          fill="none"
        >
          {Array.from({ length: 25 }).map((_, i) => (
            <path
              key={i}
              d={`M ${-100 + i * 10} 400 Q 120 200 ${50 + i * 12} 0`}
              stroke="white"
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>

  
      <div className="absolute right-0 top-0 h-full w-[600px]">
        <svg
          viewBox="0 0 600 400"
          className="h-full w-full"
          fill="none"
        >
          <path
            d="M600 20C450 20 350 250 0 390"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="8 12"
            opacity="0.8"
          />
        </svg>
      </div>


      <div className="absolute bottom-0 right-[150px] h-[280px]">
        <div
          className="w-0 h-0 border-l-[140px] border-r-[140px] border-b-[360px]
          border-l-transparent border-r-transparent border-b-orange-600 opacity-60"
        />
      </div>

      <div className="absolute bottom-0 right-[70px]">
        <div
          className="w-0 h-0 border-l-[120px] border-r-[120px] border-b-[230px]
          border-l-transparent border-r-transparent border-b-orange-500 opacity-60"
        />
      </div>


      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-20 ">
        <h1 className="text-4xl lg:text-6xl font-bold mb-4 lg:mt-0 mt-20">
          {bannerTitle}
        </h1>

        <div className="flex items-center gap-3 text-base lg:text-lg">
          <Link
            href="/"
            className="hover:text-orange-500 transition"
          >
            Home
          </Link>
          <span>/</span>
          <span>{bannerTitle}</span>
        </div>
      </div>
    </section>
  );
}