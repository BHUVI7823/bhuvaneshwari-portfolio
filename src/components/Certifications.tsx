import { motion } from 'framer-motion';
import { Award, Calendar, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, CertificationItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

function CertificationBadge({ type }: { type: CertificationItem['badgeType'] }) {
  if (type === 'fabric' || type === 'powerbi') {
    return (
      <div
        className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#100D1B] border border-[#A855F7]/55 shadow-md shadow-[#A855F7]/20"
        aria-hidden="true"
      >
        {/* Microsoft 4-tile geometric emblem */}
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <rect x="2" y="2" width="9" height="9" rx="1.2" fill="#F25022" />
          <rect x="13" y="2" width="9" height="9" rx="1.2" fill="#7FBA00" />
          <rect x="2" y="13" width="9" height="9" rx="1.2" fill="#00A4EF" />
          <rect x="13" y="13" width="9" height="9" rx="1.2" fill="#FFB900" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border font-display font-extrabold text-sm shadow-sm ${
        type === 'infosys'
          ? 'bg-gradient-to-br from-[#A855F7] to-[#D946EF] text-[#FFF9FF] border-[#D946EF]/45'
          : 'bg-gradient-to-br from-[#D946EF] to-[#FF805C] text-[#FFF9FF] border-[#FF805C]/45'
      }`}
      aria-hidden="true"
    >
      {type === 'infosys' ? 'IS' : 'NPTEL'}
    </div>
  );
}

export function Certifications() {
  const featured = CERTIFICATIONS.filter((c) => c.isFeatured);
  const additional = CERTIFICATIONS.filter((c) => !c.isFeatured);

  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 bg-[#FCF9FF] dark:bg-[#100D1B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Verified Credentials"
          title="Microsoft & Technical Certifications"
          description="Industry-recognized Microsoft Associate credentials in Fabric Analytics Engineering and Power BI Data Analysis, alongside foundational data analytics and Python certifications."
        />

        {/* Featured Microsoft Associate Credentials — Prominent Orchid-Magenta-Coral Trim */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {featured.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative overflow-hidden rounded-3xl p-6 sm:p-8 editorial-card border-[#A855F7]/45 dark:border-[#A855F7]/55"
            >
              {/* Orchid-Magenta-Coral Signature Trim */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#A855F7] via-[#D946EF] to-[#FF805C]"
              />

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pt-1">
                <div className="flex items-start gap-4">
                  <CertificationBadge type={cert.badgeType} />
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold bg-[#A855F7]/15 text-[#9333EA] dark:text-[#F5C477] border border-[#A855F7]/35 mb-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D946EF]" />
                      <span>Microsoft Associate Credential</span>
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#100D1B] dark:text-[#FFF9FF] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#9333EA] dark:text-[#D946EF] mt-0.5">
                      {cert.organization}
                    </p>
                  </div>
                </div>

                {cert.score && (
                  <div className="shrink-0 self-start rounded-2xl px-4 py-2.5 bg-[#F4EEFF] dark:bg-[#1B1530] border border-[#F5C477]/55 text-left sm:text-right shadow-sm">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#6C5D85] dark:text-[#F5C477]">
                      Exam Score
                    </p>
                    <p className="font-display font-extrabold text-xl text-[#100D1B] dark:text-[#FFF9FF] tabular-nums">
                      {cert.score}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-4 text-sm text-[#4C3F63] dark:text-[#C8BED8] leading-relaxed">
                {cert.focusSummary}
              </p>

              <div className="mt-5 pt-4 border-t border-[#E4D7F5] dark:border-[#45345D] flex items-center justify-between text-xs text-[#6C5D85] dark:text-[#C8BED8]">
                <span className="inline-flex items-center gap-1.5 font-mono font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#9333EA] dark:text-[#A855F7]" />
                  <span>Issued {cert.date}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#E85D38] dark:text-[#FF805C]">
                  <Award className="w-3.5 h-3.5 text-[#B97A1B] dark:text-[#F5C477]" />
                  <span>Associate Certified</span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Supporting Technical Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {additional.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl p-6 editorial-card flex items-start gap-4"
            >
              <CertificationBadge type={cert.badgeType} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#9333EA] dark:text-[#FF805C]">
                    {cert.organization}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[#6C5D85] dark:text-[#C8BED8]">
                    <Calendar className="w-3.5 h-3.5 text-[#B97A1B] dark:text-[#F5C477]" />
                    <span>{cert.date}</span>
                  </span>
                </div>
                <h3 className="mt-1 font-display font-bold text-base sm:text-lg text-[#100D1B] dark:text-[#FFF9FF]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm text-[#4C3F63] dark:text-[#C8BED8] leading-relaxed">
                  {cert.focusSummary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
