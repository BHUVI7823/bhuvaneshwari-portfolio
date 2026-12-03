import { Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4D7F5] dark:border-[#45345D] bg-[#F4EEFF] dark:bg-[#100D1B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Identity */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#A855F7] via-[#D946EF] to-[#FF805C] text-[#FFF9FF] font-display font-bold text-sm shadow-sm">
                BN
              </span>
              <div>
                <p className="font-display font-bold text-[#100D1B] dark:text-[#FFF9FF]">
                  {PROFILE.displayName}
                </p>
                <p className="text-xs text-[#6C5D85] dark:text-[#C8BED8]">
                  {PROFILE.subtitle}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#4C3F63] dark:text-[#C8BED8] max-w-md leading-relaxed">
              Turning complex datasets into decision-ready Power BI dashboards, Microsoft Fabric pipelines, and predictive Python ML models.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[#FF805C]/12 text-[#C84E2C] dark:text-[#FF805C] border border-[#FF805C]/30">
              <span className="h-2 w-2 rounded-full bg-[#FF805C] animate-pulse" />
              <span>{PROFILE.availability}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#9333EA] dark:text-[#F5C477]">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    className="text-sm text-[#4C3F63] dark:text-[#C8BED8] hover:text-[#9333EA] dark:hover:text-[#FF805C] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Resume */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#9333EA] dark:text-[#F5C477]">
              Connect
            </h3>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-white dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#FFF9FF] hover:border-[#A855F7] dark:hover:border-[#D946EF] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#9333EA] dark:text-[#FF805C]" />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                aria-label="Call phone number"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-white dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#FFF9FF] hover:border-[#A855F7] dark:hover:border-[#D946EF] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#9333EA] dark:text-[#F5C477]" />
                <span>Call</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-white dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#FFF9FF] hover:border-[#A855F7] dark:hover:border-[#D946EF] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#9333EA] dark:text-[#A855F7]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-white dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#FFF9FF] hover:border-[#A855F7] dark:hover:border-[#D946EF] transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#9333EA] dark:text-[#D946EF]" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold btn-plum"
              >
                <Download className="w-3.5 h-3.5 text-[#FFF9FF]" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E4D7F5] dark:border-[#45345D] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6C5D85] dark:text-[#C8BED8]/80">
          <p>
            &copy; {year} {PROFILE.displayName} All rights reserved.
          </p>
          <p>
            Coimbatore, Tamil Nadu &bull; Target Roles: Data Analyst &bull; Power BI Developer &bull; Microsoft Fabric Analytics Engineer
          </p>
        </div>
      </div>
    </footer>
  );
}
