import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { sectionReveal } from '../motion/variants';

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ContactFooter() {
  const shouldReduceMotion = useReducedMotion();
  const { links } = siteConfig.contact;

  const emailHref = links.email ? `mailto:${links.email}` : undefined;

  const channels = [
    {
      label: 'Email',
      value: links.email || 'Configure email in siteConfig.ts',
      href: emailHref,
      icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: links.linkedinUrl ? 'View profile' : 'Configure LinkedIn in siteConfig.ts',
      href: links.linkedinUrl || undefined,
      icon: LinkedInIcon,
      external: true,
    },
    // {
    //   label: 'GitHub',
    //   value: links.githubUrl ? 'View repositories' : 'Configure GitHub in siteConfig.ts',
    //   href: links.githubUrl || undefined,
    //   icon: GitHubIcon,
    //   external: true,
    // },
    // {
    //   label: 'WhatsApp',
    //   value: links.whatsappNumber ? 'Direct message' : 'Configure WhatsApp in siteConfig.ts',
    //   href: whatsappHref,
    //   icon: MessageCircle,
    //   external: true,
    // },
  ];

  return (
    <footer id="contact" className="pt-10 sm:pt-16 pb-12">
      <div className="editorial-container">
        {/* Sunroom-Style Final CTA Card */}
        <motion.div
          variants={shouldReduceMotion ? undefined : sectionReveal}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          className="sunroom-card p-7 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left CTA Copy */}
            <div className="lg:col-span-7">
              {siteConfig.availability.available && (
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#e3f5e8] px-3.5 py-1.5 text-[12.5px] font-medium text-[#17642f]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#1f9d4c] live-pulse"
                    aria-hidden="true"
                  />
                  {siteConfig.availability.status}
                </div>
              )}

              <h2 className="font-display text-[34px] sm:text-[46px] lg:text-[50px] leading-[1.06] tracking-[-0.03em] font-medium text-[#141413] mb-5">
                Have an idea{' '}
                <span className="font-editorial italic font-normal text-[1.08em]">
                  worth building
                </span>
                ?
              </h2>

              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#6b6a66] max-w-[540px] mb-8">
                {siteConfig.contact.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {emailHref ? (
                  <a
                    href={emailHref}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#141413] px-7 py-3.5 text-[14.5px] font-medium text-white transition-all duration-200 hover:bg-[#2c2c2a] active:scale-[0.98]"
                  >
                    <span>{siteConfig.contact.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <a
                    href="#contact-channels"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#141413] px-7 py-3.5 text-[14.5px] font-medium text-white transition-all duration-200 hover:bg-[#2c2c2a] active:scale-[0.98]"
                  >
                    <span>{siteConfig.contact.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}

                <span className="inline-flex items-center gap-2 text-[13.5px] text-[#6b6a66]">
                  <MapPin className="h-3.5 w-3.5 text-[#ff5b2e]" />
                  {siteConfig.contact.locationLabel}
                </span>
              </div>
            </div>

            {/* Right Contact Channels */}
            <div id="contact-channels" className="lg:col-span-5 space-y-2.5">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const content = (
                  <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#e7e5df] bg-[#f4f3ef] px-5 py-3.5 transition-colors duration-200 hover:border-[#141413]/25 hover:bg-[#efeeea]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e7e5df] bg-white text-[#141413]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-[#6b6a66]">
                          {channel.label}
                        </div>
                        <div className="text-[14px] font-medium text-[#141413] truncate">
                          {channel.value}
                        </div>
                      </div>
                    </div>
                    {channel.href && (
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6b6a66]" />
                    )}
                  </div>
                );

                return channel.href ? (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="block"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={channel.label} aria-disabled="true">
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Refined Bottom Bar */}
        <div className="mt-8 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#6b6a66]">
          <p>{siteConfig.footer.copyright}</p>
          <p>{siteConfig.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
