"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Button } from "./ui/button";

export default function CompanyAbout() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 1024); // lg breakpoint
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const leftInView = useInView(leftRef, {
    once: true,
    amount: 0.3,
  });

  const rightInView = useInView(rightRef, {
    once: true,
    amount: 0.3,
  });

  return (
    <section className="bg-secondary w-full flex items-center justify-center lg:py-20 py-3 px-6">
      <div className="lg:container w-full mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          ref={leftRef}
          initial={mounted && isDesktop ? { opacity: 0, x: -100 } : false}
          animate={
            mounted && isDesktop
              ? leftInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -100 }
              : { opacity: 1, x: 0 }
          }
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative lg:h-[600px] h-[450px]"
        >
          <div className="absolute -left-12 top-0 z-10">
            <div
              className="lg:w-32 lg:h-32 w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 transform rotate-45 origin-center shadow-2xl opacity-10"
              style={{
                clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
              }}
            ></div>
          </div>

          <motion.div
            initial={mounted && isDesktop ? { opacity: 0, y: 20 } : false}
            animate={
              mounted && isDesktop
                ? rightInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-orange-500 font-semibold tracking-wider text-sm lg:text-xl mb-4 relative">
              ·: ABOUT OUR GROUP :·
            </p>

            <h2 className="text-2xl lg:text-6xl font-bold leading-tight mb-6">
              Advancing Power. Empowering Agriculture. Enriching Lives.
            </h2>
          </motion.div>

          <motion.div
            initial={mounted && isDesktop ? { scale: 0.8, opacity: 0 } : false}
            animate={
              mounted && isDesktop
                ? leftInView
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.8, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute bottom-12 left-0 w-[280px] h-[220px] overflow-hidden shadow-xl border-8 border-white z-30 rounded-full"
          >
            <img
              src="https://images.unsplash.com/photo-1758691736843-90f58dce465e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHRlYW0lMjBjb2xsYWJvcmF0aW9uJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3OTE2NzM1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Creative team collaboration"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="absolute bottom-20 right-0 z-0">
            <svg width="180" height="180" viewBox="0 0 180 180">
              <circle
                cx="90"
                cy="90"
                r="70"
                fill="none"
                stroke="#f97316"
                strokeWidth="1"
                opacity="0.2"
              />
              <circle
                cx="90"
                cy="90"
                r="50"
                fill="none"
                stroke="#f97316"
                strokeWidth="1"
                opacity="0.3"
              />
              <circle
                cx="90"
                cy="90"
                r="30"
                fill="none"
                stroke="#f97316"
                strokeWidth="1"
                opacity="0.4"
              />
            </svg>
          </div>
        </motion.div>

        <motion.div
          ref={rightRef}
          initial={mounted && isDesktop ? { opacity: 0, x: 100 } : false}
          animate={
            mounted && isDesktop
              ? rightInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 20 }
              : { opacity: 1, x: 0 }
          }
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
         

          <motion.p
            initial={mounted && isDesktop ? { opacity: 0, y: 20 } : false}
            animate={
              mounted && isDesktop
                ? rightInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-gray-600 leading-relaxed text-lg"
          >
            SQ Group is a diversified business conglomerate with a strong presence across electrical products, agricultural products, healthcare, renewable energy, packaging, manufacturing, engineering, power solutions, and technology-driven industries. <br /> <br />

    Recognized as a market leader in electrical and agricultural sectors, the Group has built its reputation on a foundation of quality, reliability, innovation, and long-term commitment to excellence. Through continuous investment in advanced manufacturing, modern technology, skilled human resources, and sustainable business practices, SQ Group continues to contribute significantly to industrial and economic development.

    With a forward-looking vision and a commitment to international standards, the Group operates with a strong focus on customer satisfaction, product quality, operational efficiency, and responsible business practices. <br /> <br /> Its diversified operations are designed to support the evolving needs of consumers, industries, infrastructure development, and future generations.

    SQ Group’s modern manufacturing facilities, engineering capabilities, and nationwide business network reflect its ambition to become a globally respected industrial organization from Bangladesh.

    Driven by integrity, innovation, and sustainability, SQ Group continues to expand its footprint across domestic and international markets while remaining committed to delivering trusted products and solutions that empower industries and enrich lives.
          </motion.p>

          <motion.div
            initial={mounted && isDesktop ? { opacity: 0, scale: 0.9 } : false}
            animate={
              mounted && isDesktop
                ? rightInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.9 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.6, delay: 0.9 }}
          >
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
