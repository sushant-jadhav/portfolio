import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { sectionReveal } from '../motion/variants';

export function ProfileIntro() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-6 sm:py-10">
      <div className="editorial-container">
        <motion.div
          variants={shouldReduceMotion ? undefined : sectionReveal}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          className="sunroom-card p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-7">
            <p className="section-label mb-3">{siteConfig.profile.label}</p>
            <h2 className="font-display text-[28px] sm:text-[36px] leading-[1.12] tracking-[-0.025em] font-medium text-[#141413] mb-5">
              Building technology that makes{' '}
              <span className="font-editorial italic font-normal text-[1.08em]">business</span> work
              better.
            </h2>
            <div className="space-y-3.5 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#6b6a66] max-w-[590px]">
              {siteConfig.profile.description.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sunroom-card-muted p-6 sm:p-7 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="section-label">{siteConfig.profile.currentlyLabel}</span>
                  <span className="h-2 w-2 rounded-full bg-[#ff5b2e]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-[19px] font-medium leading-snug text-[#141413] mb-2.5">
                  {siteConfig.profile.currentlyTitle}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-[#6b6a66]">
                  {siteConfig.profile.currentlyDetail}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#e7e5df] flex items-center justify-between text-[12.5px] text-[#6b6a66]">
                <span>Lifecycle Coverage</span>
                <span className="font-medium text-[#141413]">Architecture → Operations</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
