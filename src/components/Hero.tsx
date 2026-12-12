import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import {
  heroCtaReveal,
  heroFadeUp,
  heroStaggerContainer,
  imageReveal,
  staggerGrid,
  staggerItem,
} from '../motion/variants';

function useIndiaLocalTime() {
  const [timeParts, setTimeParts] = useState<{ hour: string; minute: string }>({
    hour: '--',
    minute: '--',
  });

  useEffect(() => {
    const update = () => {
      try {
        const parts = new Intl.DateTimeFormat('en-IN', {
          timeZone: siteConfig.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).formatToParts(new Date());
        const hour = parts.find((p) => p.type === 'hour')?.value ?? '--';
        const minute = parts.find((p) => p.type === 'minute')?.value ?? '--';
        setTimeParts({ hour, minute });
      } catch {
        setTimeParts({ hour: '--', minute: '--' });
      }
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return timeParts;
}

function BentoCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (!inView || shouldReduceMotion) return;
    const controls = animate(0, target, {
      duration: 1.0,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target, shouldReduceMotion]);

  return (
    <span ref={ref}>
      {shouldReduceMotion ? target : display}
      {suffix}
    </span>
  );
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { hour, minute } = useIndiaLocalTime();

  return (
    <section id="top" className="pt-4 pb-8 sm:pt-6 sm:pb-12">
      <div className="editorial-container">
        {/* Top Bento Row: Hero Intro Card (3 cols) + Portrait Card (2 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Main Hero Card */}
          <motion.div
            className="lg:col-span-3 sunroom-card p-7 sm:p-10 lg:p-11 flex flex-col justify-between"
            variants={shouldReduceMotion ? undefined : heroStaggerContainer}
            initial={shouldReduceMotion ? undefined : 'hidden'}
            animate={shouldReduceMotion ? undefined : 'visible'}
          >
            <div>
              {/* Eyebrow + Availability */}
              <motion.div
                variants={shouldReduceMotion ? undefined : heroFadeUp}
                className="flex flex-wrap items-center justify-between gap-3 mb-7"
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#ff5b2e]" aria-hidden="true" />
                  <span className="text-[12px] font-medium tracking-[0.06em] uppercase text-[#6b6a66]">
                    {siteConfig.hero.eyebrow} · {siteConfig.role}
                  </span>
                </div>
                {siteConfig.availability.available && (
                  <span className="lg:hidden inline-flex items-center gap-2 rounded-full bg-[#e3f5e8] px-3 py-1 text-[12px] font-medium text-[#17642f]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#1f9d4c] live-pulse"
                      aria-hidden="true"
                    />
                    Available
                  </span>
                )}
              </motion.div>

              {/* Sunroom-style Display Headline */}
              <motion.h1
                variants={shouldReduceMotion ? undefined : heroFadeUp}
                className="font-display text-[38px] sm:text-[48px] lg:text-[54px] leading-[1.04] tracking-[-0.03em] font-medium text-[#141413] mb-6"
              >
                {siteConfig.hero.headlinePrefix}
                <span className="font-editorial italic font-normal text-[1.12em]">
                  {siteConfig.hero.headlineEmphasis}
                </span>
                {siteConfig.hero.headlineSuffix}
              </motion.h1>

              <motion.p
                variants={shouldReduceMotion ? undefined : heroFadeUp}
                className="text-[16px] sm:text-[17.5px] leading-[1.6] text-[#6b6a66] max-w-[560px] mb-3"
              >
                {siteConfig.hero.description}
              </motion.p>

              <motion.p
                variants={shouldReduceMotion ? undefined : heroFadeUp}
                className="text-[14.5px] leading-[1.6] text-[#6b6a66] max-w-[540px] mb-8"
              >
                {siteConfig.hero.secondaryNote}
              </motion.p>
            </div>

            {/* Delayed CTAs + Location */}
            <motion.div
              variants={shouldReduceMotion ? undefined : heroCtaReveal}
              className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#e7e5df]"
            >
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-[14px] font-medium text-white transition-all duration-200 hover:bg-[#2c2c2a] active:scale-[0.98]"
                >
                  <span>{siteConfig.hero.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#e7e5df] bg-[#f4f3ef] px-6 py-3 text-[14px] font-medium text-[#141413] transition-all duration-200 hover:bg-[#e7e5df]/70"
                >
                  <span>{siteConfig.hero.secondaryCta}</span>
                  <ArrowDownRight className="h-4 w-4 text-[#6b6a66] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </div>

              <div className="inline-flex items-center gap-1.5 text-[13px] text-[#6b6a66]">
                <MapPin className="h-3.5 w-3.5 text-[#ff5b2e]" />
                <span>{siteConfig.location}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Portrait Card */}
          <motion.div
            className="lg:col-span-2 sunroom-card p-3 flex flex-col"
            variants={shouldReduceMotion ? undefined : imageReveal}
            initial={shouldReduceMotion ? undefined : 'hidden'}
            animate={shouldReduceMotion ? undefined : 'visible'}
          >
            <div className="relative h-full min-h-[340px] sm:min-h-[400px] w-full overflow-hidden rounded-[20px] bg-[#f4f3ef] border border-[#e7e5df]">
              {siteConfig.hero.portraitImage ? (
                <img
                  src={siteConfig.hero.portraitImage}
                  alt={siteConfig.hero.portraitAlt}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="section-label">Portrait</span>
                    <span className="rounded-full bg-white border border-[#e7e5df] px-3 py-1 text-[11.5px] font-medium text-[#141413]">
                      {siteConfig.experienceYears}
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center text-center py-6">
                    <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-[#e7e5df] bg-white">
                      <span className="font-editorial italic text-[38px] text-[#141413] leading-none">
                        SJ
                      </span>
                    </div>
                    <p className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#141413]">
                      {siteConfig.name}
                    </p>
                    <p className="mt-1 text-[13px] text-[#6b6a66]">
                      Full-Stack Developer &amp; Consultant
                    </p>
                  </div>

                  <div className="border-t border-[#e7e5df] pt-4 flex items-center justify-between text-[12px] text-[#6b6a66]">
                    <span>India · Global</span>
                    <span className="font-medium text-[#141413]">End-to-End</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Sunroom 5-Column Bento Strip */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerGrid}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'visible'}
          className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
        >
          {/* Card 1: Sunroom Daylight / Local Time Widget */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="sunroom-card p-5 flex flex-col justify-between min-h-[144px]"
          >
            <div className="flex items-center justify-between text-[12px] text-[#6b6a66]">
              <span>Local time</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#141413]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff5b2e]" aria-hidden="true" />
                IST
              </span>
            </div>

            {/* Sunroom Daylight Curve SVG */}
            <svg viewBox="0 0 200 48" className="w-full h-9 my-1" aria-hidden="true">
              <line
                x1="0"
                x2="200"
                y1="42"
                y2="42"
                stroke="#e7e5df"
                strokeWidth="1.5"
                strokeDasharray="2 5"
              />
              <path
                d="M 8 42 Q 100 -4 192 42"
                fill="none"
                stroke="#ff5b2e"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="112" cy="19" r="4" fill="#ff5b2e" />
            </svg>

            <div className="flex items-baseline justify-between">
              <span className="font-display text-[28px] font-medium tracking-[-0.03em] text-[#141413] leading-none">
                {hour}:{minute}
              </span>
              <span className="text-[12.5px] text-[#6b6a66]">India</span>
            </div>
          </motion.div>

          {/* Card 2: Experience Counter */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="sunroom-card p-5 flex flex-col justify-between min-h-[144px]"
          >
            <span className="text-[12px] text-[#6b6a66]">Experience</span>
            <div>
              <div className="font-display text-[36px] font-medium tracking-[-0.03em] text-[#141413] leading-none">
                <BentoCounter target={10} suffix="+" />
              </div>
              <div className="mt-1.5 text-[13px] text-[#6b6a66]">Years Experience</div>
            </div>
          </motion.div>

          {/* Card 3: Currently / Focus */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="sunroom-card p-5 flex flex-col justify-between min-h-[144px] sm:col-span-2 lg:col-span-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[#6b6a66]">Currently</span>
              <span className="h-2 w-2 rounded-full bg-[#1f9d4c] live-pulse" aria-hidden="true" />
            </div>
            <div>
              <div className="text-[14.5px] font-medium leading-snug text-[#141413]">
                Full-Stack &amp; Consulting
              </div>
              <div className="mt-1 text-[12.5px] text-[#6b6a66]">Select projects</div>
            </div>
          </motion.div>

          {/* Card 4: Selected Platforms Counter */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="sunroom-card p-5 flex flex-col justify-between min-h-[144px]"
          >
            <span className="text-[12px] text-[#6b6a66]">Shipped</span>
            <div>
              <div className="font-display text-[36px] font-medium tracking-[-0.03em] text-[#141413] leading-none">
                <BentoCounter target={8} suffix="+" />
              </div>
              <div className="mt-1.5 text-[13px] text-[#6b6a66]">Selected Platforms</div>
            </div>
          </motion.div>

          {/* Card 5: End-to-End */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="sunroom-card p-5 flex flex-col justify-between min-h-[144px]"
          >
            <span className="text-[12px] text-[#6b6a66]">Lifecycle</span>
            <div>
              <div className="font-editorial italic text-[28px] text-[#141413] leading-none">
                End-to-End
              </div>
              <div className="mt-2 text-[13px] text-[#6b6a66]">Product Development</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
