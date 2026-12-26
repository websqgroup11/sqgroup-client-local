"use client";

import Image from "next/image";
import Link from "next/link";


export default function BusinessBanner({
  bannerTitle = '',
  image = '',
}) {
  return (
    <div className="mx-6 lg:mt-5 mt-32">
        <div className="relative lg:h-[65vh] w-full overflow-hidden rounded-2xl">
        <Image
            src={image}
            alt={bannerTitle}
            fill
            className="object-cover"
        />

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
        </div>
    </div>
  );
}