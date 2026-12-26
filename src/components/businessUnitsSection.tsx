"use client";

import Image from "next/image";
import businessLogo7 from '../../public/assets/logo/business logo/logo-08.webp'
import businessLogo8 from '../../public/assets/logo/business logo/logo-09.webp'
import businessLogo9 from '../../public/assets/logo/business logo/logo-10.webp'
import businessLogo10 from '../../public/assets/logo/business logo/logo-11.webp'
import businessLogo11 from '../../public/assets/logo/business logo/logo-12.webp'
import businessLogo12 from '../../public/assets/logo/business logo/logo-13.webp'
import businessLogo13 from '../../public/assets/logo/business logo/SQ Agriculture ltd..webp'
import businessLogo14 from '../../public/assets/logo/business logo/SQ Agriculture ltd nafis crop care.webp'
import businessLogo15 from '../../public/assets/logo/business logo/logo-16.webp'
import businessLogo16 from '../../public/assets/logo/business logo/logo-17.webp'
import businessLogo17 from '../../public/assets/logo/business logo/logo-18.webp'
import businessLogo18 from '../../public/assets/logo/business logo/logo-19.webp'
import businessLogo19 from '../../public/assets/logo/business logo/logo-14.webp'
import businessLogo20 from '../../public/assets/logo/business logo/logo-15.webp'
import Link from "next/link";

const companies = [
  {
    name: "SQ Electricals",
    logo: businessLogo7,
    link: "/business-units/sq-electricals",
  },
  {
    name: "Techno Electricals",
    logo: businessLogo8,
    link: "/business-units/techno-electricals",
  },
  {
    name: "Transformers",
    logo: businessLogo9,
    link: "/business-units/ts-transformers",
  },
  {
    name: "TSCO Power",
    logo: businessLogo10,
    link: "/business-units/tsco-power",
  },
  {
    name: "Mongla Green Power",
    logo: businessLogo11,
    link: "/business-units/mongla-green-power",
  },
  {
    name: "Petroken",
    logo: businessLogo12,
    link: "/business-units/petroken",
  },
  {
    name: "Agriculture",
    logo: businessLogo13,
    link: "/business-units/agriculture",
  },
  {
    name: "Energy",
    logo: businessLogo14,
    link: "/business-units/nafis-crop-care",
  },
  {
    name: "Services",
    logo: businessLogo15,
    link: "/business-units/services-ltd",
  },
  {
    name: "Distributions",
    logo: businessLogo16,
    link: "/business-units/distributions",
  },
  {
    name: "Trading & Engineering",
    logo: businessLogo17,
    link: "/business-units/trading-engineering",
  },
  {
    name: "Wood Preservatives",
    logo: businessLogo18,
    link: "/business-units/wood-preservatives",
  },
  {
    name: "Power Solutions",
    logo: businessLogo19,
    link: "/business-units/power-solutions",
  },
  {
    name: "Wood Preservatives",
    logo: businessLogo20,
    link: "/business-units/wood-preservatives",
  },
];

export default function BusinessUnitsSection() {
  return (
    <section className="bg-[#e9edf4] py-8 md:py-15">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {companies.map((item, index) => (
            <Link href={item.link}
              key={index}
              className="
                bg-white
                rounded-lg
                h-[100px]
                flex
                items-center
                justify-center
                border
                border-gray-200
                shadow-[0_2px_8px_rgba(0,0,0,0.08)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)]
              "
            >
              <Image
                src={item.logo}
                alt={`Company ${index + 1}`}
                width={100}
                height={60}
                className="object-contain w-full h-[55px] px-5"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}