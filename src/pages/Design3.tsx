import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { HeroSection } from '../components/HeroSection';
import { ScrollRevealText } from '../components/ScrollRevealText';
import { WireframeCube } from '../components/WireframeCube';
import { InnoMarkWordmark } from '../components/InnoMarkWordmark';
import {
  MANIFESTO_TEXT,
  PAIN_POINTS,
  FRAMEWORK_STAGES,
  WHY_PILLARS,
  FOOTER_EXPLORE,
  FOOTER_STAGES,
} from '../data/innomarkData';

export const Design3: React.FC = () => {
  const [activePain, setActivePain] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [activePillar, setActivePillar] = useState(0);

  const stageSwiperRef = useRef<SwiperType | null>(null);
  const pillarSwiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="min-h-screen bg-white text-[#111111] overflow-x-hidden">
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Scroll-Reveal Manifesto + 01-05 Interactive Accordion List */}
      <section id="about" className="py-20 sm:py-28 px-5 sm:px-8 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <ScrollRevealText
            text={MANIFESTO_TEXT}
            className="font-poppins font-medium text-[24px] sm:text-[34px] lg:text-[38px] leading-[1.32] tracking-[-0.015em] mb-16 sm:mb-20"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: 5 Stacked Photo Strips */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {PAIN_POINTS.map((item, idx) => {
                const isActive = activePain === idx;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePain(idx)}
                    animate={{ height: isActive ? 160 : 48 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className={`w-full overflow-hidden rounded-xl relative text-left transition-all ${
                      isActive ? 'ring-2 ring-[#F06423] shadow-lg' : 'opacity-65 hover:opacity-90'
                    }`}
                  >
                    <img
                      src="/assets/team-meeting.png"
                      alt=""
                      className="w-full h-full object-cover object-center"
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* Right: 01-05 Numbered List */}
            <div className="lg:col-span-8 divide-y divide-[#E5E5E5] border-b border-[#E5E5E5]">
              {PAIN_POINTS.map((item, idx) => {
                const isActive = activePain === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePain(idx)}
                    onMouseEnter={() => setActivePain(idx)}
                    className="w-full py-6 sm:py-7 flex items-baseline gap-6 sm:gap-10 text-left group transition-colors"
                  >
                    <span
                      className={`font-poppins font-bold text-[18px] sm:text-[22px] shrink-0 transition-colors ${
                        isActive ? 'text-[#F06423]' : 'text-[#111111]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`font-poppins text-[17px] sm:text-[21px] leading-[1.4] transition-colors ${
                        isActive
                          ? 'text-[#111111] font-medium'
                          : 'text-[#8A8A8A] group-hover:text-[#444444]'
                      }`}
                    >
                      {item.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Dark "The Next Stage Framework™" Split White/Wireframe Card with Swiper */}
      <section id="framework" className="bg-black text-white py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-6">
              <h2 className="font-akhand font-bold text-[44px] sm:text-[58px] leading-[0.96] text-white">
                The Next Stage
                <br />
                Framework™
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="font-poppins font-semibold text-[14px] text-white mb-2">
                Six stages. One partner, start to finish.
              </p>
              <p className="font-poppins text-[13px] leading-[1.65] text-white/70 max-w-[500px]">
                Every brand we work with is somewhere on the same journey — discovering
                where they stand, building what represents them, reaching the right
                audience, launching for real, expanding into new ground, and eventually,
                exiting on their own terms. InnoMark stays with you across all six.
              </p>
            </div>
          </div>

          {/* Split Rounded Card: Left White Swiper, Right Black Wireframe Cube */}
          <div className="rounded-[32px] overflow-hidden border border-white/15 grid grid-cols-1 lg:grid-cols-12 min-h-[380px] sm:min-h-[430px]">
            <div className="lg:col-span-6 bg-white text-[#111111] flex items-center">
              <Swiper
                onSwiper={(swiper) => {
                  stageSwiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => setActiveStage(swiper.activeIndex)}
                slidesPerView={1}
                grabCursor
                className="w-full"
              >
                {FRAMEWORK_STAGES.map((stage) => (
                  <SwiperSlide key={stage.id}>
                    <div className="p-8 sm:p-14 flex flex-col justify-center">
                      <h3 className="font-akhand font-bold text-[58px] sm:text-[72px] leading-[0.95] text-[#111111] mb-3">
                        {stage.title}
                      </h3>
                      <p className="font-poppins text-[17px] sm:text-[21px] leading-[1.4] text-[#333333] max-w-[360px] mb-8">
                        {stage.subtitle}
                      </p>
                      <div>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-2 rounded-full bg-[#F06423] hover:bg-[#d95418] text-white font-poppins font-medium text-[13.5px] px-6 py-3 transition-all shadow-sm"
                        >
                          <span>Explore the Framework</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="lg:col-span-6 bg-black relative min-h-[240px] flex items-center justify-center overflow-hidden">
              <WireframeCube className="w-[125%] h-auto max-w-none translate-y-6 opacity-85" />
            </div>
          </div>

          {/* Horizontal 6-dot pagination */}
          <div className="flex items-center justify-center gap-2.5 mt-8">
            {FRAMEWORK_STAGES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Stage ${idx + 1}: ${s.title}`}
                onClick={() => {
                  setActiveStage(idx);
                  stageSwiperRef.current?.slideTo(idx);
                }}
                className={`h-2.5 rounded-full transition-all ${
                  activeStage === idx
                    ? 'w-7 bg-[#F06423]'
                    : 'w-2.5 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Centered Cube Icon + Scroll-Reveal Statement + Yellow Pill */}
      <section className="py-24 sm:py-32 px-5 sm:px-8 bg-[#F5F5F5] text-center">
        <div className="max-w-[920px] mx-auto flex flex-col items-center">
          <img
            src="/assets/hero-cube.png"
            alt=""
            className="w-16 h-16 object-contain mb-8"
          />

          <ScrollRevealText
            text="We’re ready to start there. Tell us the problem — we’ll tell you how we solve it."
            className="font-poppins font-bold text-[28px] sm:text-[42px] leading-[1.22] tracking-[-0.02em] mb-10"
          />

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#F7C927] hover:bg-[#eab915] text-[#111111] font-poppins font-semibold text-[13.5px] px-7 py-3.5 transition-all shadow-sm"
          >
            <span>If any of this is you, let’s talk.</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Section 5: Dark "Why InnoMark" with Glowing Cube on 3x3 Orange Tiles + Swiper */}
      <section id="why" className="bg-black text-white py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex justify-center">
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              src="/assets/cube-grid-bg.png"
              alt="Glowing Glass Cube on Orange Grid"
              className="w-full max-w-[460px] h-auto object-contain"
            />
          </div>

          <div className="lg:col-span-6 overflow-hidden">
            <h2 className="font-akhand font-bold text-[44px] sm:text-[56px] leading-none text-white mb-4">
              Why InnoMark
            </h2>

            <Swiper
              onSwiper={(swiper) => {
                pillarSwiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => setActivePillar(swiper.activeIndex)}
              slidesPerView={1}
              grabCursor
            >
              {WHY_PILLARS.map((pillar) => (
                <SwiperSlide key={pillar.id}>
                  <div>
                    <h3 className="font-poppins font-semibold text-[20px] sm:text-[24px] text-[#F06423] mb-4">
                      {pillar.title}
                    </h3>
                    <p className="font-poppins text-[15px] sm:text-[17px] leading-[1.65] text-white/80 max-w-[500px] mb-8">
                      {pillar.description}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#F06423] hover:bg-[#d95418] text-white font-poppins font-medium text-[13.5px] px-6 py-3 transition-all"
              >
                <span>Read More</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-2">
                {WHY_PILLARS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setActivePillar(idx);
                      pillarSwiperRef.current?.slideTo(idx);
                    }}
                    title={p.title}
                    className={`h-2.5 rounded-full transition-all ${
                      activePillar === idx
                        ? 'w-7 bg-[#F06423]'
                        : 'w-2.5 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Massive White InnoMark Footer */}
      <footer id="contact" className="bg-white text-[#111111] pt-14 px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto">
          <div className="mb-14">
            <InnoMarkWordmark variant="light-bg" className="w-full h-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14">
            <div className="md:col-span-6">
              <h3 className="font-akhand font-bold text-[40px] sm:text-[48px] leading-[0.95] text-[#111111] mb-4">
                Solving
                <br />
                What’s Next.
              </h3>
              <p className="font-poppins text-[13px] leading-[1.6] text-[#555555] max-w-[340px]">
                InnoMark is the go-to solution partner for brands solving meaningful
                business problems across the Middle East: from building a brand for
                life...
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-poppins font-semibold text-[12px] tracking-[0.15em] uppercase text-[#111111] mb-4">
                EXPLORE
              </h4>
              <ul className="space-y-2 font-poppins text-[13px] text-[#555555]">
                {FOOTER_EXPLORE.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="hover:text-[#F06423] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-poppins font-semibold text-[12px] tracking-[0.15em] uppercase text-[#111111] mb-4">
                THE SIX STAGES
              </h4>
              <ul className="space-y-2 font-poppins text-[13px] text-[#555555]">
                {FOOTER_STAGES.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="-mx-5 sm:-mx-8 bg-black text-white/60 py-4 px-5 sm:px-8">
          <div className="max-w-[1240px] mx-auto text-[11px] font-poppins">
            InnoMark Consulting FZCO &nbsp;|&nbsp; License No. 50951 &nbsp;|&nbsp; IFZA Business Park, DDP, Dubai, UAE
          </div>
        </div>
      </footer>
    </div>
  );
};
