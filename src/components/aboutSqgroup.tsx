"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Button } from "./ui/button";
import Link from "next/link";
import agricultureMiniImg from '../../public/assets/others/agriculture-mini-banner.webp'

export default function AboutSqgroup() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 1024);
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
    <section className="bg-secondary w-full flex items-center justify-center lg:py-20 py-10 px-6">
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
              className="lg:w-32 lg:h-32 w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 transform rotate-45 origin-center shadow-2xl"
              style={{
                clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
              }}
            ></div>
          </div>

          <motion.div
            initial={mounted && isDesktop ? { scale: 0.8, opacity: 0 } : false}
            animate={
              mounted && isDesktop
                ? leftInView
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.8, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute top-0 right-0 lg:w-[480px] lg:h-[480px] w-180px h-200px rounded-full overflow-hidden shadow-2xl border-8 border-white z-20"
          >
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBvZmZpY2UlMjBwcm9mZXNzaW9uYWxzfGVufDF8fHx8MTc3OTE2NzM1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Business professionals meeting"
              className="w-full h-full object-cover"
            />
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
            className="absolute bottom-0 left-0 w-[280px] h-[220px] overflow-hidden shadow-xl border-8 border-white z-30"
          >
            <img
              src={agricultureMiniImg.src}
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
              ·: ABOUT SQ GROUP :·
            </p>

            <h2 className="text-2xl lg:text-6xl font-bold leading-tight mb-6">
              Advancing Power. Empowering Agriculture. Enriching Lives.
            </h2>
          </motion.div>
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
            SQ Group is a diversified business conglomerate with a strong presence across electrical products, agricultural products, healthcare, renewable energy, packaging, manufacturing, engineering, power solutions, and technology-driven industries.
          </motion.p>

          <motion.div
            initial={mounted && isDesktop ? { opacity: 0, y: 20 } : false}
            animate={
              mounted && isDesktop
                ? rightInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-gray-50 rounded-2xl lg:p-8 p-3 shadow-sm"
          >
            <div className="lg:flex gap-6 items-start">
              <div className="flex-1">
                <h3 className="lg:text-2xl text-xl font-bold mb-3">High Standard</h3>

                <p className="text-gray-600 leading-relaxed lg:mb-0 mb-2">
                  Our journey is driven by excellence, customer satisfaction,
                  and long-term business growth.
                </p>
              </div>

              <div className="w-32 h-32 rounded-lg overflow-hidden shadow-md flex-shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1587440871875-191322ee64b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lcnMlMjB3b3JraW5nJTIwdG9nZXRoZXIlMjBwcm9qZWN0fGVufDF8fHx8MTc3OTE2NzM1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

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
            <Link href={'/about-company'}
              className="bg-btnPrimary hover:bg-btnSecondary text-white rounded-full lg:px-10 px-6 lg:py-4 py-3 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              View All our About
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}