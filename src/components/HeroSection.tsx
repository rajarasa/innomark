import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Navbar } from './Navbar';

interface HeroSectionProps {
  /** Optional video URL for the hero cube; falls back to the glass cube image when omitted */
  cubeVideoSrc?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ cubeVideoSrc }) => {
  return (
    <section
      id="hero"
      className="relative bg-[#EBEBEB] pb-10 sm:pb-12 overflow-hidden"
    >
      <Navbar />

      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-6 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 z-10"
          >
            <p className="font-poppins font-semibold text-[11px] sm:text-[12px] tracking-[0.22em] text-[#F06423] uppercase mb-4">
              INNOMARK CONSULTING &nbsp;·&nbsp; DUBAI
            </p>
            <h1 className="font-helve font-extralight text-[56px] sm:text-[78px] lg:text-[94px] leading-[1.02] tracking-[-0.03em] text-[#0D0D0D] mb-6">
              Solving
              <br />
              What’s Next.
            </h1>
            <p className="font-poppins text-[14px] sm:text-[15.5px] leading-[1.65] text-[#555555] max-w-[490px]">
              InnoMark is the go-to solution partner for brands solving meaningful
              business problems across the Middle East: from building a brand for
              life, to reaching audiences across MENA, to scaling across India,
              Africa, and beyond.
            </p>
          </motion.div>

          {/* Right Column: Cube Image (ready for video swap later) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="lg:col-span-6 flex justify-center lg:justify-end relative"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full max-w-[480px] lg:max-w-[540px]"
            >
              {cubeVideoSrc ? (
                <video
                  src={cubeVideoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-auto object-contain [mask-image:radial-gradient(circle,black_62%,transparent_86%)]"
                />
              ) : (
                <img
                  src="/assets/hero-cube.png"
                  alt="Translucent Amber Glass Puzzle Cube"
                  className="w-full h-auto object-contain select-none"
                />
              )}
            </motion.div>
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
                MENA digital ad spend in 2025 — making it the world’s fastest-growing
                digital advertising region.
              </p>
              <p className="text-[#888888] text-[12px] mt-0.5">
                Source: IAB MENA, June 2026
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#F7C927] hover:bg-[#eab915] text-[#111111] font-poppins font-semibold text-[13.5px] px-6 py-3 transition-all shadow-sm hover:shadow shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
