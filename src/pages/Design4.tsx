import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Navbar } from "../components/Navbar";
import { ScrollRevealText } from "../components/ScrollRevealText";
import {
  FOOTER_EXPLORE,
  FOOTER_STAGES,
  FRAMEWORK_STAGES,
  WHY_PILLARS,
} from "../data/innomarkData";

interface V4PainItem {
  id: string;
  label: string;
  text: string;
  highlight: string;
}

const V4_PAIN_POINTS: V4PainItem[] = [
  {
    id: "01",
    label: "Discover",
    text: "Know exactly where you stand before you build anything.",
    highlight: "where you stand",
  },
  {
    id: "02",
    label: "Build",
    text: "Give your positioning a face, a voice, and a system that scales.",
    highlight: "a system that scales.",
  },
  {
    id: "03",
    label: "Reach",
    text: "Get in front of the right audience, not just more audiences.",
    highlight: "the right audience,",
  },
  {
    id: "04",
    label: "Launch",
    text: "Turn strategy into a market moment.",
    highlight: "market moment.",
  },
  {
    id: "05",
    label: "Expand",
    text: "Take what worked here, and make it work elsewhere.",
    highlight: "make it work elsewhere.",
  },
  {
    id: "06",
    label: "Exit",
    text: "Know what the brand is worth, long before you need to sell it.",
    highlight: "what the brand is worth,",
  },
];

const ThreeCubeOutlineIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#111111",
  size = 30,
}) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <g stroke={color} strokeWidth="1.6" strokeLinejoin="round">
      {/* Top tilted cube */}
      <g transform="translate(18, 9) rotate(-14)">
        <polygon points="0,-5 5,-2 0,1 -5,-2" />
        <polygon points="-5,-2 0,1 0,6.5 -5,3.5" />
        <polygon points="5,-2 0,1 0,6.5 5,3.5" />
      </g>
      {/* Bottom-left tilted cube */}
      <g transform="translate(11, 22) rotate(12)">
        <polygon points="0,-5 5,-2 0,1 -5,-2" />
        <polygon points="-5,-2 0,1 0,6.5 -5,3.5" />
        <polygon points="5,-2 0,1 0,6.5 5,3.5" />
      </g>
      {/* Bottom-right tilted cube */}
      <g transform="translate(25, 22) rotate(-12)">
        <polygon points="0,-5 5,-2 0,1 -5,-2" />
        <polygon points="-5,-2 0,1 0,6.5 -5,3.5" />
        <polygon points="5,-2 0,1 0,6.5 5,3.5" />
      </g>
    </g>
  </svg>
);

/**
 * Animated double-helix isometric cube ribbon matching Design 4's dark divider.
 */
const AnimatedCubeHelix: React.FC = () => {
  const count = 28;
  const items = Array.from({ length: count });

  return (
    <div className="relative w-full h-[160px] sm:h-[200px] overflow-hidden flex items-center justify-center bg-transparent">
      {/* Warm amber center glow + subtle floating wireframe cubes */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.75, 1, 0.75], scale: [1, 1.05, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 50% 50%, rgba(240,100,35,0.42) 0%, rgba(245,158,11,0.14) 45%, transparent 78%)",
        }}
      />
      <div className="absolute inset-0 pointer-events-none flex items-center justify-around opacity-15">
        {[0, 1, 2, 3, 4].map((wIdx) => (
          <motion.div
            key={wIdx}
            animate={{ y: [0, wIdx % 2 === 0 ? -12 : 12, 0] }}
            transition={{ duration: 6 + wIdx, repeat: Infinity, ease: "easeInOut" }}
          >
            <ThreeCubeOutlineIcon color="#F59E0B" />
          </motion.div>
        ))}
      </div>

      <div className="relative w-full h-full flex items-center justify-between px-2">
        {items.map((_, i) => {
          const phase = (i / count) * Math.PI * 2;
          const yOrange = Math.sin(phase) * 26;
          const yYellow = -Math.sin(phase) * 26;
          const edgeFade = Math.sin((i / (count - 1)) * Math.PI);
          const opacity = 0.25 + 0.75 * edgeFade;

          return (
            <div key={i} className="relative w-9 h-full flex items-center justify-center">
              {/* Orange cube */}
              <motion.svg
                width="30"
                height="34"
                viewBox="0 0 30 34"
                animate={{ y: [yOrange, -yOrange, yOrange] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.06,
                }}
                style={{ opacity }}
                className="absolute"
              >
                <polygon points="15,2 28,9 15,16 2,9" fill="#FF7B39" stroke="#1A0B05" strokeWidth="0.9" />
                <polygon points="2,9 15,16 15,31 2,24" fill="#F06423" stroke="#1A0B05" strokeWidth="0.9" />
                <polygon points="28,9 15,16 15,31 28,24" fill="#B84210" stroke="#1A0B05" strokeWidth="0.9" />
              </motion.svg>

              {/* Gold/Yellow cube */}
              <motion.svg
                width="30"
                height="34"
                viewBox="0 0 30 34"
                animate={{ y: [yYellow, -yYellow, yYellow] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.06,
                }}
                style={{ opacity }}
                className="absolute"
              >
                <polygon points="15,2 28,9 15,16 2,9" fill="#FDE047" stroke="#1A1405" strokeWidth="0.9" />
                <polygon points="2,9 15,16 15,31 2,24" fill="#F7C927" stroke="#1A1405" strokeWidth="0.9" />
                <polygon points="28,9 15,16 15,31 28,24" fill="#CA8A04" stroke="#1A1405" strokeWidth="0.9" />
              </motion.svg>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const stageVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -45 : 45 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 45 : -45 }),
};

export const Design4: React.FC = () => {
  const [activePain, setActivePain] = useState(0);
  const [isHoveringList, setIsHoveringList] = useState(false);
  const [[activeStage, stageDirection], setStageState] = useState<[number, number]>([0, 1]);
  const frameworkRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isHoveringList) return;
    const interval = window.setInterval(() => {
      setActivePain((prev) => (prev + 1) % V4_PAIN_POINTS.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [isHoveringList]);

  const { scrollYProgress: frameworkProgress } = useScroll({
    target: frameworkRef,
    offset: ["start 0.15", "end end"],
  });

  useMotionValueEvent(frameworkProgress, "change", (latest) => {
    const idx = Math.min(
      FRAMEWORK_STAGES.length - 1,
      Math.max(0, Math.floor(latest * FRAMEWORK_STAGES.length))
    );
    setStageState(([prev]) =>
      prev === idx ? [prev, stageDirection] : [idx, idx > prev ? 1 : -1]
    );
  });

  const stage = FRAMEWORK_STAGES[activeStage];

  return (
    <div className="min-h-screen bg-white text-[#111111] overflow-x-clip">
      {/* 1. Hero (Bigger Logo + Read More button) */}
      <section id="hero" className="relative bg-[#EBEBEB] pb-10 sm:pb-12 overflow-hidden">
        <Navbar logoClassName="h-12 sm:h-16 w-auto object-contain" />

        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-6 sm:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="lg:col-span-6 z-10"
            >
              <p className="font-poppins font-semibold text-[11px] sm:text-[12px] tracking-[0.22em] text-[#F06423] uppercase mb-4">
                INNOMARK CONSULTING &nbsp;·&nbsp; DUBAI
              </p>
              <h1 className="font-helve font-extralight text-[56px] sm:text-[78px] lg:text-[92px] leading-[1.02] tracking-[-0.03em] text-[#111111] mb-6">
                Solving
                <br />
                <span className="text-[#F06423]">What’s Next.</span>
              </h1>
              <p className="font-poppins text-[14px] sm:text-[15.5px] leading-[1.65] text-[#555555] max-w-[490px]">
                InnoMark is the go-to solution partner for brands solving meaningful
                business problems across the Middle East: from building a brand for
                life, to reaching audiences across MENA, to scaling across India,
                Africa, and beyond.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <video
                src="/assets/1.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full max-w-[480px] lg:max-w-[540px] h-auto object-contain [mask-image:radial-gradient(circle,black_62%,transparent_86%)]"
              />
            </motion.div>
          </div>

          {/* Bottom Stat Pill Bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-4 sm:mt-6 bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-full px-6 sm:px-10 py-4 sm:py-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_6px_30px_rgba(0,0,0,0.04)] border border-black/[0.04]"
          >
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-center sm:text-left">
              <span className="font-akhand font-bold text-[44px] sm:text-[54px] leading-none text-[#555555] tracking-tight select-none shrink-0">
                $8.185 B
              </span>
              <div className="hidden sm:block w-px h-10 bg-[#E2E2E2]" />
              <div className="font-poppins text-[12.5px] sm:text-[13px] leading-[1.5] text-[#666666]">
                <p>
                  MENA digital ad spend in 2025 — making it the world’s
                  fastest-growing digital advertising region.
                </p>
                <p className="text-[#888888] text-[12px] mt-0.5">
                  Source: IAB MENA, June 2026
                </p>
              </div>
            </div>

            <a
              href="#framework"
              className="inline-flex items-center gap-2 rounded-full bg-[#F7C927] hover:bg-[#eab915] text-[#111111] font-poppins font-semibold text-[13.5px] px-6 py-3 transition-all shadow-sm shrink-0"
            >
              <span>Read More</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. White 3-Column "The Next Stage Framework™" (Scroll-pinned 6 stages + cube video) */}
      <section
        id="framework"
        ref={frameworkRef}
        className="relative bg-white h-[1550px] sm:h-[1700px]"
      >
        <div className="sticky top-0 min-h-[580px] max-h-[740px] h-screen flex items-center py-8 px-5 sm:px-8 overflow-hidden">
          <div className="max-w-[1320px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            <div className="lg:col-span-4 relative z-10">
              <h2 className="font-helve font-extralight text-[38px] sm:text-[46px] leading-[1.08] text-[#7A7A7A] mb-3">
                The Next Stage
                <br />
                Framework™
              </h2>
              <p className="font-poppins font-medium text-[15px] sm:text-[16px] text-[#F06423] mb-4">
                Six stages. One partner,
                <br />
                start to finish.
              </p>
              <p className="font-poppins text-[13px] sm:text-[13.5px] leading-[1.65] text-[#666666] max-w-[360px]">
                Every brand we work with is somewhere on the same journey —
                discovering where they stand, building what represents them,
                reaching the right audience, launching for real, expanding into
                new ground, and eventually, exiting on their own terms. InnoMark
                stays with you across all six.
              </p>
            </div>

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
                  <h3 className="font-helve font-extralight text-[54px] sm:text-[68px] leading-none text-[#F06423] mb-3">
                    {stage.title}
                  </h3>
                  <p className="font-poppins font-normal text-[18px] sm:text-[21px] leading-[1.35] text-[#111111] max-w-[320px] mb-6">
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

      {/* 3, 4 & 5. Black Block: Manifesto -> Animated Cube Helix -> 5-Row List (B) */}
      <section id="about" className="bg-[#0B0B0B] text-white pt-20 sm:pt-28 pb-16 sm:pb-24">
        {/* 3. Manifesto */}
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 text-center mb-14 sm:mb-20">
          <ScrollRevealText
            dark
            text="Most brands piece together a different partner for every stage of growth: a creative studio here, a media buyer there, a market-entry advisor somewhere else."
            className="font-helve font-extralight text-[26px] sm:text-[36px] lg:text-[42px] leading-[1.35]"
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="font-helve font-extralight text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.3] text-[#F06423] mt-3"
          >
            InnoMark exists so you don’t have to.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-helve font-extralight text-[24px] sm:text-[32px] lg:text-[38px] leading-[1.35] text-white/80 mt-2"
          >
            One partner, embedded across the full lifecycle of your business.
          </motion.p>
        </div>

        {/* 4. Animated Double-Helix Isometric Cube Ribbon */}
        <AnimatedCubeHelix />

        {/* 5. Interactive 6-Row Stage List (Discover - Exit) on Black (B) */}
        <div
          className="max-w-[1040px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20"
          onMouseEnter={() => setIsHoveringList(true)}
          onMouseLeave={() => setIsHoveringList(false)}
        >
          <div className="border-t border-dashed border-white/15 divide-y divide-dashed divide-white/15 border-b">
            {V4_PAIN_POINTS.map((row, idx) => {
              const isActive = activePain === idx;
              return (
                <motion.button
                  key={row.id}
                  type="button"
                  onClick={() => setActivePain(idx)}
                  onMouseEnter={() => setActivePain(idx)}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: "easeOut" }}
                  className="w-full relative text-left px-4 sm:px-8 py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 items-center gap-4 overflow-hidden group"
                >
                  {isActive && (
                    <motion.span
                      layoutId="v4-active-bg"
                      transition={{ type: "spring", stiffness: 280, damping: 28 }}
                      className="absolute inset-0 bg-gradient-to-r from-[#F06423]/20 via-[#1A2029]/95 to-[#141820]/95 border-l-2 border-[#F06423] z-0"
                    />
                  )}

                  {/* Left corner indicator */}
                  {isActive ? (
                    <motion.span
                      layoutId="v4-active-badge"
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      className="hidden sm:flex absolute left-0 top-0 w-10 h-10 bg-[#F06423] items-center justify-center z-10 shadow-[0_0_20px_rgba(240,100,35,0.5)]"
                    >
                      <motion.div
                        key={row.id}
                        initial={{ rotate: -20, scale: 0.85 }}
                        animate={{ rotate: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      >
                        <ThreeCubeOutlineIcon color="#111111" />
                      </motion.div>
                    </motion.span>
                  ) : (
                    <span className="hidden sm:block absolute left-0 top-0 w-1.5 h-1.5 bg-[#F06423]/70 group-hover:bg-[#F06423] transition-colors z-10" />
                  )}

                  <motion.div
                    animate={{ x: isActive ? 12 : 0, scale: isActive ? 1.03 : 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="md:col-span-5 sm:pl-6 relative z-10 origin-left"
                  >
                    <span
                      className={`font-helve font-extralight text-[26px] sm:text-[34px] transition-colors duration-300 ${
                        isActive ? "text-white" : "text-white/55 group-hover:text-white/80"
                      }`}
                    >
                      {row.label}
                    </span>
                  </motion.div>

                  <motion.div
                    animate={{ x: isActive ? 6 : 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    className="md:col-span-7 relative z-10"
                  >
                    <p
                      className={`font-poppins text-[14px] sm:text-[15.5px] leading-[1.55] transition-colors duration-300 ${
                        isActive ? "text-white" : "text-white/50 group-hover:text-white/75"
                      }`}
                    >
                      {row.text.split(row.highlight).map((part, pIdx, arr) => (
                        <React.Fragment key={pIdx}>
                          {part}
                          {pIdx < arr.length - 1 && (
                            <span className="text-[#F06423] font-medium">
                              {row.highlight}
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  </motion.div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. White Centered Cube + Animated Statement + Orange Pill (W) */}
      <section className="relative bg-white text-[#111111] py-24 sm:py-32 px-5 sm:px-8 text-center overflow-hidden border-b border-black/[0.06]">
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.18, 1], opacity: [0.16, 0.3, 0.16] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-[320px] h-[320px] rounded-full blur-3xl bg-[#F06423]/20"
        />

        <div className="max-w-[920px] mx-auto flex flex-col items-center relative z-10">
          <motion.img
            animate={{ y: [0, -10, 0], rotate: [0, 3, 0, -3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            src="/assets/hero-cube.png"
            alt="InnoMark Cube"
            className="w-20 h-20 object-contain mb-8"
          />

          <ScrollRevealText
            text="We’re ready to start there. Tell us the problem — we’ll tell you how we solve it."
            className="font-helve font-extralight text-[28px] sm:text-[44px] leading-[1.28] mb-10"
          />

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#F06423] hover:bg-[#d95418] text-white font-poppins font-medium text-[13.5px] px-7 py-3 transition-colors shadow-lg"
          >
            <span>If any of this is you, let’s talk.</span>
          </motion.a>
        </div>
      </section>

      {/* Section 5: White "WHY INNOMARK / Three reasons brands stop shopping around." */}
      <section id="why" className="bg-white py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-[1160px] mx-auto">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="font-poppins font-semibold text-[11px] tracking-[0.18em] uppercase text-[#7A7A7A] mb-3"
          >
            WHY INNOMARK
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="font-helve font-extralight text-[36px] sm:text-[52px] leading-[1.08] text-[#111111] mb-12"
          >
            Three reasons brands
            <br />
            stop shopping around.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.12 }}
                whileHover={{ y: -6 }}
                className="group relative pt-8 px-8 pb-9 sm:pt-9 sm:px-9 sm:pb-10 border border-[#E5E5E5] bg-[#F5F5F7] hover:bg-white hover:border-[#F06423]/40 hover:shadow-[0_18px_45px_rgba(0,0,0,0.06)] transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-3.5 right-3.5 w-14 h-14 rounded-[4px] bg-black flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                  <ThreeCubeOutlineIcon color="#F06423" size={34} />
                </div>

                <div className="mb-8">
                  <span className="font-helve font-extralight text-[46px] sm:text-[54px] leading-none text-[#F06423]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-poppins font-bold text-[18px] sm:text-[20px] leading-[1.3] text-[#111111] mb-4">
                  {pillar.title}
                </h3>
                <p className="font-poppins text-[13.5px] leading-[1.65] text-[#666666]">
                  {pillar.description}
                </p>

                {/* Animated bottom orange accent bar on hover */}
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-[#F06423] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Massive Black Footer */}
      <footer id="contact" className="bg-black text-white pt-14 pb-8 px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto">
          <div className="mb-14">
            <img
              src="/assets/wordmark-white.png"
              alt="InnoMark"
              className="w-full h-auto object-contain select-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-6">
              <h3 className="font-helve font-extralight text-[36px] sm:text-[44px] leading-[1.08] text-white mb-4">
                Solving
                <br />
                <span className="text-[#F06423]">What’s Next.</span>
              </h3>
              <p className="font-poppins text-[13px] leading-[1.6] text-white/65 max-w-[340px]">
                InnoMark is the go-to solution partner for brands solving meaningful
                business problems across the Middle East: from building a brand for
                life...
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
            InnoMark Consulting FZCO &nbsp;|&nbsp; License No. 50951 &nbsp;|&nbsp; IFZA Business Park, DDP, Dubai, UAE
          </div>
        </div>
      </footer>
    </div>
  );
};
