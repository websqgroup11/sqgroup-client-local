"use client"

import Link from 'next/link';
import GallarySection from './gallerySection';
import GallerySection from './gallerySection';

export default function Gallery() {


  return (
    <div className="bg-white lg:p-8 px-4">
      <div className="container mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Company Gallery</h1>
          <p className="text-xl text-gray-600">Company at a glance</p>
        </div>
        <div>
          <GallerySection></GallerySection>
        </div>
        <div className="mt-10 w-[150px] mx-auto">
          <Link href={'/gallery'}><h5 className='bg-btnPrimary text-white px-8 py-3 rounded-full font-medium hover:bg-btnSecondary transition-all duration-300 cursor-pointer shadow-lg hover:scale-105'>Show More</h5>
          </Link>
        </div>
      </div>
    </div>
  );
}