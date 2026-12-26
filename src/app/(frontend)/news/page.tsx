
"use client";

import React, { useState } from "react";
import {
  Calendar,
  Clock,
  User,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import BannerHeader from "@/components/bannerHeader";
import newsImg from "../../../../public/assets/news/news3.jpg";
import { newsData } from "@/lib/news";
import Image from "next/image";
        
        
export default function NewsPage() {
  return (
    <div>
      {/* Banner */}
      <BannerHeader
        bannerTitle="News"
        image={newsImg.src}
      />

      <div className="container mx-auto lg:py-12 px-4">

        {/* Page Header */}
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-2 lg:mt-0 mt-5">
            All News
          </h1>

          <p className="text-gray-600 text-lg">
            Insights, stories, and inspiration for creative minds
          </p>
        </header>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

          {newsData.map((post) => (
            <BlogCard
              key={post.id}
              post={post}
            />
          ))}

        </div>
      </div>
    </div>
  );
}

// ==========================================
// Blog Card Component
// ==========================================

function BlogCard({
  post,
}: {
  post: (typeof newsData)[0];
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Convert description array into plain text
  const description = post.description
    .filter(
      (item) =>
        item.type === "paragraph" ||
        item.type === "answer"
    )
    .map((item) =>
      item.text.replace(/<[^>]*>/g, "")
    )
    .join(" ");

  return (
    <article
      className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer flex flex-col h-full"

      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >

      {/* News Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        <Image
          src={post.image}
          alt={post.title}
          width={500}
          height={300}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Category */}
        <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm z-10">
          {post.category}
        </div>

        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center pb-6 transition-opacity duration-300 ${
            isHovered
              ? "opacity-100"
              : "opacity-0"
          }`}
        >

          <Link
            href={`/news/${post.id}`}
            className="bg-white text-gray-900 px-6 py-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-105 duration-200 flex items-center gap-2"
            aria-label={`Read ${post.title}`}
          >
            Read More

            <ArrowRight className="w-4 h-4" />
          </Link>

        </div>
      </div>

      {/* News Content */}
      <div className="p-5 md:p-6 flex flex-col flex-grow">

        {/* News Title */}
        <Link href={`/news/${post.id}`}>

          <h3 className="text-base md:text-lg font-semibold mb-3 text-gray-900 line-clamp-2 group-hover:text-orange-600 transition-colors">
            {post.title}
          </h3>

        </Link>

        {/* News Description */}
        <p className="text-gray-600 mb-4 line-clamp-2 flex-grow">
          {description}
        </p>

        {/* News Information */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 pt-4 border-t border-gray-100">

          {/* Author */}
          <div className="flex items-center gap-1.5">

            <User className="w-4 h-4" />

            <span>
              {post.author}
            </span>

          </div>

          {/* Date */}
          <div className="flex items-center gap-1.5">

            <Calendar className="w-4 h-4" />

            <span>
              {post.date}
            </span>

          </div>

          {/* Read Time */}
          <div className="flex items-center gap-1.5">

            <Clock className="w-4 h-4" />

            <span>
              {post.readTime}
            </span>

          </div>

        </div>
      </div>

    </article>
  );
}
