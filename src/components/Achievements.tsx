import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, BarChart2, Briefcase, Database, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS, AchievementItem } from '../data/portfolioData';

const ICONS = [GraduationCap, Award, Database, BarChart2, Briefcase];

function AnimatedCounter({
  target,
  decimals = 0,
  suffix = '',
  displayTotal = '',
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  displayTotal?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString('en-US');

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {displayTotal}
      {suffix}
    </span>
  );
}

export function Achievements() {
  return (
    <section
      aria-label="Key Achievements"
      className="relative py-10 sm:py-12 border-y border-[#E4D7F5] dark:border-[#45345D] bg-[#F4EEFF] dark:bg-[#1B1530]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ACHIEVEMENTS.map((item: AchievementItem, index: number) => {
            const Icon = ICONS[index % ICONS.length];
            const accentKind = index % 3;
            const iconBoxClass =
              accentKind === 0
                ? 'bg-[#A855F7]/15 text-[#9333EA] dark:text-[#A855F7] border-[#A855F7]/35'
                : accentKind === 1
                ? 'bg-[#FF805C]/15 text-[#E85D38] dark:text-[#FF805C] border-[#FF805C]/35'
                : 'bg-[#F5C477]/18 text-[#B97A1B] dark:text-[#F5C477] border-[#F5C477]/35';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative rounded-2xl p-5 editorial-card hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${iconBoxClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#6C5D85] dark:text-[#F5C477]/85">
                    KPI 0{index + 1}
                  </span>
                </div>

                <p className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#100D1B] dark:text-[#FFF9FF]">
                  <AnimatedCounter
                    target={item.numericTarget}
                    decimals={item.decimals}
                    suffix={item.suffix}
                    displayTotal={item.displayTotal}
                  />
                </p>

                <p className="mt-1 text-sm font-semibold text-[#100D1B] dark:text-[#FFF9FF]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-[#6C5D85] dark:text-[#C8BED8]">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
