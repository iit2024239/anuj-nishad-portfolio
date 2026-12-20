import { Activity, BellRing, Cpu, Layers, ShieldAlert, Waves } from 'lucide-react';

// Crisp code-rendered conceptual previews (zero fake stats, accuracy scores, or live metrics)
export default function ProjectVisual({ type }) {
  if (type === 'drift-sepsis') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#060912] p-5 sm:p-6">
        {/* Ambient glows */}
        <div className="pointer-events-none absolute -left-14 top-4 h-52 w-52 rounded-full bg-blue-600/22 blur-3xl" />
        <div className="pointer-events-none absolute -right-12 bottom-0 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/12 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle bg-[length:26px_26px] opacity-65" />

        {/* Header Row */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
            <Activity className="h-3.5 w-3.5" />
            DRIFT-SEPSIS Telemetry Preview
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-400">
            Conceptual Architecture
          </span>
        </div>

        {/* Subsystem Chips */}
        <div className="relative z-10 my-4 flex flex-1 flex-col justify-center gap-3.5">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { icon: Waves, label: 'ICU Stream', tone: 'text-cyan-300 border-cyan-400/20' },
              { icon: ShieldAlert, label: 'Drift Aware', tone: 'text-violet-300 border-violet-400/20' },
              { icon: Cpu, label: 'Threshold Opt.', tone: 'text-blue-300 border-blue-400/20' },
              { icon: BellRing, label: 'Alert Control', tone: 'text-sky-300 border-sky-400/20' },
            ].map(({ icon: Icon, label, tone }) => (
              <div
                key={label}
                className={`flex items-center gap-2 rounded-xl border bg-[#0D111C]/90 px-2.5 py-2 backdrop-blur-sm ${tone}`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate font-mono text-[10px] text-slate-200">{label}</span>
              </div>
            ))}
          </div>

          {/* Streaming Risk Curve + Adaptive Threshold Panel */}
          <div className="rounded-2xl border border-white/10 bg-[#0B0F1A]/90 p-3.5 sm:p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Streaming Risk Signal &amp; Adaptive Threshold
              </span>
              <div className="flex items-center gap-3 font-mono text-[9px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-3 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400" />
                  Risk Signal
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-0.5 w-3 border-t border-dashed border-violet-400" />
                  Threshold
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 420 132"
              className="h-32 w-full overflow-visible"
              role="img"
              aria-label="Conceptual streaming sepsis risk curve with adaptive threshold and drift markers"
            >
              <defs>
                <linearGradient id="sepsisRiskGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="52%" stopColor="#22D3EE" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
                <linearGradient id="sepsisRiskFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[24, 62, 100].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="420"
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
              ))}

              {/* Concept drift event vertical markers */}
              <line
                x1="146"
                y1="10"
                x2="146"
                y2="122"
                stroke="rgba(34,211,238,0.42)"
                strokeWidth="1.2"
                strokeDasharray="3 4"
              />
              <line
                x1="278"
                y1="10"
                x2="278"
                y2="122"
                stroke="rgba(167,139,250,0.45)"
                strokeWidth="1.2"
                strokeDasharray="3 4"
              />

              {/* Adaptive threshold step path */}
              <path
                d="M0 74 H146 V60 H278 V48 H420"
                fill="none"
                stroke="#A78BFA"
                strokeWidth="1.8"
                strokeDasharray="6 5"
                opacity="0.9"
              />

              {/* Area fill */}
              <path
                d="M0 100 C40 94, 72 80, 106 84 C132 88, 154 44, 184 50 C216 56, 244 76, 278 40 C310 14, 348 44, 382 32 C398 26, 410 28, 420 24 L420 124 L0 124 Z"
                fill="url(#sepsisRiskFill)"
              />

              {/* Streaming curve */}
              <path
                d="M0 100 C40 94, 72 80, 106 84 C132 88, 154 44, 184 50 C216 56, 244 76, 278 40 C310 14, 348 44, 382 32 C398 26, 410 28, 420 24"
                fill="none"
                stroke="url(#sepsisRiskGrad)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />

              {/* Drift pulse points */}
              <circle cx="146" cy="60" r="5" fill="#08090D" stroke="#22D3EE" strokeWidth="2.4" />
              <circle cx="278" cy="40" r="5" fill="#08090D" stroke="#A78BFA" strokeWidth="2.4" />
              <circle cx="420" cy="24" r="4" fill="#22D3EE" />
            </svg>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
              <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-300/90">
                Illustrative Diagram · Not Live Patient Metrics
              </span>
              <span className="font-mono text-[9px] text-slate-500">
                Drift-Shift Markers Shown
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Pipeline Stages */}
        <div className="relative z-10 flex flex-wrap gap-2">
          {[
            'ICU Data Stream',
            'Concept Drift Detection',
            'Adaptive Thresholding',
            'Cost-Sensitive Alerting',
          ].map((stage) => (
            <span
              key={stage}
              className="rounded-lg border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300"
            >
              {stage}
            </span>
          ))}
        </div>
      </div>
    );
  }

  // Personal Developer Portfolio Website preview
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#070910] p-5 sm:p-6">
      <div className="pointer-events-none absolute -left-10 -top-8 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-8 bottom-0 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle bg-[length:28px_28px] opacity-60" />

      <div className="relative z-10 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-violet-300">
          <Layers className="h-3 w-3" />
          Interactive Web Experience
        </div>
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-cyan-400/70" />
        </div>
      </div>

      {/* Layered glass browser preview */}
      <div className="relative z-10 my-4 flex flex-1 items-center justify-center">
        <div className="relative w-full max-w-[380px] rounded-2xl border border-white/15 bg-[#0C0F19]/90 p-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
            <span className="font-display text-xs font-semibold text-white">AN · Portfolio</span>
            <div className="flex gap-2">
              <span className="h-1.5 w-6 rounded-full bg-cyan-400/60" />
              <span className="h-1.5 w-6 rounded-full bg-white/15" />
              <span className="h-1.5 w-6 rounded-full bg-white/15" />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-3">
            <div className="col-span-2 space-y-2">
              <div className="h-3 w-3/4 rounded-md bg-gradient-to-r from-blue-400/80 via-cyan-300/70 to-violet-400/70" />
              <div className="h-2 w-full rounded bg-white/10" />
              <div className="h-2 w-5/6 rounded bg-white/10" />
              <div className="flex gap-1.5 pt-2">
                <span className="h-5 w-16 rounded-md bg-gradient-to-r from-blue-600 to-cyan-600" />
                <span className="h-5 w-14 rounded-md border border-white/15 bg-white/[0.05]" />
              </div>
            </div>
            <div className="flex items-center justify-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-blue-500/15 via-transparent to-violet-500/20 p-2">
              <div className="h-12 w-12 rounded-full border-2 border-blue-400/60 bg-blue-500/15" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap gap-2">
        {['React.js', 'Three.js', 'Tailwind CSS', 'Framer Motion'].map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
