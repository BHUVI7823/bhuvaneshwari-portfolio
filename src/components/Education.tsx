import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 bg-[#F4EEFF] dark:bg-[#1B1530] border-y border-[#E4D7F5] dark:border-[#45345D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Foundation"
          title="Education"
          description="Undergraduate specialization in Artificial Intelligence and Data Science with consistent academic excellence."
        />

        <div className="relative max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute left-6 sm:left-8 top-4 bottom-4 w-px bg-gradient-to-b from-[#A855F7] via-[#D946EF] to-[#FF805C]"
          />

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="relative pl-16 sm:pl-22"
          >
            <span
              aria-hidden="true"
              className="absolute left-[18px] sm:left-[26px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-[#F4EEFF] dark:bg-[#1B1530] ring-4 ring-[#A855F7]/25 border-2 border-[#A855F7] dark:border-[#D946EF]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF805C]" />
            </span>

            <div className="rounded-3xl p-6 sm:p-8 editorial-card">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-[#E4D7F5] dark:border-[#45345D]">
                <div className="flex items-start gap-4">
                  <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A855F7] via-[#D946EF] to-[#FF805C] text-[#FFF9FF] shadow-sm">
                    <GraduationCap className="w-6 h-6" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#100D1B] dark:text-[#FFF9FF]">
                      {EDUCATION.degree}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-[#9333EA] dark:text-[#D946EF]">
                      {EDUCATION.institution}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#4C3F63] dark:text-[#C8BED8]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#E85D38] dark:text-[#FF805C]" />
                        <span>{EDUCATION.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Calendar className="w-4 h-4 text-[#9333EA] dark:text-[#F5C477]" />
                        <span>{EDUCATION.period}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* CGPA Highlight Pill */}
                <div className="shrink-0 self-start md:self-center rounded-2xl px-5 py-3 bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#F5C477]/55">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#6C5D85] dark:text-[#F5C477]">
                    <Award className="w-3.5 h-3.5 text-[#E85D38] dark:text-[#FF805C]" />
                    <span>Current CGPA</span>
                  </div>
                  <p className="font-display font-extrabold text-2xl text-[#100D1B] dark:text-[#FFF9FF] tabular-nums mt-0.5">
                    {EDUCATION.cgpa}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {EDUCATION.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#4C3F63] dark:text-[#C8BED8] leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#FF805C] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
