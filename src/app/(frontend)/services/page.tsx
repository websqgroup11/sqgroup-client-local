import BannerHeader from "@/components/bannerHeader"
import servicesImage from "../../../../public/assets/services/services.jpg"
import servicesImgage1 from "../../../../public/assets/services/services1.jpg"

const features = [
  {
    num: "01",
    title: "Lowest Price Policy",
    desc: "We are committed to offering competitive prices on all our products, ensuring you receive the best value without compromising on quality.",
  },
  {
    num: "02",
    title: "Free Delivery",
    desc: "Enjoy free delivery on eligible orders, with fast and reliable shipping to your preferred location.",
  },
  {
    num: "03",
    title: "Consultancy Support",
    desc: "Our experienced technical team provides expert guidance to help you select the right products and solutions for your specific requirements.",
  },
  {
    num: "04",
    title: "Easy In-store Returns",
    desc: "Shop with confidence. If needed, you can conveniently return or exchange eligible products at our authorized stores, subject to our return policy.",
  },
]

export default function page() {
  return (
    <div>
        <BannerHeader bannerTitle="Services" image={servicesImgage1.src}></BannerHeader>
        <div className=" bg-white flex items-center justify-center px-6 py-16">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-8">
            <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-orange-500 mb-4">
                Trusted SQ Group Service
                </p>
                <h1 className="text-4xl lg:text-5xl font-bold leading-tight text-gray-900">
                Intuitive For <span className="text-orange-500">SQ Group</span>{" "}
                <span className="text-gray-900">Solution</span>
                </h1>
            </div>

            <div className="relative rounded-2xl overflow-hidden w-full aspect-[4/3]">
                <img
                src={servicesImage.src}
                alt="Team working on web solutions"
                className="w-full h-full object-cover"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full border-[12px] border-orange-400 opacity-30 pointer-events-none" />
            </div>
            </div>

            <div className="flex flex-col divide-y divide-gray-100">
            {features.map((f) => (
                <div key={f.num} className="flex gap-6 py-8 group">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center">
                    <span className="text-xs font-bold text-orange-500 leading-none">{f.num}</span>
                </div>

                <div className="flex flex-col gap-2">
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-orange-500 transition-colors duration-200">
                    {f.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
                </div>
            ))}
            </div>

        </div>
        </div>
    </div>
  )
}
