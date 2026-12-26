"use client";

import { useState } from "react";
import Image from "next/image";
import laboratoryImg from "../../public/assets/r&d/homeBanner.webp";
import Link from "next/link";

export default function LaboratoryMovingImage() {
  return (
    <div className="">
      <div className="relative w-full overflow-hidden">
         <a href={'/r&d'}>
          <div
            className="absolute top-0 left-0 right-0 h-[2px] z-20"
            style={{
              background:
                "linear-gradient(90deg, transparent, #f97316, #fb923c, #f97316, transparent)",
            }}
          />

          <div
            className="
              relative
              h-[300px]
              sm:h-[400px]
              md:h-[500px]
              lg:h-[600px]
              overflow-hidden
              cursor-pointer
            "
          >
            <Image
              src={laboratoryImg}
              alt="SQ Electricals Factory"
              fill
              priority
              className="object-cover transition-transform duration-200 ease-out"
            />

            {/* Location Badge */}
            <div className="absolute bottom-4 left-4 lg:bottom-8 lg:left-8 z-10">
             <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-full
                  text-[10px]
                  sm:text-xs
                  font-semibold
                  tracking-widest
                  uppercase
                  bg-white
                  border
                  border-[#136317]
                  text-[#136317]
                  backdrop-blur-md
                "
              >
                <span
                  className="
                    w-2
                    h-2
                    rounded-full
                    animate-pulse
                    bg-[#136317]
                  "
                />

                <span>
                  SQ Industrial Park Research & Development·Mirsarai
                </span>
              </div>
            </div>
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 h-[2px] z-20"
            style={{
              background:
                "linear-gradient(90deg, transparent, #f97316, #fb923c, #f97316, transparent)",
            }}
          />
         </a>
      </div>
    </div>
  );
}