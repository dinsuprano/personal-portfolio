import { Briefcase, GitCommitHorizontal, GraduationCap } from 'lucide-react';

const experience = [
  {
    id: 1,
    hash: 'a9f4c21',
    period: '2025 - Present',
    role: 'Freelance Software Developer (Contract for Service)',
    company: 'TNB Labs Sdn Bhd',
    description:
      'Developed an SGP documentation management system for TNB Labs, implementing a modernized CRUD workflow using React, Laravel (Inertia.js), and MySQL.',
  },
  {
    id: 2,
    hash: '7e3b109',
    period: '2023 - 2024',
    role: 'Web Developer Intern',
    company: 'Rania Resources Sdn Bhd',
    description:
      'Developed a new submodule for the system, utilizing Livewire and Laravel for both frontend and backend development.',
  },
];

const education = [
  {
    id: 1,
    hash: '4d82e10',
    period: '2021 - 2024',
    degree: 'Bachelor of Computer Science (Software Technology)',
    institution: 'Universiti Kebangsaan Malaysia',
    description:
      'Focused on software engineering principles, web development, and database systems. Completed coursework in algorithms, data structures, object-oriented programming, and agile methodologies. Gained hands-on experience through team-based projects and practical assignments.',
  },
  {
    id: 2,
    hash: '1c09b54',
    period: '2018 - 2020',
    degree: 'Diploma in Computer Science',
    institution: 'Kolej Profesional Mara Beranang',
    description:
      'Learned foundational computer science concepts and programming skills.',
  },
];

export default function AboutResume() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mb-10 border-b-2 border-coder-border-light dark:border-coder-border-dark pb-4">
        <p className="font-mono text-xs text-coder-green-dark dark:text-coder-green mb-1">
          {'$ git log --graph --oneline --all'}
        </p>
        <h2 className="font-pixel text-xl sm:text-2xl text-gray-900 dark:text-white mb-2 tracking-wide">
          EXPERIENCE_AND_EDUCATION
        </h2>
        <p className="font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400">
          {'// commit history of my professional journey and academic background'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
        {/* Experience Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-dashed border-gray-300 dark:border-coder-border-dark">
            <Briefcase className="h-5 w-5 text-coder-green-dark dark:text-coder-green" />
            <h3 className="font-pixel text-sm sm:text-base text-gray-900 dark:text-white">
              BRANCH: EXPERIENCE
            </h3>
          </div>

          <div className="relative pl-7 space-y-6">
            <div className="absolute left-[5px] top-2 bottom-2 w-0.5 bg-coder-border-light/40 dark:bg-coder-border-dark" />

            {experience.map((item, idx) => (
              <div key={item.id} className="relative">
                <div className="absolute -left-7 top-3 w-3 h-3 bg-coder-green-dark dark:bg-coder-green border-2 border-coder-border-light dark:border-primary-dark" />

                <div className="pixel-card p-5 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-coder-border-light/40 dark:border-coder-green/40 bg-secondary-light dark:bg-primary-dark text-coder-green-dark dark:text-coder-green">
                      <GitCommitHorizontal className="w-3.5 h-3.5" />
                      {item.hash}
                      {idx === 0 && (
                        <span className="ml-1 font-pixel text-[9px] text-amber-600 dark:text-coder-amber">
                          HEAD
                        </span>
                      )}
                    </span>
                    <span className="font-pixel text-[10px] text-gray-600 dark:text-coder-cyan">
                      [{item.period}]
                    </span>
                  </div>
                  <h4 className="font-mono text-base font-bold text-gray-900 dark:text-white mb-1">
                    {item.role}
                  </h4>
                  <p className="font-mono text-xs font-semibold text-coder-green-dark dark:text-coder-cyan mb-3">
                    @ {item.company}
                  </p>
                  <p className="font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-justify">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-dashed border-gray-300 dark:border-coder-border-dark">
            <GraduationCap className="h-5 w-5 text-coder-green-dark dark:text-coder-cyan" />
            <h3 className="font-pixel text-sm sm:text-base text-gray-900 dark:text-white">
              BRANCH: EDUCATION
            </h3>
          </div>

          <div className="relative pl-7 space-y-6">
            <div className="absolute left-[5px] top-2 bottom-2 w-0.5 bg-coder-border-light/40 dark:bg-coder-border-dark" />

            {education.map((item) => (
              <div key={item.id} className="relative">
                <div className="absolute -left-7 top-3 w-3 h-3 bg-blue-600 dark:bg-coder-cyan border-2 border-coder-border-light dark:border-primary-dark" />

                <div className="pixel-card p-5 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-coder-border-light/40 dark:border-coder-cyan/40 bg-secondary-light dark:bg-primary-dark text-blue-700 dark:text-coder-cyan">
                      <GitCommitHorizontal className="w-3.5 h-3.5" />
                      {item.hash}
                    </span>
                    <span className="font-pixel text-[10px] text-gray-600 dark:text-coder-amber">
                      [{item.period}]
                    </span>
                  </div>
                  <h4 className="font-mono text-base font-bold text-gray-900 dark:text-white mb-1">
                    {item.degree}
                  </h4>
                  <p className="font-mono text-xs font-semibold text-blue-700 dark:text-coder-cyan mb-3">
                    @ {item.institution}
                  </p>
                  <p className="font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-justify">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
