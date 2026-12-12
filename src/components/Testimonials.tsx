import { motion, useReducedMotion } from 'framer-motion';
import { testimonialsConfig } from '../data/testimonials';
import { sectionReveal, staggerGrid, staggerItem } from '../motion/variants';

export function Testimonials() {
  const shouldReduceMotion = useReducedMotion();

  if (!testimonialsConfig.enabled || testimonialsConfig.items.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-24 border-t border-[#DEDDD6]">
      <div className="editorial-container">
        <motion.div
          variants={shouldReduceMotion ? undefined : sectionReveal}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          className="mb-12"
        >
          <p className="section-label mb-3">TESTIMONIALS</p>
          <h2 className="text-[32px] sm:text-[40px] leading-[1.15] tracking-[-0.025em] font-medium text-[#242421]">
            {testimonialsConfig.heading}
          </h2>
          <p className="mt-2 text-[15.5px] text-[#77766F]">{testimonialsConfig.subheading}</p>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : staggerGrid}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonialsConfig.items.map((item, idx) => (
            <motion.blockquote
              key={idx}
              variants={shouldReduceMotion ? undefined : staggerItem}
              className="editorial-card p-7 flex flex-col justify-between"
            >
              <p className="text-[16px] leading-[1.65] text-[#242421] mb-6">“{item.quote}”</p>
              <footer className="pt-4 border-t border-[#DEDDD6]">
                <div className="text-[14.5px] font-medium text-[#242421]">{item.author}</div>
                <div className="text-[13px] text-[#77766F]">
                  {item.role}, {item.company}
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

