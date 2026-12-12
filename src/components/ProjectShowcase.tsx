import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Globe } from 'lucide-react';
import { additionalProjects, primaryProjects, type ProjectItem } from '../data/projects';
import { editorialEase, sectionReveal, staggerGrid, staggerItem } from '../motion/variants';

function ProjectVisual({ project }: { project: ProjectItem }) {
  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden rounded-[20px] border border-[#e7e5df]"
      style={{ backgroundColor: project.accentTone }}
    >
      {project.previewImage ? (
        <img
          src={project.previewImage}
          alt={`${project.name} — ${project.category} website preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-5 sm:p-6 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          {/* Minimal Domain Bar */}
          <div className="flex items-center justify-between gap-3 rounded-full border border-[#e7e5df] bg-white/90 px-4 py-1.5">
            <div className="flex items-center gap-2 text-[12px] font-medium text-[#6b6a66]">
              <Globe className="h-3.5 w-3.5 text-[#ff5b2e]" />
              <span>{project.domain}</span>
            </div>
            <span className="text-[11px] font-medium tracking-wider uppercase text-[#9b9a95]">
              {project.index}
            </span>
          </div>

          {/* Tasteful Branded Centerpiece */}
          <div className="my-auto flex flex-col items-center justify-center text-center px-3">
            <span className="font-editorial text-[32px] sm:text-[42px] leading-none text-[#141413]">
              {project.name}
            </span>
            <span className="mt-2 text-[11.5px] font-medium tracking-[0.06em] uppercase text-[#6b6a66]">
              {project.category}
            </span>
          </div>

          {/* Bottom Rule */}
          <div className="flex items-center justify-between border-t border-[#e7e5df] pt-3 text-[12px] text-[#6b6a66]">
            <span>Production Platform</span>
            <span className="inline-flex items-center gap-1 font-medium text-[#141413]">
              Visit <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      )}

      {/* Animated Hover Pill */}
      <div className="pointer-events-none absolute right-3.5 bottom-3.5 opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-[12.5px] font-medium text-white shadow-sm">
          View project
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

export function ProjectShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [leadProject, ...gridProjects] = primaryProjects;

  return (
    <section id="work" className="py-10 sm:py-16">
      <div className="editorial-container">
        {/* Section Header */}
        <motion.div
          variants={shouldReduceMotion ? undefined : sectionReveal}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <p className="section-label mb-2">SELECTED WORK</p>
            <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.03em] font-medium text-[#141413]">
              Selected{' '}
              <span className="font-editorial italic font-normal text-[1.08em]">work</span>
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#6b6a66] max-w-[400px]">
            Business platforms, SaaS products, e-commerce experiences and event ecosystems shipped to
            production.
          </p>
        </motion.div>

        {/* Lead Project (Full-Width Sunroom Showcase Card) */}
        {leadProject && (
          <motion.article
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: editorialEase }}
            className="mb-4"
          >
            <a
              href={leadProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group sunroom-card grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-4 sm:p-6 items-center transition-colors duration-300 hover:border-[#141413]/25"
            >
              <div className="lg:col-span-7">
                <ProjectVisual project={leadProject} />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between px-2 py-2">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[12px] font-medium text-[#9b9a95]">
                      {leadProject.index}
                    </span>
                    <span className="sunroom-pill px-3 py-1 text-[12px] font-medium text-[#6b6a66]">
                      {leadProject.category}
                    </span>
                  </div>

                  <h3 className="font-display text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.02em] font-medium text-[#141413] mb-3">
                    {leadProject.name}
                  </h3>

                  {leadProject.description && (
                    <p className="text-[15.5px] leading-[1.6] text-[#6b6a66] mb-6">
                      {leadProject.description}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-[#e7e5df] flex items-center justify-between">
                  <span className="text-[13px] text-[#6b6a66]">{leadProject.domain}</span>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#141413]">
                    <span>View project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </a>
          </motion.article>
        )}

        {/* Sunroom 2-Column Project Grid (Projects 02 - 05) */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerGrid}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {gridProjects.map((project) => (
            <motion.article
              key={project.id}
              variants={shouldReduceMotion ? undefined : staggerItem}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group sunroom-card flex flex-col justify-between p-4 sm:p-5 h-full transition-colors duration-300 hover:border-[#141413]/25"
              >
                <div>
                  <ProjectVisual project={project} />
                  <div className="px-1.5 pt-5 pb-3">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <h3 className="font-display text-[23px] font-medium tracking-[-0.02em] text-[#141413]">
                        {project.name}
                      </h3>
                      <span className="text-[12px] font-medium text-[#9b9a95]">
                        {project.index}
                      </span>
                    </div>

                    {project.description && (
                      <p className="text-[14.5px] leading-[1.6] text-[#6b6a66] mb-4">
                        {project.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mx-1.5 pt-3.5 border-t border-[#e7e5df] flex items-center justify-between gap-3">
                  <span className="sunroom-pill px-3 py-1 text-[12px] font-medium text-[#6b6a66] truncate">
                    {project.category}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[13.5px] font-medium text-[#141413]">
                    View
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            </motion.article>
          ))}
        </motion.div>

        {/* Secondary Selected Work (06 - 08) */}
        <div className="mt-10 sm:mt-12">
          <div className="flex items-center justify-between mb-5">
            <h3 className="section-label">ADDITIONAL SELECTED WORK</h3>
            <span className="text-[13px] text-[#6b6a66]">More production platforms</span>
          </div>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerGrid}
            initial={shouldReduceMotion ? undefined : 'hidden'}
            whileInView={shouldReduceMotion ? undefined : 'visible'}
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {additionalProjects.map((project) => (
              <motion.article
                key={project.id}
                variants={shouldReduceMotion ? undefined : staggerItem}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group sunroom-card flex flex-col justify-between p-4 h-full transition-colors duration-300 hover:border-[#141413]/25"
                >
                  <div>
                    <ProjectVisual project={project} />
                    <div className="px-1.5 pt-4 pb-2">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[12px] font-medium text-[#9b9a95]">
                          {project.index}
                        </span>
                        <span className="text-[12px] text-[#6b6a66]">{project.category}</span>
                      </div>
                      <h4 className="font-display text-[20px] font-medium tracking-[-0.015em] text-[#141413]">
                        {project.name}
                      </h4>
                    </div>
                  </div>

                  <div className="mx-1.5 mt-3 pt-3 border-t border-[#e7e5df] flex items-center justify-between text-[13px]">
                    <span className="text-[#6b6a66]">{project.domain}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#141413]">
                      Visit
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
