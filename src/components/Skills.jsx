import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpenCheck,
  BrainCircuit,
  Database,
  Layout,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/portfolio';

const categoryIcons = {
  Terminal,
  BookOpenCheck,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
};

export default function Skills() {
  const [selected, setSelected] = useState('all');

  const visibleCategories =
    selected === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selected);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="section-eyebrow">Technical Skills</span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              Tools, foundations &amp;{' '}
              <span className="text-gradient">technologies.</span>
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Core languages, computer science fundamentals, full-stack frameworks, and machine
              learning libraries I work with.
            </p>
          </div>
        </motion.div>

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selected === 'all'}
            onClick={() => setSelected('all')}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
              selected === 'all'
                ? 'border-cyan-400/40 bg-gradient-to-r from-blue-500/20 via-cyan-500/15 to-violet-500/20 text-white shadow-glow-cyan'
                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-100'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selected === cat.id}
              onClick={() => setSelected(cat.id)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
                selected === cat.id
                  ? 'border-cyan-400/40 bg-gradient-to-r from-blue-500/20 via-cyan-500/15 to-violet-500/20 text-white shadow-glow-cyan'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-100'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIcons[category.icon] || Terminal;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="glass-card-hover group relative overflow-hidden rounded-2xl p-6"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${category.accent} opacity-60 blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300 transition-transform duration-300 group-hover:scale-105 group-hover:border-cyan-400/35">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="relative mt-5 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/chip flex flex-col rounded-xl border border-white/[0.08] bg-[#0B0D14]/80 px-3.5 py-2.5 transition-all duration-200 hover:border-cyan-400/35 hover:bg-white/[0.05]"
                    >
                      <span className="text-sm font-medium text-slate-100 transition-colors group-hover/chip:text-cyan-200">
                        {skill.name}
                      </span>
                      <span className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
