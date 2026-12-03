import { motion } from 'framer-motion';
import {
  BarChart3,
  CheckCircle2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  MapPin,
} from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const PIPELINE_NODES = [
  {
    icon: Database,
    stage: '01 / INGEST & PREP',
    title: 'SQL, Python & Power Query',
    desc: 'Data cleaning, validation, preprocessing & schema modeling',
    badgeClass: 'bg-gradient-to-br from-[#A855F7] to-[#D946EF] text-[#FFF9FF] border-[#D946EF]/40',
  },
  {
    icon: Layers,
    stage: '02 / FABRIC LAKEHOUSE',
    title: 'OneLake, Pipelines & Spark',
    desc: 'Dataflows Gen2, Data Warehouse, KQL & Direct Lake semantic models',
    badgeClass: 'bg-gradient-to-br from-[#D946EF] to-[#FF805C] text-[#FFF9FF] border-[#FF805C]/40',
  },
  {
    icon: BarChart3,
    stage: '03 / BI & PREDICTIVE ML',
    title: 'Power BI, DAX & Scikit-learn',
    desc: 'KPI dashboards, Random Forest classification & business insights',
    badgeClass: 'bg-gradient-to-br from-[#FF805C] to-[#F5C477] text-[#100D1B] border-[#F5C477]/50',
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-[#FCF9FF] dark:bg-[#100D1B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Bridging Data Engineering, Business Intelligence & Machine Learning"
          description="Building clean analytical pipelines, Microsoft Fabric architectures, and executive Power BI dashboards grounded in strong academic rigor."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Split Column: Portrait + Interactive Analytics Architecture Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Compact Profile Identity Card */}
            <div className="rounded-3xl p-5 editorial-card">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 rounded-2xl overflow-hidden border-2 border-[#A855F7]/65 shadow-sm">
                  <img
                    src={PROFILE.photoUrl}
                    alt="Bhuvaneshwari N. portrait"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-lg text-[#100D1B] dark:text-[#FFF9FF] truncate">
                    {PROFILE.displayName}
                  </h3>
                  <p className="text-xs font-medium text-[#9333EA] dark:text-[#D946EF]">
                    {EDUCATION.degree}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6C5D85] dark:text-[#C8BED8]">
                    <span className="inline-flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-[#B97A1B] dark:text-[#F5C477]" />
                      <span>CGPA {EDUCATION.cgpa}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#E85D38] dark:text-[#FF805C]" />
                      <span>Coimbatore, TN</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Abstract Data Analytics Pipeline Graphic */}
            <div className="rounded-3xl p-6 editorial-card relative overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#9333EA] dark:text-[#FF805C]" />
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#100D1B] dark:text-[#FFF9FF]">
                    Analytical Workflow Architecture
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#F4EEFF] dark:bg-[#1B1530] text-[#9333EA] dark:text-[#F5C477] border border-[#E4D7F5] dark:border-[#45345D]">
                  End-to-End
                </span>
              </div>

              <div className="space-y-3.5 relative">
                {PIPELINE_NODES.map((node, idx) => {
                  const Icon = node.icon;
                  return (
                    <div key={node.stage} className="relative">
                      <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] hover:border-[#A855F7] dark:hover:border-[#D946EF] transition-colors">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-sm ${node.badgeClass}`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono font-semibold tracking-wider text-[#9333EA] dark:text-[#F5C477]">
                            {node.stage}
                          </p>
                          <p className="text-sm font-bold text-[#100D1B] dark:text-[#FFF9FF]">
                            {node.title}
                          </p>
                          <p className="text-xs text-[#4C3F63] dark:text-[#C8BED8] mt-0.5 leading-relaxed">
                            {node.desc}
                          </p>
                        </div>
                      </div>
                      {idx < PIPELINE_NODES.length - 1 && (
                        <div className="ml-8 h-3 w-px bg-gradient-to-b from-[#A855F7] via-[#D946EF] to-[#FF805C]" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Split Column: Summary & Core Strengths */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="rounded-3xl p-6 sm:p-8 editorial-card space-y-4">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-base text-[#4C3F63] dark:text-[#C8BED8] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Key Strengths */}
            <div className="rounded-3xl p-6 sm:p-8 editorial-card">
              <h3 className="font-display font-bold text-lg text-[#100D1B] dark:text-[#FFF9FF] mb-4">
                Core Analytical Strengths
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROFILE.strengths.map((strength) => (
                  <div
                    key={strength}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E85D38] dark:text-[#FF805C] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-[#100D1B] dark:text-[#FFF9FF]">
                      {strength}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
