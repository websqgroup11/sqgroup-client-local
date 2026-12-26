"use client";

import BannerHeader from "@/components/bannerHeader";
import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import Image, { StaticImageData } from "next/image";

import gallaryBannerImg from "../../../../public/assets/banners/header-banner/gallary.webp";
import gallaryImg1 from "../../../../public/assets/gallary/gallary8.jpg";
import gallaryImg2 from "../../../../public/assets/gallary/gallery13.jpg";
import gallaryImg3 from "../../../../public/assets/gallary/Chairmain-Sir and Me.png";
import gallaryImg4 from "../../../../public/assets/gallary/gallary2.jpg";
import gallaryImg5 from "../../../../public/assets/gallary/gallary3.jpg";
import gallaryImg6 from "../../../../public/assets/gallary/gallary4.jpg";
import gallaryImg7 from "../../../../public/assets/gallary/gallary5.jpg";
import gallaryImg8 from "../../../../public/assets/gallary/gallary6.jpg";
import gallaryImg9 from "../../../../public/assets/gallary/gallary7.jpg";
import gallaryImg10 from "../../../../public/assets/gallary/gallary10.jpg";
import gallaryImg11 from "../../../../public/assets/gallary/gallary11.jpeg";
import gallaryImg12 from "../../../../public/assets/gallary/gallary12.jpeg";
import gallaryImg13 from "../../../../public/assets/gallary/gallery13.jpg";
import gallaryImg14 from "../../../../public/assets/gallary/gallery14.jpg";
import gallaryImg15 from "../../../../public/assets/gallary/gallery15.jpg";
import gallaryImg16 from "../../../../public/assets/gallary/gallery16.jpg";
import gallaryImg17 from "../../../../public/assets/gallary/gallery17.jpg";
import gallaryImg18 from "../../../../public/assets/gallary/gallery18.jpg";
import gallaryImg19 from "../../../../public/assets/gallary/gallery19.jpg";
import gallaryImg20 from "../../../../public/assets/gallary/gallery20.jpg";
import gallaryImg21 from "../../../../public/assets/gallary/gallery21.jpg";
import gallaryImg22 from "../../../../public/assets/gallary/gallery22.jpg";
import gallaryImg23 from "../../../../public/assets/gallary/gallery23.jpg";
import gallaryImg24 from "../../../../public/assets/gallary/gallery24.jpg";
import gallaryImg25 from "../../../../public/assets/gallary/gallery25.png";
import gallaryImg26 from "../../../../public/assets/gallary/gallery26.jpg";
import gallaryImg27 from "../../../../public/assets/gallary/gallery27.jpg";
import gallaryImg28 from "../../../../public/assets/gallary/gallery28.jpg";
import gallaryImg29 from "../../../../public/assets/gallary/gallery29.jpg";
import gallaryImg30 from "../../../../public/assets/gallary/gallery30.jpg";
import gallaryImg31 from "../../../../public/assets/gallary/gallery31.jpg";
import gallaryImg32 from "../../../../public/assets/gallary/gallery32.jpeg";
import gallaryImg33 from "../../../../public/assets/gallary/gallery33.jpeg";
import gallaryImg34 from "../../../../public/assets/gallary/gallery34.jpeg";
import gallaryImg35 from "../../../../public/assets/gallary/gallery35.jpeg";
import gallaryImg36 from "../../../../public/assets/gallary/gallery36.jpeg";


interface SelectedImageType {
  image: StaticImageData;
  title: string;
}

const Page = () => {
  const galleryItems = [
    {
      id: 1,
      image: gallaryImg35,
      title: "SQ Group & Haier-LONGi MoU",
      description: "MoU Signing Ceremony Between SQ Group with Haier Energy & LONGI Solar Technology Co. Ltd.",
      featured: true,
    },
    {
      id: 2,
      image: gallaryImg36,
      title: "SQ Group & Haier-LONGi MoU",
      description: "MoU Signing Ceremony Between SQ Group with Haier Energy & LONGI Solar Technology Co. Ltd.",
      featured: true,
    },
    {
      id: 3,
      image: gallaryImg1,
      title: "Collaborative Workspace",
      description: "Team collaboration and creative solutions",
      featured: true,
    },
      {
      id: 4,
      image: gallaryImg2,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 5,
      image: gallaryImg3,
      title: 'Website Launching Day',
      description: 'Celebrating the launch of our new SQ Group Website',
      featured: false,
    },
    {
      id: 6,
      image: gallaryImg4,
      title: "Professional Setting",
      description: "Focused productivity spaces",
      featured: false,
    },
    {
      id: 7,
      image: gallaryImg5,
      title: "Team Collaboration",
      description: "Building together, growing together",
      featured: true,
    },
    {
      id: 8,
      image: gallaryImg6,
      title: "Digital Innovation",
      description: "Technology-driven solutions",
      featured: false,
    },
    {
      id: 9,
      image: gallaryImg7,
      title: "Collaborative Workspace",
      description: "Team collaboration and creative solutions",
      featured: true,
    },
    {
      id: 10,
      image: gallaryImg8,
      title: "Modern Office Design",
      description: "Contemporary workspace solutions",
      featured: false,
    },
    {
      id: 11,
      image: gallaryImg9,
      title: "Creative Workspace",
      description: "Inspiring environments for innovation",
      featured: false,
    },
    {
      id: 12,
      image: gallaryImg10,
      title: "Collaborative Workspace",
      description: "Team collaboration and creative solutions",
      featured: true,
    },
    {
      id: 13,
      image: gallaryImg11,
      title: "Modern Office Design",
      description: "Contemporary workspace solutions",
      featured: false,
    },
    {
      id: 14,
      image: gallaryImg12,
      title: "Creative Workspace",
      description: "Inspiring environments for innovation",
      featured: false,
    },
    {
      id: 15,
      image: gallaryImg27,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: true,
    },
       {
      id: 16,
      image: gallaryImg14,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 17,
      image: gallaryImg15,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 18,
      image: gallaryImg16,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: true,
    },
    {
      id: 19,
      image: gallaryImg17,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 20,
      image: gallaryImg18,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 21,
      image: gallaryImg19,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 22,
      image: gallaryImg20,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: true,
    },
    {
      id: 23,
      image: gallaryImg21,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 24,
      image: gallaryImg22,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 25,
      image: gallaryImg23,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 26,
      image: gallaryImg24,
      title: "Website Cake Celebration",
      description: "Annual Business conference 2026-27 SQ Electricals LTD",
      featured: true,
    },
     {
      id: 27,
      image: gallaryImg25,
      title: "SQ Group Website Explaination",
      description: "Annual Business conference 2026-27 SQ Electricals LTD",
      featured: true,
    },
    {
      id: 28,
      image: gallaryImg26,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 29,
      image: gallaryImg27,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 30,
      image: gallaryImg28,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 31,
      image: gallaryImg29,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 32,
      image: gallaryImg30,
      title: "Annual Business Conferance 2026-27",
      description: "Team collaboration SQ Electricals LTD",
      featured: false,
    },
    {
      id: 33,
      image: gallaryImg31,
      title: "SQ Group Website Launching Cake",
      description:"Annual Business conference 2026-27 SQ Electricals LTD",
      featured: false,
    },
    {
      id: 34,
      image: gallaryImg32,
      title: "SQ Group Website Explaination",
      description: "Annual Business conference 2026-27 SQ Electricals LTD",
      featured: true,
    },
     {
      id: 35,
      image: gallaryImg33,
      title: "SQ Group Website Explaination",
      description: "Annual Business conference 2026-27 SQ Electricals LTD",
      featured: false,
    },
    {

      id: 36,
      image: gallaryImg34,
      title: "SQ Group Mirsarai Factory Lab",
      description: "Office Visit SQ Electricals LTD Factory",
      featured: false,
    }
  ];

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const [selectedImage, setSelectedImage] = useState<SelectedImageType | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openModal = (index: number) => {
    setSelectedIndex(index);
    setSelectedImage(galleryItems[index]);
  };

  const closeModal = () => {
    setSelectedIndex(null);
    setSelectedImage(null);
  };

  const showNextImage = () => {
    if (selectedIndex === null) return;
    const nextIndex = (selectedIndex + 1) % galleryItems.length;
    setSelectedIndex(nextIndex);
    setSelectedImage(galleryItems[nextIndex]);
  };

  const showPreviousImage = () => {
    if (selectedIndex === null) return;
    const prevIndex = (selectedIndex - 1 + galleryItems.length) % galleryItems.length;
    setSelectedIndex(prevIndex);
    setSelectedImage(galleryItems[prevIndex]);
  };

  return (
    <div>
      <BannerHeader
        bannerTitle="Gallery"
        image={gallaryBannerImg.src}
      />

      <div className="container mx-auto lg:py-10 py-7 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[280px]">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className={index === 0 || index === 4 ? "row-span-2" : ""}
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div
                className="relative overflow-hidden rounded-2xl cursor-pointer group h-full"
                onClick={() => openModal(index)}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={800}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {item.featured && hoveredCard !== item.id && (
                  <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium z-10">
                    Featured
                  </div>
                )}

                <div
                  className={`absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent transition-all duration-300 ${
                    hoveredCard === item.id
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                >
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-semibold mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-white/80 mb-4">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        View Image
                      </span>

                      <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

       {selectedImage && (
        <div
          className="fixed inset-0 z-9999999 bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <button
            className="absolute top-5 right-5 flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-white hover:bg-black transition-colors z-50 cursor-pointer"
            onClick={closeModal}
          >
            <X size={24} />
            <span className="text-sm font-medium">Close</span>
          </button>

          <div
            className="relative max-w-7xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 rounded-full bg-black/60 text-white p-3 hover:bg-black cursor-pointer"
              onClick={showPreviousImage}
            >
              <ChevronLeft size={28} />
            </button>

            <Image
              src={selectedImage.image}
              alt={selectedImage.title}
              width={2000}
              height={1500}
              priority
              className="max-h-[90vh] w-auto object-contain rounded-2xl shadow-2xl"
            />

            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 rounded-full bg-black/60 text-white p-3 hover:bg-black cursor-pointer"
              onClick={showNextImage}
            >
              <ChevronRight size={28} />
            </button>

            <h2 className="text-white text-xl lg:text-2xl font-semibold mt-5 text-center">
              {selectedImage.title}
            </h2>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;