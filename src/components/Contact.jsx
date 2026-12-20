import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    }
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Anuj,\n\n${form.message || ''}\n\n— ${form.name || ''}${form.email ? ` (${form.email})` : ''}`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ type: 'submitting', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await response.json() : null;

      if (!response.ok) {
        const msg =
          data?.error ||
          `Message could not be sent (server returned HTTP ${response.status}). Start the contact backend and configure SMTP in .env, or use the email button below.`;
        setStatus({ type: 'error', message: msg });
        return;
      }

      setStatus({
        type: 'success',
        message: data?.message || 'Thank you! Your message has been sent successfully.',
      });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      // Honest failure reporting — NEVER show fake success!
      setStatus({
        type: 'error',
        message:
          'Unable to reach the contact backend server (/api/contact). Run `npm run server` with SMTP configured in .env, or open your email client directly below.',
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type === 'error' || status.type === 'success') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="section-eyebrow">Contact</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            Let&apos;s Build Something{' '}
            <span className="text-gradient">Together.</span>
          </h2>
          <p className="mt-3 text-base text-slate-400">
            I&apos;m always interested in discussing technology, software development, innovative
            ideas, and exciting opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex min-w-0 flex-1 items-center gap-3.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <p className="truncate text-sm font-medium text-white hover:text-cyan-300">
                    {personalInfo.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(personalInfo.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5">
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex min-w-0 flex-1 items-center gap-3.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-400/10 text-blue-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-white hover:text-blue-300">
                    {personalInfo.phone}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(personalInfo.phone, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* GitHub Card */}
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card-hover group flex items-center justify-between gap-3 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-white">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-white group-hover:text-cyan-300">
                    github.com/{personalInfo.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
            </a>

            {/* LinkedIn Editable Placeholder Card */}
            {personalInfo.linkedinUrl ? (
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card-hover group flex items-center justify-between gap-3 rounded-2xl p-5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-400/10 text-violet-300">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-violet-300">
                      Connect on LinkedIn
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>
            ) : (
              <div className="glass-card flex items-center justify-between gap-3 rounded-2xl border-dashed border-white/15 p-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/[0.08] text-violet-300/80">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-xs text-slate-400">
                      Editable placeholder — set{' '}
                      <code className="text-cyan-300/90">linkedinUrl</code> in{' '}
                      <code className="text-cyan-300/90">portfolio.js</code>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {copiedField && (
              <p className="pl-1 font-mono text-xs text-emerald-400">
                Copied {copiedField} to clipboard.
              </p>
            )}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    className={`w-full rounded-xl border bg-[#0B0D14]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none ${
                      errors.name ? 'border-rose-500/60' : 'border-white/10'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={`w-full rounded-xl border bg-[#0B0D14]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none ${
                      errors.email ? 'border-rose-500/60' : 'border-white/10'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Collaboration, internship, project discussion..."
                  className={`w-full rounded-xl border bg-[#0B0D14]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none ${
                    errors.subject ? 'border-rose-500/60' : 'border-white/10'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className={`w-full resize-y rounded-xl border bg-[#0B0D14]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none ${
                    errors.message ? 'border-rose-500/60' : 'border-white/10'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Status Feedback (Real success or real error — never fake) */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="space-y-3 rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/30 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-200 transition-colors hover:bg-amber-400/20"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open Prefilled Email in Mail App
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-500">
                  Submits securely to <code className="text-slate-400">/api/contact</code>.
                </p>
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.type === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
