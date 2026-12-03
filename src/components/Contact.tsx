import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [mailtoPrepared, setMailtoPrepared] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please specify a role or subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subjectText = `[Portfolio Inquiry] ${form.subject.trim()} — from ${form.name.trim()}`;
    const bodyText = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nSubject / Role: ${form.subject.trim()}\n\nMessage:\n${form.message.trim()}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    setMailtoPrepared(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-[#FCF9FF] dark:bg-[#100D1B] relative overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Turn Data Into Impact."
          description="I'm interested in opportunities where I can apply my skills in Data Analytics, Business Intelligence, Microsoft Fabric, and Machine Learning. Let's connect and explore how I can contribute to your organization."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Channels & Resume Card */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-3xl p-6 sm:p-7 editorial-card space-y-5">
              <div>
                <h3 className="font-display font-bold text-lg text-[#100D1B] dark:text-[#FFF9FF]">
                  Direct Contact Channels
                </h3>
                <p className="mt-1 text-sm text-[#4C3F63] dark:text-[#C8BED8]">
                  Available for entry-level Data Analyst, Power BI Developer, BI Analyst, and Microsoft Fabric Analytics Engineer roles.
                </p>
              </div>

              {/* Email */}
              <div className="p-4 rounded-2xl bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A855F7]/15 text-[#9333EA] dark:text-[#A855F7] border border-[#A855F7]/30">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#6C5D85] dark:text-[#F5C477]">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-[#100D1B] dark:text-[#FFF9FF] truncate group-hover:text-[#9333EA] dark:group-hover:text-[#FF805C] transition-colors">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="p-2 rounded-lg text-[#6C5D85] dark:text-[#C8BED8] hover:text-[#9333EA] dark:hover:text-[#FF805C] hover:bg-white dark:hover:bg-[#251D3A] transition-colors cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-[#F5C477]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Click-to-call Phone */}
              <a
                href={PROFILE.phoneHref}
                className="p-4 rounded-2xl bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] flex items-center gap-3 hover:border-[#A855F7] dark:hover:border-[#D946EF] transition-colors group"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF805C]/15 text-[#E85D38] dark:text-[#FF805C] border border-[#FF805C]/35">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#6C5D85] dark:text-[#F5C477]">
                    Phone (Click to Call)
                  </p>
                  <p className="text-sm font-semibold text-[#100D1B] dark:text-[#FFF9FF] group-hover:text-[#9333EA] dark:group-hover:text-[#FF805C] transition-colors tabular-nums">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="p-4 rounded-2xl bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5C477]/18 text-[#B97A1B] dark:text-[#F5C477] border border-[#F5C477]/35">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#6C5D85] dark:text-[#F5C477]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[#100D1B] dark:text-[#FFF9FF]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              {/* Action Buttons: LinkedIn, GitHub, Download Resume */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-champagne"
                >
                  <Linkedin className="w-4 h-4 text-[#9333EA] dark:text-[#A855F7]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold btn-champagne"
                >
                  <Github className="w-4 h-4 text-[#9333EA] dark:text-[#D946EF]" />
                  <span>GitHub</span>
                </a>
              </div>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl text-sm font-semibold btn-plum"
              >
                <Download className="w-4 h-4 text-[#FFF9FF]" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Validated Contact Form (with honest mailto fallback) */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl p-6 sm:p-8 editorial-card space-y-5"
            >
              <div>
                <h3 className="font-display font-bold text-xl text-[#100D1B] dark:text-[#FFF9FF]">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#4C3F63] dark:text-[#C8BED8]">
                  Submitting validates your details and opens your default email client pre-addressed to{' '}
                  <span className="font-mono text-[#9333EA] dark:text-[#F5C477]">
                    {PROFILE.email}
                  </span>
                  .
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4C3F63] dark:text-[#C8BED8] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, name: e.target.value }));
                      if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                    }}
                    placeholder="Recruiter or Hiring Manager Name"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-[#FCF9FF] dark:bg-[#1B1530] border ${
                      errors.name
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-[#E4D7F5] dark:border-[#45345D] focus:ring-[#A855F7]/35 focus:border-[#D946EF]'
                    } text-[#100D1B] dark:text-[#FFF9FF] placeholder:text-[#6C5D85] dark:placeholder:text-[#C8BED8]/55 focus:outline-none focus:ring-2`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4C3F63] dark:text-[#C8BED8] mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, email: e.target.value }));
                      if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                    }}
                    placeholder="name@company.com"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-[#FCF9FF] dark:bg-[#1B1530] border ${
                      errors.email
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-[#E4D7F5] dark:border-[#45345D] focus:ring-[#A855F7]/35 focus:border-[#D946EF]'
                    } text-[#100D1B] dark:text-[#FFF9FF] placeholder:text-[#6C5D85] dark:placeholder:text-[#C8BED8]/55 focus:outline-none focus:ring-2`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4C3F63] dark:text-[#C8BED8] mb-1.5"
                >
                  Subject / Opportunity Role
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, subject: e.target.value }));
                    if (errors.subject) setErrors((er) => ({ ...er, subject: undefined }));
                  }}
                  placeholder="e.g. Junior Data Analyst / Power BI Developer Opportunity"
                  className={`w-full px-4 py-3 rounded-xl text-sm bg-[#FCF9FF] dark:bg-[#1B1530] border ${
                    errors.subject
                      ? 'border-rose-500 focus:ring-rose-500/30'
                      : 'border-[#E4D7F5] dark:border-[#45345D] focus:ring-[#A855F7]/35 focus:border-[#D946EF]'
                  } text-[#100D1B] dark:text-[#FFF9FF] placeholder:text-[#6C5D85] dark:placeholder:text-[#C8BED8]/55 focus:outline-none focus:ring-2`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4C3F63] dark:text-[#C8BED8] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, message: e.target.value }));
                    if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                  }}
                  placeholder="Share details about the role, team, or interview process..."
                  className={`w-full px-4 py-3 rounded-xl text-sm bg-[#FCF9FF] dark:bg-[#1B1530] border ${
                    errors.message
                      ? 'border-rose-500 focus:ring-rose-500/30'
                      : 'border-[#E4D7F5] dark:border-[#45345D] focus:ring-[#A855F7]/35 focus:border-[#D946EF]'
                  } text-[#100D1B] dark:text-[#FFF9FF] placeholder:text-[#6C5D85] dark:placeholder:text-[#C8BED8]/55 focus:outline-none focus:ring-2 resize-y`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>

              {mailtoPrepared && (
                <div
                  role="status"
                  className="p-4 rounded-2xl bg-[#A855F7]/12 border border-[#D946EF]/40 text-xs sm:text-sm text-[#100D1B] dark:text-[#FFF9FF] space-y-1.5"
                >
                  <p className="font-semibold">
                    Email draft prepared for {PROFILE.email}.
                  </p>
                  <p className="text-[#4C3F63] dark:text-[#C8BED8]">
                    If your email app did not open automatically,{' '}
                    <a
                      href={mailtoPrepared}
                      className="underline font-semibold text-[#9333EA] dark:text-[#FF805C]"
                    >
                      click here to open the email draft
                    </a>{' '}
                    or email directly at{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="underline font-mono text-[#9333EA] dark:text-[#F5C477]"
                    >
                      {PROFILE.email}
                    </a>
                    .
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold btn-plum cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#FFF9FF]" />
                  <span>Compose Email</span>
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#9333EA] dark:text-[#FF805C] hover:underline"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open Direct Mailto</span>
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
