import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { educationItems, experienceRoles, skillGroups } from '../data/skills';
import { sectionReveal, staggerGrid, staggerItem } from '../motion/variants';

export function ExperienceSkills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-10 sm:py-16">
      <div className="editorial-container">
        {/* Sunroom /about#experience Header */}
        <motion.div
          variants={shouldReduceMotion ? undefined : sectionReveal}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <p className="section-label mb-2">EXPERIENCE</p>
            <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.03em] font-medium text-[#141413]">
              Six roles,{' '}
              <span className="font-editorial italic font-normal text-[1.08em]">10+ years</span>.
            </h2>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 sunroom-pill px-4 py-2 text-[13.5px] font-medium text-[#141413] transition-colors duration-200 hover:bg-white w-fit"
          >
            <span>Request my résumé</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#6b6a66] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        {/* Sunroom Role Table Card (Period | Role | What I did) */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerGrid}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          className="sunroom-card p-6 sm:p-8 lg:p-10 mb-4"
        >
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-8 pb-4 border-b border-[#e7e5df] text-[12px] font-medium uppercase tracking-[0.06em] text-[#9b9a95]">
            <div className="col-span-3">Period</div>
            <div className="col-span-4">Role</div>
            <div className="col-span-5">What I did</div>
          </div>

          {/* Role Rows */}
          <div className="divide-y divide-[#e7e5df]">
            {experienceRoles.map((item) => (
              <motion.div
                key={`${item.period}-${item.company}`}
                variants={shouldReduceMotion ? undefined : staggerItem}
                className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-8 py-6 first:pt-5 last:pb-1"
              >
                {/* Period */}
                <div className="md:col-span-3 text-[14px] font-medium text-[#141413] pt-0.5">
                  {item.period}
                </div>

                {/* Role & Company */}
                <div className="md:col-span-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-[18px] font-medium tracking-[-0.015em] text-[#141413]">
                      {item.role}
                    </h3>
                    {item.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e3f5e8] px-2.5 py-0.5 text-[11.5px] font-medium text-[#17642f]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#1f9d4c] live-pulse"
                          aria-hidden="true"
                        />
                        Now
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[13.5px] text-[#6b6a66]">
                    {item.company}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                </div>

                {/* What I did */}
                <div className="md:col-span-5">
                  <p className="text-[14.5px] leading-[1.65] text-[#6b6a66]">{item.summary}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sunroom-Style Education Card */}
        <motion.div
          variants={shouldReduceMotion ? undefined : sectionReveal}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          className="sunroom-card p-6 sm:p-8 mb-4"
        >
          <p className="section-label mb-5">EDUCATION</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 divide-y sm:divide-y-0 sm:divide-x divide-[#e7e5df]">
            {educationItems.map((edu, idx) => (
              <div
                key={edu.degree}
                className={`${idx > 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''}`}
              >
                <div className="font-display text-[18px] font-medium text-[#141413]">
                  {edu.degree}
                </div>
                <div className="mt-1 text-[14px] text-[#6b6a66]">{edu.institution}</div>
                <div className="mt-1.5 text-[12.5px] font-medium text-[#9b9a95]">{edu.year}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Typographic Technology Groups */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerGrid}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.category}
              variants={shouldReduceMotion ? undefined : staggerItem}
              className="sunroom-card p-6 sm:p-7 transition-colors duration-200 hover:border-[#141413]/25"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="section-label text-[#141413]">{group.category}</h3>
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff5b2e]" aria-hidden="true" />
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="sunroom-pill px-3 py-1.5 text-[13.5px] font-medium text-[#141413]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
