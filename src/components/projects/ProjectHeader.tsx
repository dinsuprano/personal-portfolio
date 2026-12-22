import { Clock, Tag } from 'lucide-react';

export interface SingleProjectHeaderData {
  singleProjectTitle: string;
  singleProjectDate: string;
  singleProjectTag: string;
}

export default function ProjectHeader({
  singleProjectHeader,
}: {
  singleProjectHeader: SingleProjectHeaderData;
}) {
  return (
    <div className="border-b-2 border-coder-border-light dark:border-coder-border-dark pb-6">
      <p className="font-mono text-xs text-coder-green-dark dark:text-coder-green mb-2">
        {'$ cat ./project/manifest.json'}
      </p>
      <h1 className="font-pixel text-left text-2xl sm:text-3xl text-gray-900 dark:text-white mb-5">
        {singleProjectHeader.singleProjectTitle}
      </h1>
      <div className="flex flex-wrap gap-4">
        <div className="inline-flex items-center px-3 py-1 border border-coder-border-light dark:border-coder-border-dark bg-primary-light dark:bg-secondary-dark font-mono text-xs">
          <Clock className="w-3.5 h-3.5 text-coder-green-dark dark:text-coder-green" />
          <span className="ml-2 text-gray-800 dark:text-gray-200">
            {singleProjectHeader.singleProjectDate}
          </span>
        </div>
        <div className="inline-flex items-center px-3 py-1 border border-coder-border-light dark:border-coder-border-dark bg-primary-light dark:bg-secondary-dark font-mono text-xs">
          <Tag className="w-3.5 h-3.5 text-coder-green-dark dark:text-coder-cyan" />
          <span className="ml-2 text-gray-800 dark:text-gray-200">
            {singleProjectHeader.singleProjectTag}
          </span>
        </div>
      </div>
    </div>
  );
}
