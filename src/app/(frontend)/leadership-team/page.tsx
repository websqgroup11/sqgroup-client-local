"use client"
import BannerHeader from "@/components/bannerHeader";
import { TeamCard } from "@/components/teamCard";
import LeaderImg from '../../../../public/assets/leaders/leader.jpg'
import LeaderImg1 from '../../../../public/assets/leaders/Shohel-Ahmed.jpg'
import LeaderImg2 from '../../../../public/assets/leaders/A-Z-M-Monjurul-Quader.jpeg'
import LeaderImg3 from '../../../../public/assets/leaders/A-Z-M-Nurul-Quader.png'
import LeaderImg4 from '../../../../public/assets/leaders/Nafiza-Islam.png'
import LeaderImg5 from '../../../../public/assets/leaders/Mahbubor-Rahman.jpg'
import LeaderImg6 from '../../../../public/assets/leaders/Brig-Gen-Iqbal-Akter-Mia.jpeg'
import LeaderImg7 from '../../../../public/assets/leaders/Shahin-Neowaj.jpg'
import LeaderImg8 from '../../../../public/assets/leaders/Abdullah-AL-Masum.jpg'
import LeaderImg9 from '../../../../public/assets/leaders/Md-Ariful-Islam.jpg'
import LeaderImg10 from '../../../../public/assets/leaders/Sarwar-e-alam.png'
import LeaderImg11 from '../../../../public/assets/leaders/Sohas-Majumder.jpeg'
import LeaderImg12 from '../../../../public/assets/leaders/Mamunur-Rashid-Chowdhury.jpg'
import LeaderImg13 from '../../../../public/assets/leaders/Mohammad-Hoque.jpeg'
import LeaderImg14 from '../../../../public/assets/leaders/Fatema-moksud.jpeg'
import LeaderImg15 from '../../../../public/assets/leaders/Syed-Monzer-Mahmud.jpeg'
import LeaderImg16 from '../../../../public/assets/leaders/Md.-Rabiul-Hassan.jpeg'
import LeaderImg17 from '../../../../public/assets/leaders/Showkat-bhuian.jpeg'
import LeaderImg18 from '../../../../public/assets/leaders/Ahosanul-Kabir-Nizami.jpg'


export default function App() {
  const teamMembers = [
  {
    name: "Shohel Ahmed",
    role: "Managing Director",
    company: "Techno Electricals Ltd",
    image: LeaderImg1,
  },
  {
    name: "A Z M Monjurul Quader",
    role: "Chairman",
    company: "SQ Electricals Ltd",
    image: LeaderImg2,
  },
  {
    name: "A Z M Nurul Kader",
    role: "Additional Managing Director",
    company: "SQ Electricals Ltd",
    image: LeaderImg3,
  },
  {
    name: "Nafiza Islam",
    role: "Additional Managing Director",
    company: "Techno Electricals Ltd",
    image: LeaderImg4,
  },
  {
    name: "Mahbubor Rahman",
    role: "Managing Director - FCMA",
    company: "SQ Agriculture Ltd",
    image: LeaderImg5,
  },
  {
    name: "Brig Gen Iqbal Mian Retd",
    role: "Executive Director",
    company: "Papiro Ltd",
    image: LeaderImg6,
  },
  {
    name: "Shahin Newaj",
    role: "Executive Director",
    company: "TS Transformers Ltd",
    image: LeaderImg7,
  },
  {
    name: "Abdullah AL Masum",
    role: "Director - Head of Corporate Sales",
    company: "SQ Electricals Ltd",
    image: LeaderImg8,
  },
  {
    name: "MD Ariful Islam",
    role: "Director - Head of Trade Sales & Planning",
    company: "SQ Electricals Ltd",
    image:LeaderImg9,
  },
  {
    name: "Sarwar E Alam",
    role: "CFO - Tender & Project Business",
    company: "TS Transformers Ltd",
    image: LeaderImg10,
  },
  {
    name: "Sohas Majumder",
    role: "Director - Head of ERP & Business Applications",
    company: "SQ Electricals Ltd",
    image: LeaderImg11,
  },
  {
    name: "Mamunur Rashid Chowdhury",
    role: "Director - CFO - Consumer Business",
    company: "SQ Electricals Ltd",
    image:LeaderImg12,
  },
  {
    name: "Md. Rabiul Hassan",
    role: "General Manager",
    company: "Techno Electricals Ltd",
    image: LeaderImg16,
  },
  {
    name: "Fatema Mouksud",
    role: "Deputy General Manager",
    company: "TS Transformers Ltd",
    image: LeaderImg14,
  },
  {
    name: "Syed Monzer Mahmud",
    role: "Senior Assistant General Manager",
    company: "TS Transformers Ltd",
    image: LeaderImg15,
  },
  {
    name: "Mohammad Hoque",
    role: "Assistant General Manager",
    company: "TS Transformers Ltd",
    image: LeaderImg13,
  },
  {
    name: "Showkat Ali Bhuiyan",
    role: " HR - Senior Manager",
    company: "SQ Electricals Ltd",
    image: LeaderImg17,
  },
  {
    name: "Ahsanul Kabir",
    role: "Head Of HR - Factory",
    company: "SQ Electricals Ltd",
    image: LeaderImg18,
  },
];

  return (
    <div>
      <BannerHeader bannerTitle={'Leadership Team'} image={'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}></BannerHeader>
      <div className="max-w-7xl mx-auto lg:py-10 pb-10 pt-5 lg:px-30 px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <TeamCard key={index} member={member as any} />
          ))}
        </div>
      </div>
    </div>
  );
}