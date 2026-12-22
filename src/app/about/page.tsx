import type { Metadata } from 'next';
import AboutMe from '@/components/about/AboutMe';
import AboutResume from '@/components/about/AboutResume';

export const metadata: Metadata = {
  title: 'About',
};

export default function AboutPage() {
  return (
    <div>
      <div className="container mx-auto">
        <AboutMe />
      </div>

      <div className="container mx-auto">
        <AboutResume />
      </div>
    </div>
  );
}
