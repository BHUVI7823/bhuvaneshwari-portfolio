import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Layers,
  Search,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, typeof BarChart3> = {
  'analytics-bi': BarChart3,
  'programming-data': Code2,
  'machine-learning': BrainCircuit,
  'microsoft-fabric': Layers,
  tools: Wrench,
};

const ACCENT_CLASSES: Record<
  SkillCategory['accent'],
  { badge: string; chipHover: string; iconBox: string }
> = {
  blue: {
    badge:
      'bg-[#A855F7]/12 dark:bg-[#1B1530] text-[#9333EA] dark:text-[#A855F7] border-[#A855F7]/35',
    chipHover: 'hover:border-[#A855F7] dark:hover:border-[#A855F7]',
    iconBox: 'bg-gradient-to-br from-[#A855F7] to-[#D946EF] text-[#FFF9FF] border-[#D946EF]/40',
  },
  cyan: {
    badge:
      'bg-[#FF805C]/12 dark:bg-[#1B1530] text-[#E85D38] dark:text-[#FF805C] border-[#FF805C]/35',
    chipHover: 'hover:border-[#FF805C] dark:hover:border-[#FF805C]',
    iconBox: 'bg-gradient-to-br from-[#D946EF] to-[#FF805C] text-[#FFF9FF] border-[#FF805C]/40',
  },
  purple: {
    badge:
      'bg-[#D946EF]/12 dark:bg-[#1B1530] text-[#C026D3] dark:text-[#D946EF] border-[#D946EF]/35',
    chipHover: 'hover:border-[#D946EF] dark:hover:border-[#D946EF]',
    iconBox: 'bg-gradient-to-br from-[#A855F7] to-[#FF805C] text-[#FFF9FF] border-[#A855F7]/40',
  },
  indigo: {
    badge:
      'bg-[#F5C477]/18 dark:bg-[#1B1530] text-[#B97A1B] dark:text-[#F5C477] border-[#F5C477]/45',
    chipHover: 'hover:border-[#D946EF] dark:hover:border-[#F5C477]',
    iconBox: 'bg-gradient-to-br from-[#A855F7] via-[#D946EF] to-[#FF805C] text-[#FFF9FF] border-[#F5C477]/45',
  },
  slate: {
    badge:
      'bg-[#A855F7]/10 dark:bg-[#1B1530] text-[#4C3F63] dark:text-[#C8BED8] border-[#E4D7F5] dark:border-[#45345D]',
    chipHover: 'hover:border-[#A855F7] dark:hover:border-[#D946EF]',
    iconBox: 'bg-[#45345D] text-[#FFF9FF] border-[#A855F7]/35',
  },
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SKILL_CATEGORIES.filter((cat) =>
      selectedCategory === 'all' ? true : cat.id === selectedCategory
    )
      .map((cat) => {
        if (!query) return cat;
        const matchingSkills = cat.skills.filter((s) =>
          s.toLowerCase().includes(query)
        );
        const categoryMatches = cat.title.toLowerCase().includes(query);
        return {
          ...cat,
          skills: categoryMatches ? cat.skills : matchingSkills,
        };
      })
      .filter((cat) => cat.skills.length > 0);
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-[#F4EEFF] dark:bg-[#1B1530] border-y border-[#E4D7F5] dark:border-[#45345D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills & Analytical Capabilities"
          description="Organized across Business Intelligence, Data Processing, Machine Learning, Microsoft Fabric Lakehouse & Real-Time Intelligence, and core tooling."
        />

        {/* Interactive Category Tabs + Quick Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'btn-plum'
                  : 'bg-white dark:bg-[#251D3A] border border-[#E4D7F5] dark:border-[#45345D] text-[#4C3F63] dark:text-[#C8BED8] hover:border-[#A855F7] dark:hover:border-[#D946EF]'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'btn-plum'
                    : 'bg-white dark:bg-[#251D3A] border border-[#E4D7F5] dark:border-[#45345D] text-[#4C3F63] dark:text-[#C8BED8] hover:border-[#A855F7] dark:hover:border-[#D946EF]'
                }`}
              >
                {cat.code}. {cat.title}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#6C5D85] dark:text-[#F5C477] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skills (e.g. DAX, OneLake)..."
              aria-label="Filter skills"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm bg-white dark:bg-[#100D1B] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#FFF9FF] placeholder:text-[#6C5D85] dark:placeholder:text-[#C8BED8]/60 focus:outline-none focus:ring-2 focus:ring-[#A855F7]/40 focus:border-[#D946EF]"
            />
          </div>
        </div>

        {/* Skill Category Cards */}
        {filteredCategories.length === 0 ? (
          <div className="rounded-3xl p-10 text-center editorial-card">
            <p className="text-sm text-[#4C3F63] dark:text-[#C8BED8]">
              No skills matched &ldquo;{searchQuery}&rdquo;. Try clearing the filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 px-4 py-2 rounded-xl text-xs font-semibold btn-plum cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCategories.map((category, index) => {
              const Icon = CATEGORY_ICONS[category.id] || BarChart3;
              const style = ACCENT_CLASSES[category.accent];
              const isFabric = category.id === 'microsoft-fabric';

              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`rounded-3xl p-6 sm:p-7 editorial-card ${
                    isFabric && selectedCategory === 'all' ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border shadow-sm ${style.iconBox}`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase border ${style.badge}`}
                          >
                            Category {category.code}
                          </span>
                          <span className="text-xs font-mono text-[#6C5D85] dark:text-[#C8BED8]/80">
                            {category.skills.length} skills
                          </span>
                        </div>
                        <h3 className="mt-1 font-display font-bold text-lg sm:text-xl text-[#100D1B] dark:text-[#FFF9FF]">
                          {category.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4C3F63] dark:text-[#C8BED8] mt-0.5">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#FFF9FF] transition-colors ${style.chipHover}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#D946EF] to-[#FF805C]" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
