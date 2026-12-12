import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { editorialEase, sectionReveal, staggerGrid, staggerItem } from '../motion/variants';

export function WorkingApproach() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-10 sm:py-16">
      <div className="editorial-container">
        <div className="sunroom-card p-7 sm:p-10 lg:p-12">
          <motion.div
            variants={shouldReduceMotion ? undefined : sectionReveal}
            initial={shouldReduceMotion ? undefined : 'hidden'}
            whileInView={shouldReduceMotion ? undefined : 'visible'}
            viewport={{ once: true, margin: '-80px' }}
            className="mb-10 sm:mb-12"
          >
            <p className="section-label mb-2">{siteConfig.process.label}</p>
            <h2 className="font-display text-[28px] sm:text-[36px] leading-[1.12] tracking-[-0.025em] font-medium text-[#141413] max-w-[620px]">
              {siteConfig.process.heading}
            </h2>
          </motion.div>

          {/* Desktop Horizontal / Mobile Vertical Timeline */}
          <div className="relative">
            {/* Desktop Animated Connecting Line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[21px] left-0 right-0 h-[1.5px] bg-[#e7e5df]"
            >
              <motion.div
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease: editorialEase }}
                className="h-full w-full origin-left bg-[#ff5b2e]"
              />
            </div>

            {/* Mobile Vertical Connecting Line */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute top-3 bottom-3 left-[17px] w-[1.5px] bg-[#e7e5df]"
            >
              <motion.div
                initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease: editorialEase }}
                className="h-full w-full origin-top bg-[#ff5b2e]"
              />
            </div>

            <motion.div
              variants={shouldReduceMotion ? undefined : staggerGrid}
              initial={shouldReduceMotion ? undefined : 'hidden'}
              whileInView={shouldReduceMotion ? undefined : 'visible'}
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-7 lg:gap-6 relative"
            >
              {siteConfig.process.steps.map((step) => (
                <motion.div
                  key={step.number}
                  variants={shouldReduceMotion ? undefined : staggerItem}
                  className="flex lg:flex-col items-start gap-4 lg:gap-4"
                >
                  <div className="relative z-10 flex h-9 w-9 lg:h-11 lg:w-11 shrink-0 items-center justify-center rounded-full border border-[#e7e5df] bg-[#f4f3ef] text-[13px] font-medium text-[#141413]">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="font-display text-[18px] sm:text-[19px] font-medium text-[#141413] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-[#6b6a66]">{step.summary}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
