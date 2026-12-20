import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Printer, X } from 'lucide-react';
import { educationList, personalInfo, projects, skillCategories } from '../data/portfolio';

export default function ResumeModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="glass-card flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-cyan-300" />
                <h2 id="resume-modal-title" className="font-display text-lg font-semibold text-white">
                  Resume Summary — {personalInfo.name}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-primary !px-3.5 !py-2 !text-xs"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Notice about uploading actual PDF */}
            <div className="border-b border-cyan-400/15 bg-cyan-500/[0.06] px-6 py-2.5 text-xs text-cyan-200">
              Preview generated strictly from verified portfolio details. To serve your official
              PDF directly, place it at{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5">
                public/resume/Anuj_Nishad_Resume.pdf
              </code>{' '}
              and set <code className="rounded bg-white/10 px-1.5 py-0.5">resumeUrl</code> in{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5">src/data/portfolio.js</code>.
            </div>

            {/* Printable Content */}
            <div
              id="printable-resume"
              className="overflow-y-auto p-6 text-slate-200 sm:p-8 print:text-slate-900"
            >
              <div className="border-b border-white/10 pb-4 print:border-slate-300">
                <h3 className="font-display text-2xl font-bold">{personalInfo.name}</h3>
                <p className="mt-1 text-sm text-cyan-300 print:text-blue-700">
                  {personalInfo.tagline}
                </p>
                <p className="mt-2 text-xs text-slate-400 print:text-slate-600">
                  {personalInfo.email} · {personalInfo.phone} · github.com/
                  {personalInfo.githubUsername} · {personalInfo.country}
                </p>
              </div>

              <div className="mt-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 print:text-slate-600">
                  Education
                </h4>
                {educationList.map((edu) => (
                  <div key={edu.id} className="mt-2 text-sm">
                    <p className="font-semibold">{edu.institution}</p>
                    <p className="text-slate-300 print:text-slate-700">
                      {edu.degree} in {edu.branch} — {edu.status} ({edu.rollNumber})
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 print:text-slate-600">
                  Technical Skills
                </h4>
                <div className="mt-2 space-y-1.5 text-sm">
                  {skillCategories.map((cat) => (
                    <p key={cat.id}>
                      <span className="font-semibold">{cat.title}:</span>{' '}
                      <span className="text-slate-300 print:text-slate-700">
                        {cat.skills.map((s) => s.name).join(', ')}
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 print:text-slate-600">
                  Featured Projects
                </h4>
                <div className="mt-2 space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id} className="text-sm">
                      <p className="font-semibold">{proj.fullTitle || proj.title}</p>
                      <p className="mt-0.5 text-xs text-slate-300 print:text-slate-700">
                        {proj.description}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-400 print:text-slate-600">
                        Tech: {proj.techStack.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
