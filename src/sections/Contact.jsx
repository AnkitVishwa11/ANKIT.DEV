import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import SectionHeading from '../components/SectionHeading';
import { viewportOnce } from '../animations/variants';

const emailJsService = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const emailJsTemplate = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const isEmailJsConfigured = Boolean(emailJsService && emailJsTemplate && emailJsPublicKey);

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle'); // idle | sending | sent | error | unconfigured
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const emailDisplay = profile.social.email || profile.social.emailPlaceholder;

  const handleCopyEmail = async () => {
    if (!profile.social.email) return;
    try {
      await navigator.clipboard.writeText(profile.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 15)
      next.message = 'Please write a message of at least 15 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback('');
    if (!validate()) return;

    if (!isEmailJsConfigured) {
      setSubmitState('unconfigured');
      setFeedback(
        'Email delivery is not configured yet (no fake submission shown). Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env to enable real sending, or reach out via LinkedIn.'
      );
      return;
    }

    try {
      setSubmitState('sending');
      await emailjs.send(
        emailJsService,
        emailJsTemplate,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        { publicKey: emailJsPublicKey }
      );
      setSubmitState('sent');
      setFeedback('Message sent successfully! Thank you for reaching out.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitState('error');
      setFeedback('Failed to send your message. Please try again later or connect via LinkedIn.');
    }
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-bg/65 px-4 py-3 text-sm text-fg placeholder:text-muted/60 outline-none transition-colors focus:border-accent ${
      errors[field] ? 'border-rose-400/70' : 'hairline'
    }`;

  return (
    <section id="contact" className="relative py-24 sm:py-32 border-t hairline">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="09"
          label="Contact"
          title={
            <>
              Let’s build something <span className="text-accent">meaningful</span>.
            </>
          }
          description="Open to software developer roles, full-stack / IoT / robotics opportunities, internships, freelance projects, and collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent/10 text-accent">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <p className="mt-1 text-sm font-medium text-fg break-all">
                    {emailDisplay}
                  </p>
                  {profile.social.email ? (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      data-cursor="COPY"
                      className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy email'}</span>
                    </button>
                  ) : (
                    <p className="mt-2 font-mono text-[10px] text-amber-300/85">
                      Email not supplied — update <code>profile.social.email</code> in{' '}
                      <code>src/data/profile.js</code>.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group glass-card rounded-2xl p-6 flex items-center gap-4 transition-colors hover:border-accent/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-blue/35 bg-accent-blue/10 text-accent-blue">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  LinkedIn
                </p>
                <p className="mt-0.5 text-sm font-semibold text-fg group-hover:text-accent transition-colors truncate">
                  linkedin.com/in/ankit-vishwakarma-a6649129a
                </p>
              </div>
            </a>

            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              className="group glass-card rounded-2xl p-6 flex items-center gap-4 transition-colors hover:border-accent/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-secondary/35 bg-accent-secondary/10 text-accent-secondary">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  GitHub
                </p>
                <p className="mt-0.5 text-sm font-semibold text-fg group-hover:text-accent transition-colors">
                  github.com/{profile.githubUsername}
                </p>
              </div>
            </a>

            <div className="glass-card rounded-2xl p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted mb-3">
                Target Opportunities
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.targetOpportunities.map((opp) => (
                  <span
                    key={opp}
                    className="rounded-md border hairline bg-bg/55 px-2.5 py-1 font-mono text-[10px] text-fg/80"
                  >
                    {opp}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-5 corner-ticks"
          >
            {!isEmailJsConfigured && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3.5 text-xs text-amber-300/95 leading-relaxed">
                <Info className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  Form validation is live. To enable real email delivery, configure EmailJS environment variables (see <code>.env.example</code>).
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs text-muted">
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className={inputClass('name')}
                />
                {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs text-muted">
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={inputClass('email')}
                />
                {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-1.5 block font-mono text-xs text-muted">
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Opportunity, collaboration, or project inquiry"
                className={inputClass('subject')}
              />
              {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs text-muted">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, project, or idea..."
                className={`${inputClass('message')} resize-y`}
              />
              {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
            </div>

            {feedback && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                  submitState === 'sent'
                    ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
                    : submitState === 'unconfigured'
                    ? 'border-amber-400/35 bg-amber-400/10 text-amber-300'
                    : 'border-rose-400/35 bg-rose-400/10 text-rose-300'
                }`}
              >
                {submitState === 'sent' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitState === 'sending'}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition-all hover:brightness-110 disabled:opacity-60 glow-accent-sm"
            >
              <Send className="h-4 w-4" />
              <span>{submitState === 'sending' ? 'Sending...' : 'Send Message'}</span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
