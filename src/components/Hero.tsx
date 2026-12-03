import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-[#FCF9FF] dark:bg-[#100D1B]"
    >
      {/* Subtle & elegant pattern backdrop */}
      <div className="absolute inset-0 bg-editorial-pattern pointer-events-none" />

      {/* Subtle architectural orchid-coral line curves */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1.2 }}
          viewBox="0 0 1200 420"
          className="absolute bottom-0 left-0 right-0 w-full h-64 text-[#A855F7]/25 dark:text-[#D946EF]/25"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="orchidCoralWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#D946EF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FF805C" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0,315 C200,260 320,350 510,245 C700,140 820,285 990,185 C1090,128 1150,168 1200,142"
            fill="none"
            stroke="url(#orchidCoralWave)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.1, ease: 'easeInOut' }}
          />
          <motion.path
            d="M0,352 C220,315 360,225 540,285 C720,345 860,200 1030,238 C1115,256 1165,218 1200,202"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="5 7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, delay: 0.25, ease: 'easeInOut' }}
          />
        </motion.svg>

        {/* Subtle analytics bar motif */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden xl:flex absolute top-28 right-12 items-end gap-1.5 p-3 rounded-2xl border border-[#E4D7F5] dark:border-[#45345D] bg-white/80 dark:bg-[#1B1530]/85 backdrop-blur-md opacity-80"
        >
          {[32, 54, 42, 74, 58, 86].map((h, idx) => (
            <span
              key={idx}
              style={{ height: `${h * 0.42}px` }}
              className={`w-1.5 rounded-full ${
                idx % 3 === 0
                  ? 'bg-[#A855F7]'
                  : idx % 3 === 1
                  ? 'bg-[#D946EF]'
                  : 'bg-[#FF805C]'
              }`}
            />
          ))}
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Availability Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FF805C]/12 dark:bg-[#1B1530] border border-[#FF805C]/40 text-[#C84E2C] dark:text-[#FF805C] text-xs font-semibold tracking-wide"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF805C] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF805C]" />
              </span>
              <span>{PROFILE.availability}</span>
            </motion.div>

            {/* Name & Hero Headline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-[#A855F7] to-[#FF805C]" aria-hidden="true" />
                <p className="font-mono text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#9333EA] dark:text-[#F5C477]">
                  {PROFILE.eyebrow}
                </p>
              </div>

              <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-[#100D1B] dark:text-[#FFF9FF] leading-[1.08]">
                {PROFILE.name}
              </h1>

              <p className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl bg-gradient-to-r from-[#9333EA] via-[#D946EF] to-[#FF805C] dark:from-[#C084FC] dark:via-[#D946EF] dark:to-[#FF805C] bg-clip-text text-transparent">
                {PROFILE.headline}
              </p>
            </motion.div>

            {/* Professional Positioning */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="space-y-3"
            >
              <p className="text-base sm:text-lg font-semibold text-[#100D1B] dark:text-[#FFF9FF]">
                {PROFILE.subtitle}
              </p>
              <p className="text-base sm:text-lg text-[#4C3F63] dark:text-[#C8BED8] max-w-2xl leading-relaxed">
                {PROFILE.subline}
              </p>
            </motion.div>

            {/* Target Roles Scannable Strip for Recruiters */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="pt-1"
            >
              <p className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[#9333EA] dark:text-[#F5C477] mb-2">
                Target Roles
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PROFILE.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/90 dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#4C3F63] dark:text-[#C8BED8]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold btn-plum hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 text-[#FFF9FF]" />
              </button>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold btn-champagne hover:-translate-y-0.5 shadow-sm"
              >
                <Download className="w-4 h-4 text-[#9333EA] dark:text-[#F5C477]" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social & Direct Contact Icons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/90 dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#C8BED8] hover:border-[#A855F7] dark:hover:border-[#D946EF] hover:text-[#9333EA] dark:hover:text-[#FFF9FF] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#9333EA] dark:text-[#A855F7]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/90 dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#C8BED8] hover:border-[#A855F7] dark:hover:border-[#D946EF] hover:text-[#9333EA] dark:hover:text-[#FFF9FF] transition-colors"
              >
                <Github className="w-4 h-4 text-[#9333EA] dark:text-[#D946EF]" />
                <span>GitHub</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Bhuvaneshwari N."
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/90 dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#C8BED8] hover:border-[#A855F7] dark:hover:border-[#FF805C] hover:text-[#9333EA] dark:hover:text-[#FFF9FF] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#E85D38] dark:text-[#FF805C]" />
                <span>{PROFILE.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[400px]">
              {/* Subtle orchid-to-coral ambient contrast frame so photo stands out naturally */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-[#A855F7]/20 via-[#D946EF]/15 to-[#FF805C]/20 blur-xl opacity-80 pointer-events-none"
              />

              {/* Portrait Card */}
              <div className="relative rounded-[1.75rem] p-3 editorial-card">
                <div className="relative overflow-hidden rounded-[1.35rem] bg-[#F4EEFF] dark:bg-[#1B1530] aspect-[4/5] border border-[#A855F7]/35 dark:border-[#A855F7]/40">
                  <img
                    src={PROFILE.photoUrl}
                    alt="Bhuvaneshwari N. — Data Analyst, Power BI Developer, and Microsoft Fabric Analytics Engineer"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                  {/* Subtle bottom vignette for credential overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#100D1B]/92 via-[#100D1B]/45 to-transparent"
                  />
                  <div className="absolute bottom-3.5 inset-x-3.5 flex items-center justify-between gap-2 text-[#FFF9FF]">
                    <div>
                      <p className="font-display font-bold text-sm tracking-tight">
                        {PROFILE.displayName}
                      </p>
                      <p className="text-[11px] text-[#C8BED8]">
                        B.Tech AI &amp; Data Science &bull; CGPA 9.22/10
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#FF805C] border border-[#FFF9FF]/20 backdrop-blur-md text-[11px] font-mono font-semibold text-[#FFF9FF]">
                      <Sparkles className="w-3 h-3 text-[#F5C477]" />
                      <span>2027</span>
                    </span>
                  </div>
                </div>

                {/* Below portrait quick credential highlights */}
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl p-2.5 bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D]">
                    <div className="flex items-center gap-1.5 text-[#9333EA] dark:text-[#A855F7] mb-1">
                      <Database className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-[11px] font-mono font-semibold uppercase tracking-wider">
                        Fabric Cert
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#100D1B] dark:text-[#F5C477] tabular-nums">
                      896 / 1000
                    </p>
                    <p className="text-[11px] text-[#6C5D85] dark:text-[#C8BED8] truncate">
                      Fabric Analytics Engineer
                    </p>
                  </div>

                  <div className="rounded-xl p-2.5 bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D]">
                    <div className="flex items-center gap-1.5 text-[#E85D38] dark:text-[#FF805C] mb-1">
                      <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-[11px] font-mono font-semibold uppercase tracking-wider">
                        Power BI Cert
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#100D1B] dark:text-[#F5C477] tabular-nums">
                      880 / 1000
                    </p>
                    <p className="text-[11px] text-[#6C5D85] dark:text-[#C8BED8] truncate">
                      Power BI Data Analyst
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Verified Badge */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-4 -left-5 items-center gap-2.5 px-3.5 py-2.5 rounded-xl editorial-card shadow-lg"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#A855F7] to-[#FF805C] text-[#FFF9FF]">
                  <Award className="w-4 h-4 text-[#F5C477]" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-bold text-[#100D1B] dark:text-[#FFF9FF]">
                    2x Microsoft Certified
                  </p>
                  <p className="text-[10px] text-[#9333EA] dark:text-[#F5C477]">
                    Associate Credentials
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
