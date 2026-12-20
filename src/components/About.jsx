import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  UserRound,
} from 'lucide-react';
import { aboutPillars, personalInfo } from '../data/portfolio';

const iconMap = {
  Code2,
  Cpu,
  Layers,
  BrainCircuit,
};

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="section-eyebrow">About Me</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            Engineering ideas into{' '}
            <span className="text-gradient">reliable software.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Profile Image Area + Academic Identity Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="glass-card group relative overflow-hidden rounded-3xl border border-blue-500/20 p-6 transition-all duration-500 hover:border-blue-400/40">
              <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-blue-500/18 blur-3xl" />

              <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-2xl border border-blue-400/30 bg-[#0B0D14] shadow-[0_0_28px_-10px_rgba(59,130,246,0.45)] ring-1 ring-white/5">
                {personalInfo.profileImageUrl ? (
                  <img
                    src={personalInfo.profileImageUrl}
                    alt={`${personalInfo.name} — ${personalInfo.collegeShort}`}
                    className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-600/10 via-[#0B0D14] to-violet-600/10 p-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-400/25 bg-blue-500/10">
                      <UserRound className="h-10 w-10 text-blue-300" />
                    </div>
                    <p className="mt-4 font-display text-lg font-semibold text-white">
                      {personalInfo.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      B.Tech IT · {personalInfo.academicYear}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <div>
                    <p className="font-medium text-slate-100">{personalInfo.college}</p>
                    <p className="text-xs text-slate-400">
                      {personalInfo.degree} in {personalInfo.branch} · {personalInfo.academicYear}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-blue-400" />
                  <p className="text-slate-300">
                    Prayagraj, {personalInfo.country} · Open to Software &amp; ML opportunities
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: Personal Introduction + Focus Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-[17px]">
              <p>
                I am <span className="font-semibold text-white">Anuj Nishad</span>, a 3rd-year{' '}
                <span className="text-slate-100">Bachelor of Technology (B.Tech)</span> student
                specializing in <span className="text-slate-100">Information Technology</span> at
                the{' '}
                <span className="text-slate-100">
                  Indian Institute of Information Technology, Allahabad (IIIT Allahabad)
                </span>
                .
              </p>
              <p>
                My core academic and engineering focus sits at the intersection of{' '}
                <span className="text-cyan-300">software engineering</span>,{' '}
                <span className="text-cyan-300">Data Structures &amp; Algorithms</span>,{' '}
                <span className="text-cyan-300">full-stack web development</span>, and{' '}
                <span className="text-cyan-300">machine learning</span>. I care deeply about
                understanding how systems work under the hood and translating that understanding
                into clean, maintainable, real-world applications.
              </p>
              <p>
                Whether analyzing streaming ICU healthcare data for drift-aware risk modeling or
                designing responsive full-stack web interfaces, I approach every project with
                structured problem-solving, curiosity, and a commitment to continuously learning
                modern technologies.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutPillars.map((pillar, idx) => {
                const Icon = iconMap[pillar.icon] || Code2;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="glass-card-hover rounded-2xl p-5"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-gradient-to-br from-blue-500/15 to-violet-500/15">
                      <Icon className="h-5 w-5 text-cyan-300" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
