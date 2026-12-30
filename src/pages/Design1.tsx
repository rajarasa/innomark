import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Handshake, Lightbulb, Rocket } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { HeroSection } from '../components/HeroSection';
import { ScrollRevealText } from '../components/ScrollRevealText';
import { InnoMarkWordmark } from '../components/InnoMarkWordmark';
import {
  MANIFESTO_TEXT,
  PAIN_POINTS,
  FRAMEWORK_STAGES,
  WHY_PILLARS,
} from '../data/innomarkData';

const MiniCubeIcon: React.FC = () => (
  <svg width="26" height="28" viewBox="0 0 26 28" fill="none" className="shrink-0 mt-0.5">
    <path d="M13 1L24 7.2V20.8L13 27L2 20.8V7.2L13 1Z" fill="#F06423" />
    <path d="M13 1L24 7.2L13 13.4L2 7.2L13 1Z" fill="#F7941D" />
    <path d="M13 13.4V27L24 20.8V7.2L13 13.4Z" fill="#D94E14" />
    <path
      d="M13 13.4L2 7.2M13 13.4L24 7.2M13 13.4V27M5.6 9.2L16.6 3M9.3 11.3L20.3 5.1M5.6 15.8V22.8M9.3 17.9V24.9M16.7 17.9V24.9M20.4 15.8V22.8"
      stroke="white"
      strokeOpacity="0.45"
      strokeWidth="0.7"
    />
  </svg>
);

const SubtleCubeSilhouette: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 100 112" fill="none" className={className} aria-hidden="true">
    <polygon points="50,2 96,28 50,54 4,28" fill="#DCDCDC" />
    <polygon points="4,28 50,54 50,108 4,82" fill="#CECECE" />
    <polygon points="96,28 50,54 50,108 96,82" fill="#C4C4C4" />
  </svg>
);

export const Design1: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);
  const [activePain, setActivePain] = useState<number>(4);
  const frameworkSwiperRef = useRef<SwiperType | null>(null);

  const handleStageSelect = (idx: number) => {
    setActiveStage(idx);
    frameworkSwiperRef.current?.slideTo(idx);
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] overflow-x-hidden">
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Manifesto + Does this sound familiar? */}
      <section id="about" className="relative py-20 sm:py-28 px-5 sm:px-8 bg-white overflow-hidden">
        <img
          src="/assets/arc-rings.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-10 -right-12 w-[260px] sm:w-[340px] opacity-90 z-0"
        />

        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7">
            <ScrollRevealText
              text={MANIFESTO_TEXT}
              className="font-poppins font-normal text-[22px] sm:text-[27px] leading-[1.42] tracking-[-0.01em] mb-10"
            />

            <h2 className="font-akhand font-bold text-[30px] sm:text-[36px] text-[#111111] mb-6">
              Does this sound familiar?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 mb-9">
              {PAIN_POINTS.map((item, idx) => {
                const isSelected = activePain === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePain(idx)}
                    className={`flex items-start gap-3.5 text-left p-3 rounded-2xl transition-all ${
                      isSelected
                        ? 'bg-[#FFF5EE] ring-1 ring-[#F06423]/25'
                        : 'hover:bg-[#F7F7F7]'
                    }`}
                  >
                    <MiniCubeIcon />
                    <span
                      className={`font-poppins text-[13.5px] leading-[1.5] transition-colors ${
                        isSelected ? 'text-[#111111] font-medium' : 'text-[#555555]'
                      }`}
                    >
                      {item.text}
                    </span>
                  </button>
                );
              })}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#F7C927] hover:bg-[#eab915] text-[#111111] font-poppins font-semibold text-[13.5px] px-7 py-3.5 transition-all shadow-sm hover:shadow"
            >
              <span>If any of this is you, let’s talk.</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right: Team Meeting Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65 }}
              className="w-full max-w-[440px] rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
            >
              <img
                src="/assets/team-meeting.png"
                alt="InnoMark consulting team collaborating"
                className="w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: The Next Stage Framework™ (Swiper + Vertical Pagination) */}
      <section id="framework" className="py-16 sm:py-24 px-5 sm:px-8 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <div className="text-center max-w-[700px] mx-auto mb-12">
            <h2 className="font-akhand font-bold text-[44px] sm:text-[56px] leading-none text-[#111111] mb-2">
              The Next Stage Framework™
            </h2>
            <p className="font-poppins font-medium text-[15px] sm:text-[17px] text-[#F06423] mb-4">
              Six stages. One partner, start to finish.
            </p>
            <p className="font-poppins text-[13.5px] leading-[1.6] text-[#666666]">
              Every brand we work with is somewhere on the same journey — discovering
              where they stand, building what represents them, reaching the right
              audience, launching for real, expanding into new ground, and eventually,
              exiting on their own terms. InnoMark stays with you across all six.
            </p>
          </div>

          <div className="relative flex items-center gap-4">
            <div className="flex-1 bg-[#EFEFEF] rounded-[32px] relative overflow-hidden">
              {/* Subtle geometric cube silhouettes matching Artboard 1 */}
              <SubtleCubeSilhouette className="pointer-events-none select-none absolute -top-6 left-[42%] w-28 opacity-40" />
              <SubtleCubeSilhouette className="pointer-events-none select-none absolute bottom-4 left-[36%] w-24 opacity-35" />
              <SubtleCubeSilhouette className="pointer-events-none select-none absolute -bottom-10 right-[10%] w-36 opacity-35" />

              <Swiper
                onSwiper={(swiper) => {
                  frameworkSwiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => setActiveStage(swiper.activeIndex)}
                slidesPerView={1}
                spaceBetween={24}
                grabCursor
                className="w-full"
              >
                {FRAMEWORK_STAGES.map((stage, idx) => (
                  <SwiperSlide key={stage.id}>
                    <div className="p-8 sm:p-14 min-h-[380px] sm:min-h-[430px] flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
                      <div className="max-w-[420px]">
                        <span className="inline-block font-poppins text-[11px] uppercase tracking-[0.2em] text-[#F06423] font-semibold mb-2">
                          Stage 0{idx + 1} of 06
                        </span>
                        <h3 className="font-akhand font-bold text-[56px] sm:text-[72px] leading-[0.95] text-[#111111] mb-3">
                          {stage.title}
                        </h3>
                        <p className="font-poppins text-[15px] sm:text-[17px] text-[#555555] leading-[1.5] mb-7">
                          {stage.subtitle}
                        </p>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-2 rounded-full bg-[#F06423] hover:bg-[#d95418] text-white font-poppins font-medium text-[13.5px] px-6 py-3 transition-all shadow-sm"
                        >
                          <span>Explore the Framework</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>

                      <div className="w-[260px] sm:w-[340px] lg:w-[380px] shrink-0">
                        <img
                          src={idx === 0 ? '/assets/cube-lightbulb.png' : '/assets/cube-lightbulb-2.png'}
                          alt={`${stage.title} — Glowing Glass Cube`}
                          className="w-full h-auto object-contain select-none"
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Vertical 6-dot pagination on the right */}
            <div className="hidden sm:flex flex-col items-center gap-2.5">
              {FRAMEWORK_STAGES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Stage ${idx + 1}: ${s.title}`}
                  onClick={() => handleStageSelect(idx)}
                  className={`w-2.5 rounded-full transition-all ${
                    activeStage === idx
                      ? 'h-7 bg-[#F06423]'
                      : 'h-2.5 bg-[#D4D4D4] hover:bg-[#F06423]/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Mobile stage selector */}
          <div className="flex sm:hidden justify-center gap-2 mt-5">
            {FRAMEWORK_STAGES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={s.title}
                onClick={() => handleStageSelect(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  activeStage === idx ? 'w-7 bg-[#F06423]' : 'w-2.5 bg-[#D4D4D4]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Why InnoMark */}
      <section id="why" className="py-16 sm:py-24 px-5 sm:px-8 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <h2 className="font-akhand font-bold text-[44px] sm:text-[54px] text-center text-[#111111] mb-12">
            Why InnoMark
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_PILLARS.map((pillar, idx) => {
              const isHighlight = idx === 1;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative bg-[#EDEDED] rounded-[24px] p-8 pt-10 flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div
                    className={`absolute top-4 right-4 w-12 h-12 rounded-xl flex items-center justify-center ${
                      isHighlight
                        ? 'bg-[#F06423] text-white'
                        : 'bg-[#D6D6D6] text-[#333333]'
                    }`}
                  >
                    {pillar.icon === 'handshake' && <Handshake className="w-6 h-6" />}
                    {pillar.icon === 'lightbulb' && <Lightbulb className="w-6 h-6" />}
                    {pillar.icon === 'rocket' && <Rocket className="w-6 h-6" />}
                  </div>

                  <div>
                    <h3 className="font-akhand font-bold text-[28px] sm:text-[32px] leading-[1.05] text-[#111111] pr-14 mb-4">
                      {pillar.title}
                    </h3>
                    <p className="font-poppins text-[13.5px] leading-[1.65] text-[#555555]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-black/10">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 font-poppins font-medium text-[13.5px] text-[#F06423] hover:gap-3 transition-all"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: CTA Banner + Orange Wave Footer */}
      <section id="contact" className="pt-10 bg-white">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 relative z-10 -mb-14">
          <div className="relative bg-[#EAEAEA] rounded-[32px] py-16 sm:py-20 px-6 text-center shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden">
            <SubtleCubeSilhouette className="pointer-events-none select-none absolute -top-4 left-6 w-32 opacity-35" />
            <SubtleCubeSilhouette className="pointer-events-none select-none absolute -bottom-6 right-8 w-36 opacity-35" />

            <h2 className="font-akhand font-bold text-[44px] sm:text-[62px] leading-none text-[#111111] mb-3 relative z-10">
              We’re ready to start there.
            </h2>
            <p className="font-poppins text-[15px] sm:text-[17px] text-[#333333] mb-8 relative z-10">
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
        </div>

        {/* Orange Wave Gradient Footer */}
        <footer className="relative bg-gradient-to-br from-[#F06423] via-[#F47B20] to-[#F7A61B] text-white pt-28 pb-14 px-5 sm:px-8 overflow-hidden">
          {/* Subtle decorative wave lines */}
          <svg
            viewBox="0 0 1440 320"
            fill="none"
            className="pointer-events-none select-none absolute bottom-0 left-0 w-full h-full opacity-20"
            preserveAspectRatio="none"
          >
            <path
              d="M0,192 C320,280 620,80 960,180 C1200,250 1350,160 1440,120"
              stroke="white"
              strokeWidth="1.5"
            />
            <path
              d="M0,230 C360,310 660,110 1000,210 C1240,280 1370,190 1440,155"
              stroke="white"
              strokeWidth="1"
            />
          </svg>

          <div className="max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 relative z-10">
            <div className="lg:col-span-4">
              <InnoMarkWordmark variant="white" className="h-10 w-auto mb-4" />
              <p className="font-poppins text-[12.5px] leading-[1.6] text-white/90 max-w-[270px]">
                InnoMark is the go-to solution partner for brands solving meaningful
                business problems across the Middle East: from building a brand for
                life...
              </p>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-poppins font-semibold text-[14px] mb-4">Information</h4>
              <ul className="space-y-2 font-poppins text-[13px] text-white/85">
                <li><a href="#hero" className="hover:text-white">Home</a></li>
                <li><a href="#about" className="hover:text-white">About Us</a></li>
                <li><a href="#framework" className="hover:text-white">Framework</a></li>
                <li><a href="#why" className="hover:text-white">Services</a></li>
                <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-poppins font-semibold text-[14px] mb-4">Information</h4>
              <ul className="space-y-2 font-poppins text-[13px] text-white/85">
                <li><a href="#framework" className="hover:text-white">Discover</a></li>
                <li><a href="#framework" className="hover:text-white">Build</a></li>
                <li><a href="#framework" className="hover:text-white">Reach</a></li>
                <li><a href="#framework" className="hover:text-white">Launch</a></li>
                <li><a href="#framework" className="hover:text-white">Expand</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-poppins font-semibold text-[14px] mb-4">Contact</h4>
              <p className="font-poppins text-[13px] leading-[1.7] text-white/90">
                InnoMark Consulting FZCO
                <br />
                License No. 50951
                <br />
                IFZA Business Park, DDP
                <br />
                Dubai, UAE
              </p>
              <p className="font-poppins font-bold text-[15px] mt-3">+00 000 000</p>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
};
