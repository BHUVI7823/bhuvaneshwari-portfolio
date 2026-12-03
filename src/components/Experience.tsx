import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

function CompanyEmblem({ orgShort, id }: { orgShort: string; id: string }) {
  const isInfosys = id === 'infosys-springboard';
  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display font-extrabold text-sm tracking-tight shadow-sm border ${
        isInfosys
          ? 'bg-gradient-to-br from-[#A855F7] to-[#D946EF] text-[#FFF9FF] border-[#D946EF]/45'
          : 'bg-gradient-to-br from-[#D946EF] to-[#FF805C] text-[#FFF9FF] border-[#FF805C]/45'
      }`}
      aria-hidden="true"
    >
      {orgShort}
    </div>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-[#FCF9FF] dark:bg-[#100D1B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Internship Experience"
          title="Practical Industry & Technical Internships"
          description="Hands-on internship experience applying Power BI, data validation, Python preprocessing, and machine learning workflows."
        />

        <div className="relative max-w-4xl">
          {/* Vertical Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute left-6 sm:left-8 top-4 bottom-4 w-px bg-gradient-to-b from-[#A855F7] via-[#D946EF] to-[#FF805C]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-16 sm:pl-22"
              >
                {/* Timeline Node Dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-[18px] sm:left-[26px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-[#FCF9FF] dark:bg-[#100D1B] ring-4 ring-[#A855F7]/25 border-2 border-[#A855F7] dark:border-[#D946EF]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF805C]" />
                </span>

                <div className="rounded-3xl p-6 sm:p-8 editorial-card">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E4D7F5] dark:border-[#45345D]">
                    <div className="flex items-start gap-4">
                      <CompanyEmblem orgShort={exp.orgShort} id={exp.id} />
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#9333EA] dark:text-[#FF805C] mb-1">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span>Internship</span>
                        </div>
                        <h3 className="font-display font-bold text-xl text-[#100D1B] dark:text-[#FFF9FF]">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-[#4C3F63] dark:text-[#C8BED8]">
                          {exp.organization}
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold bg-[#F4EEFF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#FFF9FF]">
                        <Calendar className="w-3.5 h-3.5 text-[#9333EA] dark:text-[#F5C477]" />
                        <span>{exp.period}</span>
                      </span>
                      <p className="mt-1.5 text-xs text-[#6C5D85] dark:text-[#C8BED8]/85">
                        {exp.focusArea}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#4C3F63] dark:text-[#C8BED8] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#E85D38] dark:text-[#FF805C] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-[#FCF9FF] dark:bg-[#1B1530] text-[#9333EA] dark:text-[#F5C477] border border-[#E4D7F5] dark:border-[#45345D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
