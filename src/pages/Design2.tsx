import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { HeroSection } from "../components/HeroSection";
import { ScrollRevealText } from "../components/ScrollRevealText";
import {
  FOOTER_EXPLORE,
  FOOTER_STAGES,
  FRAMEWORK_STAGES,
  MANIFESTO_TEXT,
  PAIN_POINTS,
  WHY_PILLARS,
} from "../data/innomarkData";

const CARD_IMAGES = [
  "/assets/card-1.png", // 01: brand identity (team-meeting)
  "/assets/card-2.png", // 02: Middle East (conference room)
  "/assets/card-3.png", // 03: five vendors (bank/papers)
  "/assets/card-4.png", // 04: executing it (meeting blazer)
  "/assets/card-5.png", // 05: big agency (handshake)
];

const IsoCubeSolid: React.FC<{ x: number; y: number; size?: number }> = ({
  x,
  y,
  size = 24,
}) => {
  const h = size * 0.56;
  const d = size * 1.12;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <polygon points={`0,${-h} ${size},0 0,${h} ${-size},0`} fill="#F7C927" />
      <polygon
        points={`${-size},0 0,${h} 0,${h + d} ${-size},${d}`}
        fill="#F06423"
      />
      <polygon
        points={`${size},0 0,${h} 0,${h + d} ${size},${d}`}
        fill="#F59E0B"
      />
    </g>
  );
};

const IsoCubeWire: React.FC<{ x: number; y: number; size?: number }> = ({
  x,
  y,
  size = 24,
}) => {
  const h = size * 0.56;
  const d = size * 1.12;
  return (
    <g
      transform={`translate(${x}, ${y})`}
      stroke="#94A3B8"
      strokeWidth="1"
      fill="none"
    >
      <polygon points={`0,${-h} ${size},0 0,${h} ${-size},0`} />
      <polygon points={`${-size},0 0,${h} 0,${h + d} ${-size},${d}`} />
      <polygon points={`${size},0 0,${h} 0,${h + d} ${size},${d}`} />
    </g>
  );
};

const stageVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -45 : 45 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 45 : -45 }),
};

export const Design2: React.FC = () => {
  const [centerCard, setCenterCard] = useState(0);
  const [[activeStage, stageDirection], setStageState] = useState<[number, number]>([0, 1]);
  const pillarSwiperRef = useRef<SwiperType | null>(null);
  const frameworkRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: frameworkProgress } = useScroll({
    target: frameworkRef,
    offset: ["start 0.15", "end end"],
  });

  useMotionValueEvent(frameworkProgress, "change", (latest) => {
    const idx = Math.min(
      FRAMEWORK_STAGES.length - 1,
      Math.max(0, Math.floor(latest * FRAMEWORK_STAGES.length))
    );
    setStageState(([prev]) => (prev === idx ? [prev, stageDirection] : [idx, idx > prev ? 1 : -1]));
  });

  const stage = FRAMEWORK_STAGES[activeStage];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const el = frameworkRef.current;
      if (el && window.scrollY < el.offsetTop) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 10000);
    return () => window.clearTimeout(timer);
  }, []);

  const getCyclicOffset = (idx: number) => {
    const total = PAIN_POINTS.length;
    let diff = idx - centerCard;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] overflow-x-clip">
      {/* Section 1: Hero */}
      <HeroSection cubeVideoSrc="/assets/1.mp4" />

      {/* Section 2: Centered Scroll-Reveal Manifesto + 5-Card Fanned Infinite-Loop Carousel */}
      <section
        id="about"
        className="pt-14 pb-6 sm:pt-20 sm:pb-8 px-5 sm:px-8 bg-white"
      >
        <div className="max-w-[1040px] mx-auto text-center mb-8">
          <ScrollRevealText
            text={MANIFESTO_TEXT}
            className="font-poppins font-normal text-[22px] sm:text-[30px] leading-[1.42] tracking-[-0.01em]"
          />
        </div>

        {/* 5-Card Symmetric Infinite-Loop Fanned Carousel */}
        <div className="max-w-[1200px] mx-auto relative">
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -40) {
                setCenterCard((prev) => (prev + 1) % PAIN_POINTS.length);
              } else if (info.offset.x > 40) {
                setCenterCard(
                  (prev) =>
                    (prev - 1 + PAIN_POINTS.length) % PAIN_POINTS.length,
                );
              }
            }}
            className="relative h-[410px] sm:h-[450px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
          >
            {PAIN_POINTS.map((item, idx) => {
              const offset = getCyclicOffset(idx);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setCenterCard(idx)}
                  animate={{
                    x: offset * 205,
                    scale: isCenter ? 1.06 : absOffset === 1 ? 0.9 : 0.78,
                    opacity: isCenter ? 1 : absOffset === 1 ? 0.9 : 0.7,
                    zIndex: 10 - absOffset,
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  className={`absolute w-[255px] sm:w-[300px] rounded-[24px] bg-white border text-left overflow-hidden ${isCenter
                    ? "border-[#F06423]/45 shadow-[0_24px_60px_rgba(0,0,0,0.16)]"
                    : "border-black/10 shadow-md"
                    }`}
                >
                  <div className="h-[185px] sm:h-[215px] overflow-hidden bg-[#F3F3F3]">
                    <img
                      src={CARD_IMAGES[idx]}
                      alt=""
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-5 sm:p-6 bg-white">
                    <p className="font-poppins text-[13.5px] sm:text-[14.5px] leading-[1.45] text-[#222222] text-center">
                      {item.highlight
                        ? item.text
                          .split(item.highlight)
                          .map((part, pIdx, arr) => (
                            <React.Fragment key={pIdx}>
                              {part}
                              {pIdx < arr.length - 1 && (
                                <span className="text-[#F06423] font-semibold">
                                  {item.highlight}
                                </span>
                              )}
                            </React.Fragment>
                          ))
                        : item.text}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Dots below carousel */}
          <div className="flex items-center justify-center gap-2 mt-3">
            {PAIN_POINTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Card ${idx + 1}`}
                onClick={() => setCenterCard(idx)}
                className={`h-2 rounded-full transition-all ${centerCard === idx ? "w-6 bg-[#F06423]" : "w-2 bg-[#D4D4D4]"
                  }`}
              />
            ))}
          </div>
        </div>

        <div className="max-w-[1100px] mx-auto mt-8 border-t border-dashed border-[#D8D8D8]" />
      </section>

      {/* Section 3: 3-Column Next Stage Framework™ (Scroll-pinned 6 stages + looping video) */}
      <section
        id="framework"
        ref={frameworkRef}
        className="relative bg-white h-[1550px] sm:h-[1700px]"
      >
        <div className="sticky top-0 min-h-[580px] max-h-[740px] h-screen flex items-center py-8 px-5 sm:px-8 overflow-hidden">
          <div className="max-w-[1320px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            {/* Left: Framework intro */}
            <div className="lg:col-span-4 relative z-10">
              <h2 className="font-helve font-extralight text-[38px] sm:text-[46px] leading-[1.08] text-[#7A7A7A] mb-3">
                The Next Stage
                <br />
                Framework™
              </h2>
              <p className="font-poppins font-medium text-[16px] sm:text-[17px] text-[#F06423] mb-4">
                Six stages. One partner,
                <br />
                start to finish.
              </p>
              <p className="font-poppins text-[13.5px] sm:text-[14px] leading-[1.65] text-[#666666] max-w-[380px]">
                Every brand we work with is somewhere on the same journey —
                discovering where they stand, building what represents them,
                reaching the right audience, launching for real, expanding into
                new ground, and eventually, exiting on their own terms. InnoMark
                stays with you across all six.
              </p>
            </div>

            {/* Center: Framework Cube Video (enlarged cleanly with breathing space) */}
            <div className="lg:col-span-5 flex justify-center items-center py-4">
              <video
                src="/assets/2.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full max-w-[460px] h-auto object-contain scale-110 sm:scale-125 pointer-events-none"
              />
            </div>

            {/* Right: Scroll-driven 6-Stage Content (direction-aware horizontal slide) */}
            <div className="lg:col-span-3 lg:text-right flex flex-col lg:items-end overflow-hidden relative z-10">
              <AnimatePresence mode="wait" custom={stageDirection}>
                <motion.div
                  key={stage.id}
                  custom={stageDirection}
                  variants={stageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="lg:text-right"
                >
                  <h3 className="font-helve font-extralight text-[56px] sm:text-[70px] leading-none text-[#F06423] mb-3">
                    {stage.title}
                  </h3>
                  <p className="font-poppins font-medium text-[19px] sm:text-[23px] leading-[1.35] text-[#111111] max-w-[340px] mb-6">
                    {stage.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#F06423] hover:bg-[#d95418] text-white font-poppins font-medium text-[13px] px-6 py-3 transition-all shadow-sm"
              >
                <span>Explore the Framework</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Dark "Why InnoMark" — Fixed layout with exact wireframe cube PNG */}
      <section
        id="why"
        className="relative bg-[#050505] text-white h-[560px] sm:h-[620px] px-5 sm:px-8 overflow-hidden flex flex-col justify-start pt-14 sm:pt-20"
      >
        {/* Exact wireframe cube image anchored at bottom (inverted to white lines on black bg) */}
        <img
          src="/assets/wireframe-cube.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none invert opacity-50 absolute top-[56%] left-1/2 -translate-x-1/2 w-[300px] sm:w-[550px] max-w-none"
        />

        <div className="max-w-[1140px] w-full mx-auto relative z-10 text-center">
          <h2 className="font-helve font-extralight text-[40px] sm:text-[52px] text-[#F06423] mb-5">
            Why InnoMark
          </h2>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => pillarSwiperRef.current?.slidePrev()}
              aria-label="Previous pillar"
              className="p-2 text-white/50 hover:text-white transition-colors shrink-0"
            >
              <ChevronLeft className="w-9 h-9 stroke-[1.2]" />
            </button>

            <div className="flex-1 max-w-[720px] mx-auto overflow-hidden">
              <Swiper
                onSwiper={(swiper) => {
                  pillarSwiperRef.current = swiper;
                }}
                loop
                grabCursor
                slidesPerView={1}
              >
                {WHY_PILLARS.map((pillar) => (
                  <SwiperSlide key={pillar.id}>
                    <div className="px-2">
                      <h3 className="font-helve font-extralight text-[24px] sm:text-[30px] text-white mb-2">
                        {pillar.title}
                      </h3>
                      <p className="font-poppins font-light text-[16px] sm:text-[21px] leading-[1.55] text-white/90 mb-12 sm:mb-16">
                        {pillar.description}
                      </p>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-full bg-[#F06423] hover:bg-[#d95418] text-white font-poppins font-medium text-[13px] px-6 py-2.5 transition-all shadow-lg"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <button
              type="button"
              onClick={() => pillarSwiperRef.current?.slideNext()}
              aria-label="Next pillar"
              className="p-2 text-white/50 hover:text-white transition-colors shrink-0"
            >
              <ChevronRight className="w-9 h-9 stroke-[1.2]" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 5: CTA Card with Rich Corner Isometric Cubes */}
      <section id="contact" className="py-20 sm:py-24 px-5 sm:px-8 bg-white">
        <div className="max-w-[1140px] mx-auto relative bg-[#F9F9F9] border border-black/[0.06] rounded-[32px] py-20 sm:py-24 px-6 text-center overflow-hidden shadow-[0_14px_45px_rgba(0,0,0,0.04)]">
          {/* Top-left isometric cube cluster matching design */}
          <svg
            width="280"
            height="280"
            viewBox="0 0 280 280"
            fill="none"
            className="absolute -top-6 -left-6 pointer-events-none hidden sm:block"
          >
            <IsoCubeWire x={156} y={24} size={24} />
            <IsoCubeWire x={204} y={24} size={24} />
            <IsoCubeSolid x={12} y={24} size={24} />
            <IsoCubeSolid x={60} y={24} size={24} />
            <IsoCubeSolid x={108} y={24} size={24} />
            <IsoCubeSolid x={36} y={64} size={24} />
            <IsoCubeSolid x={84} y={64} size={24} />
            <IsoCubeWire x={132} y={64} size={24} />
            <IsoCubeSolid x={12} y={104} size={24} />
            <IsoCubeWire x={60} y={104} size={24} />
            <IsoCubeSolid x={108} y={104} size={24} />
            <IsoCubeWire x={156} y={104} size={24} />
            <IsoCubeWire x={84} y={144} size={24} />
            <IsoCubeWire x={132} y={144} size={24} />
            <IsoCubeWire x={180} y={144} size={24} />
            <IsoCubeWire x={108} y={184} size={24} />
            <IsoCubeWire x={156} y={184} size={24} />
            <IsoCubeWire x={36} y={184} size={24} />
          </svg>

          {/* Bottom-right isometric cube cluster matching design */}
          <svg
            width="180"
            height="150"
            viewBox="0 0 180 150"
            fill="none"
            className="absolute -bottom-4 -right-4 pointer-events-none hidden sm:block"
          >
            <IsoCubeWire x={150} y={55} size={26} />
            <IsoCubeSolid x={92} y={82} size={26} />
            <IsoCubeWire x={144} y={110} size={26} />
          </svg>

          <h2 className="font-helve font-extralight text-[38px] sm:text-[54px] leading-[1.08] text-[#7A7A7A] mb-3 relative z-10">
            We’re ready to start there.
          </h2>
          <p className="font-poppins font-medium text-[15px] sm:text-[17px] text-[#F06423] mb-8 relative z-10">
            Tell us the problem — we’ll tell you how we solve it.
          </p>
          <a
            href="mailto:hello@innomark.ae"
            className="inline-flex items-center gap-2 rounded-full bg-[#F7C927] hover:bg-[#eab915] text-[#111111] font-poppins font-semibold text-[14px] px-7 py-3.5 transition-all shadow-sm relative z-10"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Massive Black Footer */}
      <footer className="bg-black text-white pt-14 pb-8 px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto">
          <div className="mb-14">
            <img
              src="/assets/logo-w.png"
              alt="InnoMark"
              className="w-full h-auto object-contain select-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-6">
              <h3 className="font-helve font-extralight text-[36px] sm:text-[44px] leading-[1.08] text-white mb-4">
                Solving
                <br />
                What’s Next.
              </h3>
              <p className="font-poppins text-[13px] leading-[1.6] text-white/65 max-w-[340px]">
                InnoMark is the go-to solution partner for brands solving
                meaningful business problems across the Middle East: from
                building a brand for life...
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-poppins font-semibold text-[12px] tracking-[0.15em] uppercase text-white/90 mb-4">
                EXPLORE
              </h4>
              <ul className="space-y-2 font-poppins text-[13px] text-white/65">
                {FOOTER_EXPLORE.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="hover:text-[#F06423] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-poppins font-semibold text-[12px] tracking-[0.15em] uppercase text-white/90 mb-4">
                THE SIX STAGES
              </h4>
              <ul className="space-y-2 font-poppins text-[13px] text-white/65">
                {FOOTER_STAGES.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 text-[11px] font-poppins text-white/45">
            InnoMark Consulting FZCO &nbsp;|&nbsp; License No. 50951
            &nbsp;|&nbsp; IFZA Business Park, DDP, Dubai, UAE
          </div>
        </div>
      </footer>
    </div>
  );
};
