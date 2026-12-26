"use client"
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import newsImage1 from '../../public/assets/news/News C-07.jpeg'
import newsImage2 from '../../public/assets/news/News C-01.jpeg'
import newsImage3 from '../../public/assets/news/News C-02.jpeg'
import newsImage4 from '../../public/assets/news/News C-03.jpeg'
import newsImage5 from '../../public/assets/news/News C-04.jpeg'
import newsImage6 from '../../public/assets/news/News C-08.jpeg'


const blogPosts = [
    {
  id: 1,
  title:"Honorable Prime Minister Visits SQ Solar Pavilion at Bangladesh Solar Expo 2026",
  description: "A moment of unique pride. A bright conviction for a green Bangladesh.It was an immense honor and privilege for us to welcome the Honorable Prime Minister of the Government of the People’s Republic of Bangladesh, Mr. Tarique Rahman, to the SQ Solar pavilion during the grand inauguration of the ‘Bangladesh Solar Expo 2026’, held at the Bangladesh-China Friendship Conference Center.At this special event, we showcased our innovative renewable energy technologies, advanced solar pump systems, and modern clean energy solutions. These technologies reflect not only the expansion of an eco-friendly energy framework, but also our firm commitment to extending sustainable electricity coverage to the country’s remote areas and achieving self-reliance in the energy sector.This proud moment stands as a memorable milestone in SQ Solar’s journey. At the same time, it reinforces our sense of responsibility and dedication to work tirelessly toward making Bangladesh’s energy sector more modern, environmentally friendly, and sustainable. We firmly believe that the limitless power of the sun can be a primary source for tomorrow's possibilities. Let us build a clean, green, and energy-independent Bangladesh powered by renewable energy. May the future of coming generations shine bright. SQ Solar – Powering a Sustainable Tomorrow, the Conviction of a Green Bangladesh.",
  category: "Inspiration",
  date: "November 5, 2026",
  readTime: "3 min read",
  views: 0,
  author: "Super Admin",
  image: "/assets/news/News C-11.jpeg",
  },

  {
    id: 2,
    title: "SQ Cables marks 15 years with expansion into high-voltage, submarine cable production",
    description: "SQ Group is a 64-year-old conglomerate that has grown alongside Bangladesh’s industrial and infrastructure development.Marking 15 years in the cable industry, SQ Cables is expanding into high-voltage and submarine cable manufacturing with the launch of operations at SQ Group's industrial park in the Mirsarai Special Economic Zone.In an interview with The Business Standard's Mizanur Rahman Yousuf, SQ Electricals Ltd Chairman AZM Monjurul Quader discussed the company's expansion plans.Q: After a long presence in Bangladesh's industrial landscape, how would you describe SQ Group's journey and its core identity today?AZM Monjurul Quader: SQ Group is a 64-year-old conglomerate that has grown alongside Bangladesh's industrial and infrastructure development. From the beginning, our focus has been on reliability, discipline, and long-term value creation. Today, we are the only group in the country producing and assembling all major electrical products under one umbrella, reflected in our slogan, 'Total Power Solution'. Our product philosophy, 'Safety & Quality', guides our systems and culture.Q: SQ Electricals Ltd has recently commenced operations at its industrial park in Mirsarai. What does this development mean for the group?AZM Monjurul Quader: The Mirsarai industrial park is a major milestone for SQ Group. Commercial operations officially began on 1 January this year, and the facility is now fully operational.It brings advanced manufacturing, scale and efficiency into one industrial ecosystem. Initial production includes high-voltage cables of up to 33 kilovolts, low-voltage power cables and ocean submarine cables. We plan to progressively relocate and expand our other electrical product lines there.Q: Why did you choose cable manufacturing as the starting point for operations at the Mirsarai facility?AZM Monjurul Quader: Power cables are fundamental to national infrastructure, whether for power generation, transmission, industrial development, or urban expansion.As Bangladesh's demand for higher-capacity, safer and longer-lasting cables grows, we are starting with high- and low-voltage products. Quality, safety and technical precision remain central to our approach.Q: How does the Special Economic Zone location strengthen SQ Electricals' competitive position?AZM Monjurul Quader: Operating within the Special Economic Zone gives us access to world-class infrastructure, policy support and logistical advantages.It also lets us design factory layouts, utilities and compliance systems to international manufacturing standards, allowing us to serve domestic customers efficiently and prepare for future exports.Q: What is SQ Electricals' strategy in an increasingly competitive electrical manufacturing sector?AZM Monjurul Quader: Our strategy is rooted in discipline rather than short-term aggressiveness. We focus on process control, product consistency, and ethical business practices.We are building reliable systems, skilled manpower and technologically sound production lines before expanding. Once that foundation is secure, scale and market leadership can follow.Q: Innovation and sustainability are key themes in modern manufacturing. How are these reflected in your operations?AZM Monjurul Quader: Our production facilities are designed to optimise energy use and minimise waste while ensuring safety and compliance.We continue to invest in modern machinery, testing facilities and automation to improve reliability and workplace safety. For us, innovation must deliver measurable improvements in product performance and customer trust.Q: As chairman, what is your long-term vision for SQ Electricals Ltd?AZM Monjurul Quader: My long-term vision is to establish SQ Electricals as a benchmark for electrical manufacturing in Bangladesh and the wider region.The Mirsarai park will become an industrial hub integrating our major electrical product lines and supporting export-capable production. Ultimately, I want SQ Electricals to become a globally recognised brand associated with safety, quality and reliability.Q: What message would you like to convey to your customers, employees and business partners at this stage of the company's journey?AZM Monjurul Quader:To our customers: I assure you that SQ products will continue to prioritise safety and quality above all else.For employees: Discipline, integrity and professionalism will remain central.We welcome long-term partnerships built on trust and transparency. SQ Group has grown over 64 years by staying true to its values, and that will not change.",
    category: "Inspiration",
    date: "31 October, 2026",
    readTime: "6 min read",
    views: 1034,
    author: "Super Admin",
    image: "/assets/news/News C-10.webp"
  },
  {
    id: 3,
    title: "MoU Signing Ceremony Between SQ Group with Haier Energy & LONGI Solar Technology Co. Ltd.",
    description: "Towards Sustainable Green Energy — SQ Group Steps into Renewable Energy & Solar Solutions ☀️🌱 On 5 October 2026, a significant milestone was marked at the SQ Group Head Office in Banani, Dhaka, with the signing of Memorandums of Understanding (MoUs) between SQ Group, Haier Energy, and LONGi Solar Technology Co., Ltd. The ceremony was presided over by Mr. A Z M Monjurul Qader, Chairman, together with: * Mr. Mahbubor Rahman, Managing Director, SQ Agriculture Ltd. *  * Mr. Syed Monzer Mahmud, Senior Assistant General Manager, TS Transformers Ltd. Representatives from Haier Energy and LONGi Solar Technology Co., Ltd. included Mr. Meric Biao, Regional Sales Director; Mr. Abdul Fattah, Technical Sales Manager; Mr. M. M. Ahsan Huda, Senior Sales Manager – CASA & SEA; and Mr. Ashik Mahmud, Sales Manager – CASA & SEA. Through these strategic collaborations, SQ Group is taking an important step into the renewable energy sector, bringing sustainable solar solutions, advanced technology, and products and services aligned with the highest global standards to the Bangladesh market. This initiative reflects our broader vision of contributing to Bangladesh’s transition towards cleaner, greener and more sustainable energy, while expanding our capabilities in delivering Total Power Solutions. SQ Group remains committed to serving its customers with Safety, Quality, Innovation and Sustainability — powering today while building a greener tomorrow. SQ Group — Total Power Solutions for a Sustainable Future.",
    category: "Inspiration",
    date: "May 8, 2026",
    readTime: "4 min read",
    views: 1034,
    author: "Super Admin",
    image: "/assets/news/News C-09.jpeg"
  },
  {
    id: 4,
    title: "মাননীয় প্রধানমন্ত্রী বিশ্ব বসতি দিবস ২০২৬ - বসতি মেলায় এসকিউ গ্রুপের স্টল পরিদর্শন করেন।",
    description: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের প্রধানমন্ত্রী জনাব তারেক রহমান গৃহায়ণ ও গণপূর্ত মন্ত্রণালয় আয়োজিত 'বিশ্ব বসতি দিবস ও বসতি মেলা ২০২৬'-এ এসকিউ ইলেকট্রিক্যালস লিঃ (এসকিউ গ্রুপ)-এর ৩১ নম্বর প্রদর্শনী স্টল পরিদর্শন করেন। তিনি এসকিউ গ্রুপের ঊর্ধ্বতন কর্মকর্তাদের সাথে কুশল বিনিময় করেন এবং স্টলে প্রদর্শিত বিভিন্ন পণ্যের গুণগত মান ও বৈশিষ্ট্য সম্পর্কে অবগত হন। এ সময় তার সাথে আরো উপস্থিত ছিলেন জনাব জাকারিয়া তাহের, মন্ত্রী, গৃহায়ন ও গণপূর্ত মন্ত্রণালয়। এছাড়াও অন্যান্য সরকারি ও বেসরকারি ঊর্ধ্বতন কর্মকর্তাবৃন্দ।.",
    category: "Inspiration",
    date: "May 8, 2026",
    readTime: "4 min read",
    views: 1034,
    author: "Super Admin",
    image: newsImage6.src
  },
  {
    id: 5,
    title: "SQ Lights Launches Eco-Friendly Emergency LED Bulbs to Combat Power Outages",
    description: "SQ Lights has officially launched its new series of modern and eco-friendly emergency LED bulbs, designed to offer reliable lighting during power outages. Built under the company’s core promise of 'Speaks Safety & Quality', the new emergency light delivers up to 90% energy savings by reducing power consumption down to 1W while maintaining bright illumination equivalent to standard 10W output. Compatible with both B22 and E27 socket types, this long-lasting bulb provides an efficient, sustainable, and hassle-free backup solution for households and businesses alike.",
    category: "Productivity",
    date: "May 20, 2026",
    readTime: "5 min read",
    author: "Admin",
    image: newsImage1.src
  },
  {
    id: 6,
    title: "SQ Cables Unveils 101% Conductivity Tested Fire-Resistant Skin Coated Cables",
    description: "SQ Cables has highlighted its premium Skin Coated Flame Retardant (FR) Cables, engineered to deliver top-tier electrical safety and performance. Operating under the slogan Speaks Safety & Quality, SQ Cables designed these wires to remain protected even when exposed to fire. Tested to ensure 101% conductivity, the cables minimize power loss while offering high thermal resistance, making them a reliable choice for commercial, industrial, and residential wiring.",
    category: "Productivity",
    date: "May 18, 2026",
    readTime: "8 min read",
    author: "Admin",
    image: newsImage2.src
  },
];

function BlogCard({ post }: { post: typeof blogPosts[0] }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm z-10">
          {post.category}
        </div>

        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center pb-6 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Link href={`/news/${post.id}`}
            className="bg-white text-gray-900 px-6 py-2 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-105 duration-200 flex items-center gap-2"
            aria-label="Read article"
          >
            Read More
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="p-5 md:p-6 flex flex-col flex-grow">
        <Link href={`/news/${post.id}`}>
          <h3 className="text-base md:text-lg mb-3 text-gray-900 line-clamp-2 group-hover:text-orange-600 transition-colors font-semibold">
          {post.title}
        </h3>
        </Link>

        <p className="text-gray-600 mb-4 line-clamp-2 flex-grow">
          {post.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5">
            <User className="w-4 h-4" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>{post.readTime}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function News() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Latest News</h1>
          <p className="text-gray-600 text-lg">Insights, stories, and inspiration for creative minds</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
        <div className="mt-10 w-[150px] mx-auto">
          <Link href={'/news'}><h5 className='bg-btnPrimary text-white px-8 py-3 rounded-full font-medium hover:bg-btnSecondary transition-all duration-300 cursor-pointer shadow-lg hover:scale-105'>Show More</h5>
          </Link>
        </div>
      </div>
    </div>
  );
}