import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AppBanner from '@/components/shared/AppBanner';
import ProjectsGrid from '@/components/projects/ProjectsGrid';
import TechCarousel from '@/components/shared/TechCarousel';

export default function HomePage() {
  return (
    <div className="container mx-auto">
      <AppBanner />

      <ProjectsGrid />

      <div className="mt-4 sm:mt-8 flex justify-center">
        <Link
          href="/projects"
          className="pixel-btn-secondary px-6 py-3 gap-2"
          aria-label="More Projects"
        >
          <span>OPEN_ALL_REPOS</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <section className="mt-20 sm:mt-28">
        <div className="mb-8 border-b-2 border-coder-border-light dark:border-coder-border-dark pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <p className="font-mono text-xs text-coder-green-dark dark:text-coder-green mb-1">
              {'$ cat stack.config.ts'}
            </p>
            <h2 className="font-pixel text-xl sm:text-2xl text-gray-900 dark:text-white tracking-wide">
              CURRENT_STACK
            </h2>
          </div>
          <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
            {'// production-tested tools & languages'}
          </span>
        </div>
        <TechCarousel />
      </section>
    </div>
  );
}
