import AboutSqgroup from "@/components/aboutSqgroup";
import Categories from "@/components/categories";
import Counter from "@/components/counter";
import { FaqSection } from "@/components/faqSection";
import Gallary from "@/components/gallery";
import HeroSlider from "@/components/heroSection";
import Navbar from "@/components/navbar";
import News from "@/components/news";
import ProductForm from "@/components/productAdd";
import ProductSection from "@/components/productSection";
import Services from "@/components/services";
import TestimonialSection from "@/components/testimonial";
import UserFormMain from "@/components/userFormMain";
import Video from "@/components/lightsVideo";
import Image from "next/image";
import Clients from "@/components/clients";
import ExecutiveChairman from "@/components/factoryMovingImage";
import FactoryMovingImage from "@/components/factoryMovingImage";
import LaboratoryMovingImage from "@/components/laboratoryMovingImage";
import LightsVideo from "@/components/lightsVideo";
import VideoSection from "@/components/videoSection";
import Gallery from "@/components/gallery";

export default function Home() {
  return (
    <div className="saira-font opacity-90 text-whites">
      <main className="">
       <HeroSlider></HeroSlider>
       <Services></Services>
       <FactoryMovingImage></FactoryMovingImage>
       <LaboratoryMovingImage></LaboratoryMovingImage>
       <AboutSqgroup></AboutSqgroup>
       <Categories></Categories>
       <ProductSection></ProductSection>
       {/* <TestimonialSection></TestimonialSection> */}
       <Counter></Counter>
       <VideoSection></VideoSection>
       <FaqSection></FaqSection>
       <Clients></Clients>
       <Gallery></Gallery>
       <News></News>
      </main>
    </div>
  );
}
