import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase mb-4 bg-[#A855F7]/12 dark:bg-[#251D3A] text-[#9333EA] dark:text-[#F5C477] border border-[#A855F7]/30 dark:border-[#45345D] ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#D946EF] to-[#FF805C]" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#100D1B] dark:text-[#FFF9FF]">
        {title}
      </h2>

      {description && (
        <p className="mt-3.5 text-base sm:text-lg text-[#4C3F63] dark:text-[#C8BED8] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
