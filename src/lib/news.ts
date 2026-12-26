
export interface NewsDescription {
  type: "paragraph" | "question" | "answer";
  text: string;
}

export interface NewsItem {
  id: number;
  title: string;
  description: NewsDescription[];
  category: string;
  date: string;
  readTime: string;
  views: number;
  author: string;
  image: string;
}


export const newsData: NewsItem[] = [

  {
  id: 1,
  title:
    "Honorable Prime Minister Visits SQ Solar Pavilion at Bangladesh Solar Expo 2026",

  description: [
    {
      type: "paragraph",
      text: "A Moment of Unique Pride — A Bright Conviction for a Green Bangladesh ☀️🌱",
    },
    {
      type: "paragraph",
      text: "It was an immense honor and privilege for SQ Group to welcome the Honorable Prime Minister of the Government of the People’s Republic of Bangladesh, Mr. Tarique Rahman, to the SQ Solar pavilion during the grand inauguration of the Bangladesh Solar Expo 2026, held at the Bangladesh-China Friendship Conference Center.",
    },
    {
      type: "paragraph",
      text: "At this special event, SQ Solar showcased its innovative renewable energy technologies, advanced solar pump systems, and modern clean energy solutions.",
    },
    {
      type: "paragraph",
      text: "These technologies reflect not only the expansion of an eco-friendly energy framework but also our firm commitment to extending sustainable electricity coverage to the country's remote areas and achieving self-reliance in the energy sector.",
    },
    {
      type: "paragraph",
      text: "This proud moment stands as a memorable milestone in SQ Solar’s journey. At the same time, it reinforces our sense of responsibility and dedication to working tirelessly toward making Bangladesh’s energy sector more modern, environmentally friendly, and sustainable.",
    },
    {
      type: "paragraph",
      text: "We firmly believe that the limitless power of the sun can be a primary source of tomorrow’s possibilities.",
    },
    {
      type: "paragraph",
      text: "Let us build a clean, green, and energy-independent Bangladesh powered by renewable energy. May the future of coming generations shine bright.",
    },
    {
      type: "paragraph",
      text: "SQ Solar — Powering a Sustainable Tomorrow, the Conviction of a Green Bangladesh.",
    },
  ],

  category: "Inspiration",
  date: "November 5, 2026",
  readTime: "3 min read",
  views: 0,
  author: "Super Admin",
  image: "/assets/news/News C-11.jpeg",
  },

{
  id: 2,
  title:
    "SQ Cables marks 15 years with expansion into high-voltage, submarine cable production",

  description: [
    {
      type: "paragraph",
      text: "SQ Group is a 64-year-old conglomerate that has grown alongside Bangladesh’s industrial and infrastructure development. Marking 15 years in the cable industry, SQ Cables is expanding into high-voltage and submarine cable manufacturing with the launch of operations at SQ Group's industrial park in the Mirsarai Special Economic Zone.",
    },
    {
      type: "paragraph",
      text: "Marking 15 years in the cable industry, SQ Cables is expanding into high-voltage and submarine cable manufacturing with the launch of operations at SQ Group's industrial park in the Mirsarai Special Economic Zone. </br> In an interview with <a href=\"https://www.tbsnews.net/interviews/sq-cables-marks-15-years-expansion-high-voltage-submarine-cable-production-1588111\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-blue-600 underline\">The Business Standard</a>'s Mizanur Rahman Yousuf, SQ Electricals Ltd Chairman AZM Monjurul Quader discussed the company's expansion plans.",
    },
    {
      type: "question",
      text: "After a long presence in Bangladesh's industrial landscape, how would you describe SQ Group's journey and its core identity today?",
    },
    {
      type: "answer",
      text: "SQ Group is a 64-year-old conglomerate that has grown alongside Bangladesh's industrial and infrastructure development. From the beginning, our focus has been on reliability, discipline, and long-term value creation.",
    },
    {
      type: "paragraph",
      text: "Today, we are the only group in the country producing and assembling all major electrical products under one umbrella, reflected in our slogan, \"Total Power Solution\".",
    },
    {
      type: "paragraph",
      text: "Our product philosophy, \"Safety & Quality\", guides our systems and culture.",
    },
    {
      type: "question",
      text: "SQ Electricals Ltd has recently commenced operations at its industrial park in Mirsarai. What does this development mean for the group?",
    },
    {
      type: "answer",
      text: "The Mirsarai industrial park is a major milestone for SQ Group. Commercial operations officially began on 1 January this year, and the facility is now fully operational.",
    },
    {
      type: "paragraph",
      text: "It brings advanced manufacturing, scale and efficiency into one industrial ecosystem.",
    },
    {
      type: "paragraph",
      text: "Initial production includes high-voltage cables of up to 33 kilovolts, low-voltage power cables and ocean submarine cables. We plan to progressively relocate and expand our other electrical product lines there.",
    },
    {
      type: "question",
      text: "Why did you choose cable manufacturing as the starting point for operations at the Mirsarai facility?",
    },
    {
      type: "answer",
      text: "Power cables are fundamental to national infrastructure, whether for power generation, transmission, industrial development, or urban expansion.",
    },
    {
      type: "paragraph",
      text: "As Bangladesh's demand for higher-capacity, safer and longer-lasting cables grows, we are starting with high- and low-voltage products. Quality, safety and technical precision remain central to our approach.",
    },
    {
      type: "question",
      text: "How does the Special Economic Zone location strengthen SQ Electricals' competitive position?",
    },
    {
      type: "answer",
      text: "Operating within the Special Economic Zone gives us access to world-class infrastructure, policy support and logistical advantages.",
    },
    {
      type: "paragraph",
      text: "It also lets us design factory layouts, utilities and compliance systems to international manufacturing standards, allowing us to serve domestic customers efficiently and prepare for future exports.",
    },
    {
      type: "question",
      text: "What is SQ Electricals' strategy in an increasingly competitive electrical manufacturing sector?",
    },
    {
      type: "answer",
      text: "Our strategy is rooted in discipline rather than short-term aggressiveness. We focus on process control, product consistency, and ethical business practices.",
    },
    {
      type: "paragraph",
      text: "We are building reliable systems, skilled manpower and technologically sound production lines before expanding. Once that foundation is secure, scale and market leadership can follow.",
    },
    {
      type: "question",
      text: "Innovation and sustainability are key themes in modern manufacturing. How are these reflected in your operations?",
    },
    {
      type: "answer",
      text: "Our production facilities are designed to optimise energy use and minimise waste while ensuring safety and compliance.",
    },
    {
      type: "paragraph",
      text: "We continue to invest in modern machinery, testing facilities and automation to improve reliability and workplace safety. For us, innovation must deliver measurable improvements in product performance and customer trust.",
    },
    {
      type: "question",
      text: "As chairman, what is your long-term vision for SQ Electricals Ltd?",
    },
    {
      type: "answer",
      text: "My long-term vision is to establish SQ Electricals as a benchmark for electrical manufacturing in Bangladesh and the wider region.",
    },
    {
      type: "paragraph",
      text: "The Mirsarai park will become an industrial hub integrating our major electrical product lines and supporting export-capable production. Ultimately, I want SQ Electricals to become a globally recognised brand associated with safety, quality and reliability.",
    },
    {
      type: "question",
      text: "What message would you like to convey to your customers, employees and business partners at this stage of the company's journey?",
    },
    {
      type: "answer",
      text: "To our customers, I assure you that SQ products will continue to prioritise safety and quality above all else.",
    },
    {
      type: "paragraph",
      text: "For employees, discipline, integrity and professionalism will remain central. We welcome long-term partnerships built on trust and transparency. SQ Group has grown over 64 years by staying true to its values, and that will not change.",
    },
  ],

  category: "Inspiration",
  date: "31 October, 2026",
  readTime: "6 min read",
  views: 1034,
  author: "Super Admin",
  image: "/assets/news/News C-10.webp",
},


  {
    id: 3,
    title:
      "MoU Signing Ceremony Between SQ Group with Haier Energy & LONGI Solar Technology Co. Ltd.",

    description: [
      {
        type: "paragraph",
        text: "Towards Sustainable Green Energy — SQ Group Steps into Renewable Energy & Solar Solutions ☀️🌱",
      },
      {
        type: "paragraph",
        text: "On 5 October 2026, a significant milestone was marked at the SQ Group Head Office in Banani, Dhaka, with the signing of Memorandums of Understanding (MoUs) between SQ Group, Haier Energy, and LONGi Solar Technology Co., Ltd.",
      },
      {
        type: "paragraph",
        text: "The ceremony was presided over by Mr. A Z M Monjurul Qader, Chairman, together with:",
      },
      {
        type: "paragraph",
        text: "Mr. Mahbubor Rahman, Managing Director, SQ Agriculture Ltd.",
      },
      {
        type: "paragraph",
        text: "Mr. Syed Monzer Mahmud, Senior Assistant General Manager, TS Transformers Ltd.",
      },
      {
        type: "paragraph",
        text: "Representatives from Haier Energy and LONGi Solar Technology Co., Ltd. included Mr. Meric Biao, Regional Sales Director; Mr. Abdul Fattah, Technical Sales Manager; Mr. M. M. Ahsan Huda, Senior Sales Manager – CASA & SEA; and Mr. Ashik Mahmud, Sales Manager – CASA & SEA.",
      },
      {
        type: "paragraph",
        text: "Through these strategic collaborations, SQ Group is taking an important step into the renewable energy sector, bringing sustainable solar solutions, advanced technology, and products and services aligned with the highest global standards to the Bangladesh market.",
      },
      {
        type: "paragraph",
        text: "This initiative reflects our broader vision of contributing to Bangladesh’s transition towards cleaner, greener and more sustainable energy, while expanding our capabilities in delivering Total Power Solutions.",
      },
      {
        type: "paragraph",
        text: "SQ Group remains committed to serving its customers with Safety, Quality, Innovation and Sustainability — powering today while building a greener tomorrow.",
      },
      {
        type: "paragraph",
        text: "SQ Group — Total Power Solutions for a Sustainable Future.",
      },
    ],

    category: "Inspiration",
    date: "May 8, 2026",
    readTime: "4 min read",
    views: 1034,
    author: "Super Admin",
    image: "/assets/news/News C-09.jpeg",
  },

  {
    id: 4,
    title:
      "মাননীয় প্রধানমন্ত্রী বিশ্ব বসতি দিবস ২০২৬ - বসতি মেলায় এসকিউ গ্রুপের স্টল পরিদর্শন করেন।",

    description: [
      {
        type: "paragraph",
        text: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের প্রধানমন্ত্রী জনাব তারেক রহমান গৃহায়ণ ও গণপূর্ত মন্ত্রণালয় আয়োজিত 'বিশ্ব বসতি দিবস ও বসতি মেলা ২০২৬'-এ এসকিউ ইলেকট্রিক্যালস লিঃ (এসকিউ গ্রুপ)-এর ৩১ নম্বর প্রদর্শনী স্টল পরিদর্শন করেন।",
      },
      {
        type: "paragraph",
        text: "তিনি এসকিউ গ্রুপের ঊর্ধ্বতন কর্মকর্তাদের সাথে কুশল বিনিময় করেন এবং স্টলে প্রদর্শিত বিভিন্ন পণ্যের গুণগত মান ও বৈশিষ্ট্য সম্পর্কে অবগত হন।",
      },
      {
        type: "paragraph",
        text: "এ সময় তার সাথে আরো উপস্থিত ছিলেন জনাব জাকারিয়া তাহের, মন্ত্রী, গৃহায়ন ও গণপূর্ত মন্ত্রণালয়।",
      },
      {
        type: "paragraph",
        text: "এছাড়াও অন্যান্য সরকারি ও বেসরকারি ঊর্ধ্বতন কর্মকর্তাবৃন্দ।",
      },
    ],
    category: "Inspiration",
    date: "May 8, 2026",
    readTime: "4 min read",
    views: 1034,
    author: "Super Admin",
    image: "/assets/news/News C-08.jpeg",
  },

  {
    id: 5,
    title:
      "SQ Lights Launches Eco-Friendly Emergency LED Bulbs to Combat Power Outages",

    description: [
      {
        type: "paragraph",
        text: "SQ Lights has officially launched its new series of modern and eco-friendly emergency LED bulbs, designed to offer reliable lighting during power outages.",
      },
      {
        type: "paragraph",
        text: "Built under the company's core promise of 'Speaks Safety & Quality', the new emergency light delivers up to 90% energy savings by reducing power consumption down to 1W while maintaining bright illumination equivalent to standard 10W output.",
      },
      {
        type: "paragraph",
        text: "Compatible with both B22 and E27 socket types, this long-lasting bulb provides an efficient, sustainable, and hassle-free backup solution for households and businesses alike.",
      },
    ],
    category: "Productivity",
    date: "May 20, 2026",
    readTime: "5 min read",
    views: 123,
    author: "Admin",
    image: "/assets/news/News C-07.jpeg",
  },

  {
    id: 6,
    title:
      "SQ Cables Unveils 101% Conductivity Tested Fire-Resistant Skin Coated Cables",

    description: [
      {
        type: "paragraph",
        text: "SQ Cables has highlighted its premium Skin Coated Flame Retardant (FR) Cables, engineered to deliver top-tier electrical safety and performance.",
      },
      {
        type: "paragraph",
        text: "Operating under the slogan Speaks Safety & Quality, SQ Cables designed these wires to remain protected even when exposed to fire.",
      },
      {
        type: "paragraph",
        text: "Tested to ensure 101% conductivity, the cables minimize power loss while offering high thermal resistance, making them a reliable choice for commercial, industrial, and residential wiring.",
      },
    ],
    category: "Productivity",
    date: "May 18, 2026",
    readTime: "8 min read",
    views: 323,
    author: "Super Admin",
    image: "/assets/news/News C-01.jpeg",
  },

  {
    id: 7,
    title:
      "SQ Circuit Breaker Introduces Reliable Home Protection Solutions",

    description: [
      {
        type: "paragraph",
        text: "SQ Circuit Breaker, operating under the core promise Speaks 'Safety & Quality,' has highlighted its range of Miniature Circuit Breakers (MCBs) designed to protect residential and commercial properties against electrical overloads and short circuits.",
      },
      {
        type: "paragraph",
        text: "Featuring high breaking capacities (6000A) and compliance with international standard IEC60898, SQ Circuit Breakers offer uncompromising electrical safety.",
      },
      {
        type: "paragraph",
        text: "They automatically trip during dangerous fault currents, keeping homes safe from electrical fires and appliance damage.",
      },
    ],
    category: "Productivity",
    date: "May 15, 2026",
    readTime: "6 min read",
    views: 423,
    author: "Admin",
    image: "/assets/news/News C-02.jpeg",
  },

  {
    id: 8,
    title:
      "SQ Capacitor Highlights High-Performance Motor & Fan Capacitors",

    description: [
      {
        type: "paragraph",
        text: "SQ Capacitor, operating under the brand motto Speaks Safety & Quality, has showcased its range of high-performance AC capacitors engineered for ceiling fans, motors, and household electrical appliances.",
      },
      {
        type: "paragraph",
        text: "Designed to deliver long-lasting stability and smooth power output, SQ Capacitors feature high thermal resistance (up to 70∘ C) and precision capacitance tolerances (2.5μF and 3.5μF at 350–450VAC).",
      },
      {
        type: "paragraph",
        text: "Built to withstand power fluctuations, these components ensure optimal motor efficiency and extended appliance life.",
      },
    ],
    category: "Culture",
    date: "May 12, 2026",
    readTime: "7 min read",
    views: 523,
    author: "Super Admin",
    image: "/assets/news/News C-03.jpeg",
  },

  {
    id: 9,
    title:
      "SQ Switch Socket Unveils Premium 'SQ Stone Series' Modular Electrical Fittings",

    description: [
      {
        type: "paragraph",
        text: "SQ Switch Socket, operating under the brand motto 'Speaks Safety & Quality,' has launched its premium modular switch and socket line, the SQ Stone Series.",
      },
      {
        type: "paragraph",
        text: "Combining sophisticated stone-textured design accents with robust safety engineering, the SQ Stone Series offers a comprehensive lineup including multi-gang switches, universal power sockets, indicator switches, data connections, and high-power outlets.",
      },
      {
        type: "paragraph",
        text: "Built with fire-retardant materials and high-durability internal contacts, the series delivers both modern aesthetic elegance and reliable safety for contemporary homes and commercial spaces.",
      },
    ],
    category: "Productivity",
    date: "May 10, 2026",
    readTime: "5 min read",
    views: 223,
    author: "Admin",
    image: "/assets/news/News C-04.jpeg",
  },

  {
    id: 10,
    title:
      "SQ Switch Socket Unveils Elegant 'SQ Ivory Series' Modular Electrical Fittings",

    description: [
      {
        type: "paragraph",
        text: "SQ Switch Socket, operating under the brand tagline 'Speaks Safety & Quality,' has introduced its premium modular switch line, the SQ Ivory Series.",
      },
      {
        type: "paragraph",
        text: "Featuring a refined ivory-white textured finish accented with metallic corner highlights, the SQ Ivory Series includes integrated switch and fan regulator modules designed for modern home interiors.",
      },
      {
        type: "paragraph",
        text: "Engineered with flame-retardant casing, durable internal contacts, and smooth mechanical operation, the series seamlessly combines luxury interior aesthetics with reliable electrical safety.",
      },
    ],
    category: "Inspiration",
    date: "May 8, 2026",
    readTime: "4 min read",
    views: 723,
    author: "HR",
    image: "/assets/news/News C-05.jpeg",
  },
];


export const getNewsById = (
  id: number
): NewsItem | undefined => {
  return newsData.find((item) => item.id === id);
};


export const getRelatedNews = (
  currentId: number,
  limit: number = 4
): NewsItem[] => {
  return newsData
    .filter((item) => item.id !== currentId)
    .slice(0, limit);
};
