'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ProjectsFilter from './ProjectsFilter';
import ProjectSingle from './ProjectSingle';
import projects from '@/data/projects';

export default function ProjectsGrid() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchProject, setSearchProject] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchProject.trim().toLowerCase();
    return projects.filter((item) => {
      const matchesCategory =
        !selectedCategory ||
        item.category.toLowerCase().includes(selectedCategory.toLowerCase());
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchProject]);

  return (
    <section className="pt-8 sm:pt-12 pb-16">
      {/* Section Header */}
      <div className="mb-8 border-b-2 border-coder-border-light dark:border-coder-border-dark pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-coder-green-dark dark:text-coder-green mb-1">
            {'$ ls -la ./projects'}
          </p>
          <h2 className="font-pixel text-xl sm:text-2xl text-gray-900 dark:text-white tracking-wide">
            PROJECTS_PORTFOLIO
          </h2>
        </div>
        <span className="self-start sm:self-auto px-3 py-1 font-pixel text-[11px] border-2 border-coder-border-light dark:border-coder-border-dark bg-primary-light dark:bg-secondary-dark text-gray-800 dark:text-coder-cyan">
          {String(filteredProjects.length).padStart(2, '0')} /{' '}
          {String(projects.length).padStart(2, '0')} REPOS
        </span>
      </div>

      {/* Grep Search + Category Chips */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
        <div className="relative flex-1 max-w-md w-full">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none gap-1.5 text-gray-500 dark:text-coder-green">
            <Search className="w-4 h-4" />
            <span className="font-mono text-xs hidden sm:inline">grep</span>
          </span>
          <input
            value={searchProject}
            onChange={(e) => setSearchProject(e.target.value)}
            className="w-full pl-10 sm:pl-20 pr-4 py-2 border-2 border-coder-border-light dark:border-coder-border-dark font-mono text-xs sm:text-sm bg-primary-light dark:bg-secondary-dark text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:ring-0 focus:border-coder-green-dark dark:focus:border-coder-green transition-colors"
            type="search"
            placeholder="title, stack, or keyword..."
            aria-label="Search projects"
          />
        </div>
        <ProjectsFilter
          value={selectedCategory}
          onFilter={setSelectedCategory}
        />
      </div>

      {/* Repo Cards Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectSingle key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="pixel-panel p-8 text-center space-y-4">
          <p className="font-pixel text-sm text-gray-900 dark:text-coder-amber">
            [404] NO_REPOS_FOUND
          </p>
          <p className="font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            No repositories matched &ldquo;{searchProject || selectedCategory}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchProject('');
              setSelectedCategory('');
            }}
            className="pixel-btn px-4 py-2"
          >
            RESET_FILTER
          </button>
        </div>
      )}
    </section>
  );
}
