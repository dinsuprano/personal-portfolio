'use client';

interface ProjectsFilterProps {
  selectOptions?: string[];
  value: string;
  onFilter: (category: string) => void;
}

export default function ProjectsFilter({
  selectOptions = ['Web Application', 'Mobile Application'],
  value,
  onFilter,
}: ProjectsFilterProps) {
  const options = [
    { label: 'ALL', value: '' },
    ...selectOptions.map((opt) => ({
      label: opt.toUpperCase().replace(/\s+/g, '_'),
      value: opt,
    })),
  ];

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Filter projects by category"
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.label}
            type="button"
            onClick={() => onFilter(opt.value)}
            className={`px-3 py-2 font-pixel text-[11px] border-2 transition-all duration-150 ${
              active
                ? 'border-coder-border-light dark:border-coder-green bg-coder-border-light text-white dark:bg-coder-green dark:text-primary-dark shadow-pixel-sm dark:shadow-none'
                : 'border-coder-border-light dark:border-coder-border-dark bg-primary-light dark:bg-secondary-dark text-gray-700 dark:text-gray-300 hover:border-coder-green-dark dark:hover:border-coder-green'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
