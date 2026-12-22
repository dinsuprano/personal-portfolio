import Image from 'next/image';

export interface RelatedProjectData {
  relatedProjectsHeading: string;
  relatedProjects: { id: number; title: string; img: string }[];
}

export default function ProjectRelatedProjects({
  relatedProject,
}: {
  relatedProject: RelatedProjectData;
}) {
  if (relatedProject.relatedProjects.length === 0) return null;

  return (
    <div className="mt-12 pt-10 border-t-2 border-coder-border-light dark:border-coder-border-dark">
      <p className="font-pixel text-lg sm:text-xl text-gray-900 dark:text-white mb-8 text-left">
        {relatedProject.relatedProjectsHeading}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        {relatedProject.relatedProjects.map((item) => (
          <div key={item.id} className="pixel-card p-2">
            <Image
              src={item.img}
              alt={item.title}
              width={400}
              height={300}
              className="w-full h-auto"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
