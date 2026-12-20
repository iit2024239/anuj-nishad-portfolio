import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationList } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="section-eyebrow">Education</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            Academic <span className="text-gradient">foundation.</span>
          </h2>
        </motion.div>

        <div className="relative pl-8 sm:pl-12">
          {/* Vertical glowing timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-cyan-400/70 via-blue-500/40 to-violet-500/10 sm:left-4"
          />

          {educationList.map((edu) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="relative"
            >
              {/* Glowing timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#08090D] shadow-glow-cyan sm:-left-[37px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              </span>

              <div className="glass-card-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-violet-500/20 text-cyan-300">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-base font-medium text-blue-300">
                        {edu.degree} — {edu.branch}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-300">
                    <Calendar className="h-3.5 w-3.5" />
                    {edu.status}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-5 text-sm text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-blue-400" />
                    {edu.location}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    Enrollment ID:{' '}
                    <span className="text-slate-200">{edu.rollNumber}</span>
                  </span>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-5">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Relevant Coursework &amp; Focus Areas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
