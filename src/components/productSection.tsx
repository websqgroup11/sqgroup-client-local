"use client"
import { Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import productImg1 from '../../public/assets/products/En Series-01.png';
import productImg2 from '../../public/assets/products/C F L-01.png';
import productImg3 from '../../public/assets/products/Ivory series-01.png';
import productImg4 from '../../public/assets/products/M-Series-08.png';
import productImg5 from '../../public/assets/products/light.png';
import productImg6 from '../../public/assets/products/Flood Light TJC-200.png';
import productImg7 from '../../public/assets/products/S-B.png';
import productImg8 from '../../public/assets/products/trans.png';
import productImg9 from '../../public/assets/products/giant_61140.jpg.jpeg';
import productImg10 from '../../public/assets/products/mm.jpg';
import productImg11 from '../../public/assets/products/Product-02.jpg';
import productImg12 from '../../public/assets/products/Product-04.jpg';
import productImg13 from '../../public/assets/products/Product-10.jpg';
import productImg14 from '../../public/assets/products/Product-14.jpg';
import productImg15 from '../../public/assets/products/Product-09.jpg';
import productImg16 from '../../public/assets/products/Product-08.jpg';
import Link from 'next/link';

const products = [
  {
    "id": 1,
    "image": productImg1,
    "name": "SQ Engineer Series",
    "title": "Premium Electrical Switches"
  },
  {
    "id": 2,
    "image": productImg2,
    "name": "SQ Circuit Breaker",
    "title": "Advanced Circuit Protection"
  },
  {
    "id": 3,
    "image": productImg3,
    "name": "SQ Ivory Series",
    "title": "Elegant Wall Switches"
  },
  {
    "id": 4,
    "image": productImg4,
    "name": "SQ Mistry Series",
    "title": "Modern Modular Switches"
  },
  {
    "id": 5,
    "image": productImg5,
    "name": "LED Smart Capsule Light",
    "title": "Energy Efficient LED Lighting"
  },
  {
    "id": 6,
    "image": productImg6,
    "name": "SQ Apple Flood Lights",
    "title": "High-Performance Outdoor Lighting"
  },
  {
    "id": 7,
    "image": productImg7,
    "name": "Stone Series",
    "title": "Premium Textured Switches"
  },
  {
    "id": 8,
    "image": productImg8,
    "name": "TS Transformers",
    "title": "Industrial Voltage Regulation"
  },
  {
    "id": 9,
    "image": productImg9,
    "name": "Distribution Transformer",
    "title": "Heavy-Duty Power Distribution"
  },
  {
    "id": 10,
    "image": productImg10,
    "name": "Techno Meter",
    "title": "Digital Energy Meters"
  },
  {
    "id": 11,
    "image": productImg11,
    "name": "Power Transformer",
    "title": "Reliable Voltage Distribution"
  },
  {
    "id": 12,
    "image": productImg12,
    "name": "Single Phase Transformer ( 5 KVA to 167.5 KVA )",
    "title": "Potential Transformer Protection"
  },
  {
    "id": 13,
    "image": productImg13,
    "name": "Control Panel",
    "title": "Industrial Power Control Center"
  },
  {
    "id": 14,
    "image": productImg14,
    "name": "Potential Transformer",
    "title": "Electrical Safety Earthing System"
  },
  {
    "id": 15,
    "image": productImg15,
    "name": "33 KV Control Panel",
    "title": "Power Factor Optimization Panel"
  },
  {
    "id": 16,
    "image": productImg16,
    "name": "Substation Diagram / Layout System",
    "title": "Complete Substation Solutions"
  }
];

function ProductCard({ product }: { product: typeof products[0] }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm ">

      <div className="lg:p-4 p-3">
        <Image
          src={product.image}
          alt={product.name}
          className="w-full lg:h-56 h-20 object-fill mb-4 hover:scale-105 duration-200"
        />

        <div className="mb-2">
          <h5 className="text-sm lg:text-base text-orange-500 line-clamp-1 h-10 lg:h-6 overflow-hidden mb-2">
            {product.name}
          </h5>
          <div className='mb-4 text-gray-700'>
            <h5>{product.title}</h5>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href="/price"
            className="flex-1 bg-btnPrimary text-white font-bold lg:py-2 py-1 lg:px-4 px-2 rounded flex items-center justify-center gap-2 hover:scale-105 duration-100 cursor-pointer">
            <span className='text-xs lg:text-base'>Product Price</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ProductSection() {
  return (
    <div className="bg-secondary lg:px-8 px-4 lg:py-20 py-10">
      <div className="container mx-auto">
        <h2 className="lg:text-3xl text-2xl font-bold mb-7 flex items-center gap-2">
          <span className="text-red-600">|</span>
          <span>View our popular products</span>
        
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6 gap-2">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}