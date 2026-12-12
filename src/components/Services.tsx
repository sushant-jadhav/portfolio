import { motion, useReducedMotion } from 'framer-motion';
import { servicesData } from '../data/services';
import { sectionReveal, staggerGrid, staggerItem } from '../motion/variants';

export function Services() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="py-10 sm:py-16">
      <div className="editorial-container">
        <motion.div
          variants={shouldReduceMotion ? undefined : sectionReveal}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-[660px] mb-8 sm:mb-10"
        >
          <p className="section-label mb-2">SERVICES</p>
          <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.03em] font-medium text-[#141413]">
            How I can help bring your{' '}
            <span className="font-editorial italic font-normal text-[1.08em]">next idea</span> to
            life.
          </h2>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : staggerGrid}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4"
        >
          {servicesData.map((service) => (
            <motion.div
              key={service.number}
              variants={shouldReduceMotion ? undefined : staggerItem}
              className="group sunroom-card p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#141413]/25 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-editorial italic text-[26px] leading-none text-[#ff5b2e]">
                    {service.number}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full bg-[#e7e5df] transition-colors duration-300 group-hover:bg-[#ff5b2e]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-display text-[22px] font-medium tracking-[-0.015em] text-[#141413] mb-2.5">
                  {service.title}
                </h3>

                <p className="text-[14.5px] leading-[1.6] text-[#6b6a66] mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-5 border-t border-[#e7e5df]">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#9b9a95] mb-3">
                  Includes
                </p>
                <ul className="space-y-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="text-[14px] text-[#141413] flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#9b9a95]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
