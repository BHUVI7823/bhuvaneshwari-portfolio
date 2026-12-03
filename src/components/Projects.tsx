import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Droplets,
  ExternalLink,
  FolderGit2,
  Github,
  Music2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const PROJECT_FILTERS = [
  'All Projects',
  'Machine Learning & Data Science',
  'Python & AI Applications',
] as const;

export function ProjectVisual({ visualType }: { visualType: ProjectItem['visualType'] }) {
  if (visualType === 'hydroguard') {
    return (
      <div className="relative h-56 sm:h-60 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#100D1B] via-[#1B1530] to-[#251D3A] border border-[#A855F7]/40 p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF805C]/18 text-[#FF805C] border border-[#FF805C]/40">
              <Droplets className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#F5C477] font-semibold">
                Random Forest Classifier
              </p>
              <p className="text-xs text-[#C8BED8]">Water-Use Suitability Pipeline</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-[#100D1B]/75 text-[#FFF9FF] border border-[#A855F7]/40">
            5 Usage Classes
          </span>
        </div>

        {/* Clean SVG Feature & Class Distribution Schematic */}
        <svg
          viewBox="0 0 360 110"
          className="w-full h-24 my-1"
          role="img"
          aria-label="Abstract data classification pipeline illustration for HydroGuard AI"
        >
          {/* Input Parameter Bars */}
          {[
            { y: 12, w: 72, label: 'pH & TDS', fill: '#A855F7' },
            { y: 36, w: 88, label: 'Turbidity', fill: '#D946EF' },
            { y: 60, w: 64, label: 'Hardness', fill: '#FF805C' },
            { y: 84, w: 80, label: 'Conductivity', fill: '#F5C477' },
          ].map((bar) => (
            <g key={bar.label}>
              <rect
                x="6"
                y={bar.y}
                width="92"
                height="14"
                rx="4"
                fill="rgba(255,249,255,0.06)"
              />
              <rect
                x="6"
                y={bar.y}
                width={bar.w}
                height="14"
                rx="4"
                fill={bar.fill}
                opacity="0.82"
              />
              <line
                x1="104"
                y1={bar.y + 7}
                x2="165"
                y2="55"
                stroke="rgba(168,85,247,0.45)"
                strokeWidth="1.25"
              />
            </g>
          ))}

          {/* Model Core Node */}
          <rect
            x="165"
            y="30"
            width="62"
            height="50"
            rx="12"
            fill="rgba(168,85,247,0.28)"
            stroke="#D946EF"
            strokeWidth="1.4"
          />
          <text
            x="196"
            y="53"
            textAnchor="middle"
            fill="#FFF9FF"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="700"
          >
            RANDOM
          </text>
          <text
            x="196"
            y="65"
            textAnchor="middle"
            fill="#F5C477"
            fontSize="8"
            fontFamily="monospace"
          >
            FOREST
          </text>

          {/* Output Categories */}
          {[
            { y: 10, label: 'Drinking' },
            { y: 31, label: 'Domestic' },
            { y: 52, label: 'Irrigation' },
            { y: 73, label: 'Industrial' },
            { y: 94, label: 'No-Use' },
          ].map((cat) => (
            <g key={cat.label}>
              <line
                x1="227"
                y1="55"
                x2="258"
                y2={cat.y + 6}
                stroke="rgba(255,128,92,0.5)"
                strokeWidth="1.2"
              />
              <rect
                x="258"
                y={cat.y - 2}
                width="94"
                height="16"
                rx="5"
                fill="rgba(16,13,27,0.85)"
                stroke="rgba(217,70,239,0.5)"
                strokeWidth="1"
              />
              <text
                x="305"
                y={cat.y + 9}
                textAnchor="middle"
                fill="#FFF9FF"
                fontSize="8.5"
                fontFamily="sans-serif"
              >
                {cat.label}
              </text>
            </g>
          ))}
        </svg>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#C8BED8]">
          <span>EDA &rarr; Feature Prep &rarr; Classification</span>
          <span className="text-[#FF805C]">Python &bull; Scikit-learn</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-56 sm:h-60 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#100D1B] via-[#1B1530] to-[#251D3A] border border-[#D946EF]/40 p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D946EF]/18 text-[#D946EF] border border-[#D946EF]/40">
            <Music2 className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#F5C477] font-semibold">
              Mood-to-Audio Mapping
            </p>
            <p className="text-xs text-[#C8BED8]">Data Processing &amp; ML Generator</p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-[#100D1B]/75 text-[#FFF9FF] border border-[#FF805C]/40">
          Python ML
        </span>
      </div>

      {/* Clean SVG Audio Waveform & Mood Spectrum */}
      <svg
        viewBox="0 0 360 100"
        className="w-full h-24 my-1"
        role="img"
        aria-label="Abstract waveform and mood mapping visualization for AI Mood-Based Music Remix"
      >
        <defs>
          <linearGradient id="moodBarOrchid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF805C" />
            <stop offset="50%" stopColor="#D946EF" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>
        {[
          22, 38, 55, 32, 68, 82, 48, 74, 58, 90, 62, 44, 78, 52, 84, 40, 66, 46,
          72, 34, 56, 28,
        ].map((h, i) => (
          <rect
            key={i}
            x={14 + i * 15}
            y={(100 - h) / 2}
            width="8"
            height={h}
            rx="4"
            fill="url(#moodBarOrchid)"
            opacity={0.55 + (i % 3) * 0.16}
          />
        ))}
        <path
          d="M10,50 Q95,12 180,50 T350,50"
          fill="none"
          stroke="#F5C477"
          strokeOpacity="0.72"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
      </svg>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#C8BED8]">
        <span>Mood Input &rarr; Processing &rarr; Remix Output</span>
        <span className="text-[#F5C477]">Python &bull; ML</span>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('All Projects');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const visibleProjects = PROJECTS.filter((p) =>
    activeFilter === 'All Projects' ? true : p.category === activeFilter
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-[#F4EEFF] dark:bg-[#1B1530] border-y border-[#E4D7F5] dark:border-[#45345D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <SectionHeader
              eyebrow="Featured Work"
              title="Data Science & Machine Learning Projects"
              description="Practical Python and machine learning implementations focused on data preprocessing, exploratory analysis, and predictive modeling."
            />
          </div>

          {/* Interactive Project Filter */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 lg:mb-12"
          >
            {PROJECT_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter === filter
                    ? 'btn-plum'
                    : 'bg-white dark:bg-[#251D3A] border border-[#E4D7F5] dark:border-[#45345D] text-[#4C3F63] dark:text-[#C8BED8] hover:border-[#A855F7] dark:hover:border-[#D946EF]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleProjects.map((project, index) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group rounded-3xl p-6 sm:p-8 editorial-card flex flex-col justify-between"
              >
                <div>
                  {/* Project Visual Thumbnail */}
                  <div className="transition-transform duration-300 group-hover:scale-[1.01]">
                    <ProjectVisual visualType={project.visualType} />
                  </div>

                  {/* Category & Header */}
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#FCF9FF] dark:bg-[#1B1530] text-[#9333EA] dark:text-[#F5C477] border border-[#A855F7]/30 dark:border-[#45345D]">
                      <FolderGit2 className="w-3.5 h-3.5 text-[#E85D38] dark:text-[#FF805C]" />
                      <span>{project.category}</span>
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#6C5D85] dark:text-[#A855F7]">
                      Case 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display font-bold text-xl sm:text-2xl text-[#100D1B] dark:text-[#FFF9FF] leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#4C3F63] dark:text-[#C8BED8] leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Tech Stack Badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#FFF9FF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Read More Drawer */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 pt-5 border-t border-[#E4D7F5] dark:border-[#45345D] space-y-4">
                          <p className="text-sm text-[#4C3F63] dark:text-[#C8BED8] leading-relaxed">
                            {project.extendedOverview}
                          </p>
                          <div>
                            <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#9333EA] dark:text-[#F5C477] mb-2">
                              Key Functionalities
                            </h4>
                            <ul className="space-y-1.5">
                              {project.functionalities.map((fn) => (
                                <li
                                  key={fn}
                                  className="flex items-start gap-2 text-sm text-[#4C3F63] dark:text-[#C8BED8]"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FF805C] shrink-0" />
                                  <span>{fn}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Actions */}
                <div className="mt-7 pt-5 border-t border-[#E4D7F5] dark:border-[#45345D] flex flex-wrap items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold btn-plum"
                  >
                    <Github className="w-4 h-4 text-[#FFF9FF]" />
                    <span>View on GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#FFF9FF]" />
                  </a>

                  <button
                    type="button"
                    onClick={() => toggleExpand(project.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold btn-champagne cursor-pointer"
                  >
                    <span>{isExpanded ? 'Show Less' : 'Read More'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#9333EA] dark:text-[#F5C477]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#9333EA] dark:text-[#F5C477]" />
                    )}
                  </button>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#9333EA] dark:text-[#FF805C] hover:underline"
                  >
                    <span>Project Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
