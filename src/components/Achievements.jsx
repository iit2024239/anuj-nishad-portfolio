import { motion } from 'framer-motion';
import {
  Award,
  Code2,
  GitPullRequest,
  GraduationCap,
  PlusCircle,
  Trophy,
} from 'lucide-react';
import { achievementSections } from '../data/portfolio';

const iconMap = {
  Trophy,
  Code2,
  Award,
  GraduationCap,
  GitPullRequest,
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="section-eyebrow">Experience &amp; Achievements</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            Verified milestones &amp;{' '}
            <span className="text-gradient">credentials.</span>
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Dedicated sections ready for verified accomplishments. No fabricated awards, ratings,
            or credentials are displayed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {achievementSections.map((sec, idx) => {
            const Icon = iconMap[sec.icon] || Award;
            const hasItems = sec.items && sec.items.length > 0;

            return (
              <motion.div
                key={sec.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`glass-card rounded-2xl p-6 transition-all duration-300 ${sec.borderGlow} ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] ${sec.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {sec.title}
                    </h3>
                  </div>

                  {!hasItems && (
                    <span className="rounded-full border border-dashed border-white/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Editable
                    </span>
                  )}
                </div>

                {hasItems ? (
                  <ul className="mt-5 space-y-3">
                    {sec.items.map((item) => (
                      <li
                        key={item.title}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-white">{item.title}</p>
                          {item.date && (
                            <span className="shrink-0 font-mono text-[11px] text-slate-400">
                              {item.date}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            {item.description}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-dashed border-white/10 bg-[#0B0D14]/60 p-4">
                    <PlusCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    <p className="text-xs leading-relaxed text-slate-400">
                      {sec.placeholderNote}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
