import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import type { Project } from '@/data/projects';

interface ProjectSingleProps {
  project: Project;
}

export default function ProjectSingle({ project }: ProjectSingleProps) {
  const repoIndex = String(project.id).padStart(2, '0');

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block pixel-card overflow-hidden text-left"
    >
      {/* Repo Card Titlebar */}
      <div className="flex items-center justify-between px-4 py-2 bg-ternary-light dark:bg-ternary-dark border-b-2 border-coder-border-light dark:border-coder-border-dark">
        <div className="flex items-center gap-2 text-xs font-mono text-gray-600 dark:text-gray-400">
          <FolderGit2 className="w-4 h-4 text-coder-green-dark dark:text-coder-green" />
          <span>repo_{repoIndex}.git</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-1.5 py-0.5 font-pixel text-[9px] border border-coder-border-light/40 dark:border-coder-green/40 text-gray-700 dark:text-coder-green">
            PUBLIC
          </span>
          <ArrowUpRight className="w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-coder-green-dark dark:group-hover:text-coder-green group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>

      {/* Repo Body */}
      <div className="p-5 flex flex-col h-[calc(100%-38px)]">
        <h3 className="font-pixel text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-coder-green-dark dark:group-hover:text-coder-green transition-colors mb-3 leading-snug">
          {project.title}
        </h3>

        <p className="font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5 flex-grow line-clamp-3">
          <span className="text-gray-400 dark:text-gray-500 mr-1.5">{'//'}</span>
          {project.description || 'No description provided.'}
        </p>

        <div className="flex flex-wrap items-center gap-2 mt-auto pt-3 border-t border-dashed border-gray-300 dark:border-coder-border-dark">
          {project.tags.map((tag) => (
            <span key={tag} className="pixel-tag">
              <span className="w-1.5 h-1.5 bg-coder-green-dark dark:bg-coder-cyan mr-1.5" />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
