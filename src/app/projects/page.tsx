import type { Metadata } from 'next';
import ProjectsGrid from '@/components/projects/ProjectsGrid';

export const metadata: Metadata = {
  title: 'Projects',
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto">
      <ProjectsGrid />
    </div>
  );
}
