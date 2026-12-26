import {
  Sprout,
  Tractor,
  Wheat,
  Fish,
  PackageCheck,
  Leaf,
} from "lucide-react";
import agricultureImg from '../../public/assets/business-units/agricultural/agricultureLeaf2.webp'

const features = [
  {
    icon: Tractor,
    title: "Accelerate Mechanisation",
    desc: "Expand access to agricultural machinery while strengthening service, spare parts and financing.",
  },
  {
    icon: Wheat,
    title: "Strengthen Crop Productivity",
    desc: "Grow quality seed, fertilizer, micronutrient and crop-protection businesses supported by better agronomic knowledge.",
  },
  {
    icon: Fish,
    title: "Expand Animal & Aquaculture Solutions",
    desc: "Develop deeper nutrition, healthcare and technical-support relationships with livestock and fisheries farmers.",
  },
  {
    icon: PackageCheck,
    title: "Build Farm-to-Market Capability",
    desc: "Expand contract farming, post-harvest management, treatment, grading and packaging.",
  },
  {
    icon: Leaf,
    title: "Advance Sustainable Agriculture",
    desc: "Promote soil health, responsible input use, efficient farming practices and technologies that improve productivity while protecting natural resources.",
  },
];



export default function AgricultureGrowth() {
  return (
    <div className="min-h-screen bg-[#f2f1e8] flex items-center justify-center px-4 lg:py-16 pb-16 pt-0">
      <div className="w-full container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative flex items-center justify-center h-[200px] lg:h-[580px] top-0">
          <div
            className="
              absolute
              lg:w-[72%]
              w-[40%]
              lg:h-[88%]
              h-[40%]
              lg:-bottom-20
              -bottom-2
              lg:left-[25%]
              left-[30%]
              bg-[#1a4a2e]
              rounded-tl-full
              rounded-br-full
              lg:rotate-40
              rotate-10
              z-[0]
            "
          />
          <div
            className="
              absolute
              lg:w-[70%]
              w-[35%]
              lg:h-[50%]
              h-[60%]
              lg:bottom-[18%]
              bottom-[10%]
              lg:-left-15
              left-2
              bg-[#a8d835]
              rounded-tl-full
              rounded-br-full
              -rotate-50
              z-[2]
            "
          />
          <img
            src={agricultureImg.src}
            alt="Farmer standing in green agricultural field"
            className="
              absolute
              object-cover
              object-top
              lg:w-[80%]
              w-[50%]
              lg:h-[90%]
              h-[70%]
              bottom-0
              left-[14%]
              z-[3]
              rounded-tl-full
              rounded-br-full
            "
          />
        </div>
        <div className="flex flex-col gap-6">

          <div className="flex items-center gap-2">
            <Sprout
              size={18}
              className="text-[#5a9e2f]"
              strokeWidth={2.5}
            />

            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5a9e2f]">
              Our Growth Strategy
            </span>
          </div>

          <h2
            className="
              text-[2.4rem]
              lg:text-[2.8rem]
              font-bold
              leading-tight
              text-[#0d2b1a]
              font-serif
            "
          >
            Building Bangladesh&apos;s Next Generation Agricultural Business
          </h2>

          <p className="text-sm leading-relaxed text-[#4a5a44]">
            The next phase of SQ Agriculture&apos;s development will focus on
            five strategic priorities to advance productivity, sustainability,
            and market reach across Bangladesh.
          </p>

          <div className="flex flex-col gap-5 mt-2">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-4"
              >
                <div
                  className="
                    shrink-0
                    flex
                    items-center
                    justify-center
                    w-12
                    h-12
                    rounded-full
                    bg-[#c8e86a]
                  "
                >
                  <Icon
                    size={20}
                    className="text-[#1a4a2e]"
                    strokeWidth={2}
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-base leading-snug mb-0.5 text-[#0d2b1a]">
                    {title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#4a5a44]">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}