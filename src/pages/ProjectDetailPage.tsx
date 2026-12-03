import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { ProjectVisual } from '../components/Projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) {
    return (
      <main className="min-h-[75vh] pt-32 pb-20 px-4 flex items-center justify-center bg-[#FCF9FF] dark:bg-[#100D1B]">
        <div className="max-w-md w-full rounded-3xl p-8 editorial-card text-center space-y-4">
          <h1 className="font-display font-bold text-2xl text-[#100D1B] dark:text-[#FFF9FF]">
            Project Not Found
          </h1>
          <p className="text-sm text-[#4C3F63] dark:text-[#C8BED8]">
            The requested project page could not be located. Return to the portfolio homepage to browse all projects.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-plum"
          >
            <ArrowLeft className="w-4 h-4 text-[#FFF9FF]" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-28 pb-20 bg-[#FCF9FF] dark:bg-[#100D1B] relative">
      <div className="absolute inset-0 bg-editorial-pattern pointer-events-none" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#9333EA] dark:text-[#FF805C] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl p-6 sm:p-10 editorial-card space-y-8"
        >
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#F4EEFF] dark:bg-[#1B1530] text-[#9333EA] dark:text-[#F5C477] border border-[#A855F7]/30 dark:border-[#45345D]">
              <FolderGit2 className="w-3.5 h-3.5 text-[#E85D38] dark:text-[#FF805C]" />
              <span>{project.category}</span>
            </span>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#100D1B] dark:text-[#FFF9FF] leading-tight">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-[#4C3F63] dark:text-[#C8BED8] leading-relaxed">
              {project.extendedOverview}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold btn-plum"
              >
                <Github className="w-4 h-4 text-[#FFF9FF]" />
                <span>View Source on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#FFF9FF]" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold btn-champagne"
              >
                <Download className="w-4 h-4 text-[#9333EA] dark:text-[#F5C477]" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <ProjectVisual visualType={project.visualType} />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
            {/* Key Functionalities */}
            <div className="md:col-span-6 rounded-2xl p-6 bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] space-y-3">
              <h2 className="font-display font-bold text-lg text-[#100D1B] dark:text-[#FFF9FF]">
                Key Functionalities
              </h2>
              <ul className="space-y-2.5">
                {project.functionalities.map((fn) => (
                  <li
                    key={fn}
                    className="flex items-start gap-2.5 text-sm text-[#4C3F63] dark:text-[#C8BED8]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E85D38] dark:text-[#FF805C] shrink-0 mt-0.5" />
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="md:col-span-6 rounded-2xl p-6 bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D] space-y-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#9333EA] dark:text-[#F5C477]" />
                <h2 className="font-display font-bold text-lg text-[#100D1B] dark:text-[#FFF9FF]">
                  Technology Stack
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-[#251D3A] border border-[#E4D7F5] dark:border-[#45345D] text-[#100D1B] dark:text-[#FFF9FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Workflow Stages */}
          <div className="space-y-4">
            <h2 className="font-display font-bold text-xl text-[#100D1B] dark:text-[#FFF9FF]">
              Implementation Workflow
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.workflowSteps.map((ws) => (
                <div
                  key={ws.step}
                  className="rounded-2xl p-5 bg-[#FCF9FF] dark:bg-[#1B1530] border border-[#E4D7F5] dark:border-[#45345D]"
                >
                  <p className="text-xs font-mono font-bold text-[#9333EA] dark:text-[#F5C477] uppercase tracking-wider">
                    {ws.step}
                  </p>
                  <p className="mt-1.5 text-sm text-[#4C3F63] dark:text-[#C8BED8] leading-relaxed">
                    {ws.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
