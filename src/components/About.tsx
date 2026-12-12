import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { sectionReveal, staggerGrid, staggerItem } from '../motion/variants';

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-10 sm:py-16">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Sticky Narrative Card */}
          <motion.div
            variants={shouldReduceMotion ? undefined : sectionReveal}
            initial={shouldReduceMotion ? undefined : 'hidden'}
            whileInView={shouldReduceMotion ? undefined : 'visible'}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-6 sunroom-card p-7 sm:p-10 lg:sticky lg:top-24"
          >
            <p className="section-label mb-3">{siteConfig.about.label}</p>
            <h2 className="font-display text-[30px] sm:text-[38px] leading-[1.1] tracking-[-0.025em] font-medium text-[#141413] mb-6">
              From understanding the{' '}
              <span className="font-editorial italic font-normal text-[1.08em]">problem</span> to
              shipping the product.
            </h2>

            <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#6b6a66]">
              {siteConfig.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Sunroom-style 3-item Metadata Strip */}
            <div className="mt-8 pt-6 border-t border-[#e7e5df] grid grid-cols-3 gap-4">
              <div>
                <div className="text-[11.5px] text-[#9b9a95] mb-1">Based in</div>
                <div className="text-[13.5px] font-medium text-[#141413]">India</div>
              </div>
              <div>
                <div className="text-[11.5px] text-[#9b9a95] mb-1">Availability</div>
                <div className="text-[13.5px] font-medium text-[#141413]">Global</div>
              </div>
              <div>
                <div className="text-[11.5px] text-[#9b9a95] mb-1">Experience</div>
                <div className="text-[13.5px] font-medium text-[#141413]">10+ Years</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Three Visual Principles */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerGrid}
            initial={shouldReduceMotion ? undefined : 'hidden'}
            whileInView={shouldReduceMotion ? undefined : 'visible'}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-6 space-y-4"
          >
            {siteConfig.about.principles.map((principle) => (
              <motion.div
                key={principle.number}
                variants={shouldReduceMotion ? undefined : staggerItem}
                className="sunroom-card p-6 sm:p-8 transition-colors duration-300 hover:border-[#141413]/25"
              >
                <div className="flex items-baseline gap-4 mb-2.5">
                  <span className="font-editorial italic text-[24px] text-[#ff5b2e]">
                    {principle.number}
                  </span>
                  <h3 className="font-display text-[20px] sm:text-[22px] font-medium tracking-[-0.015em] text-[#141413]">
                    {principle.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.65] text-[#6b6a66] pl-0 sm:pl-10">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
