import type { Metadata } from 'next';
import ProjectHeader, {
  type SingleProjectHeaderData,
} from '@/components/projects/ProjectHeader';
import ProjectGallery, {
  type ProjectImageItem,
} from '@/components/projects/ProjectGallery';
import ProjectInfo, {
  type ProjectInfoData,
} from '@/components/projects/ProjectInfo';
import ProjectRelatedProjects, {
  type RelatedProjectData,
} from '@/components/projects/ProjectRelatedProjects';

export const metadata: Metadata = {
  title: 'Single Project',
};

const singleProjectHeader: SingleProjectHeaderData = {
  singleProjectTitle: 'Aircraft Tools Management',
  singleProjectDate: 'Aug, 2023',
  singleProjectTag: 'Web Application',
};

const projectImages: ProjectImageItem[] = [
  {
    id: 1,
    title: 'Ui Aircraft Tools Management',
    img: '/images/ui-project-1.jpg',
  },
];

const projectInfo: ProjectInfoData = {
  clientHeading: 'About Client',
  companyInfos: [
    { id: 1, title: 'Name', details: 'Company Ltd' },
    { id: 2, title: 'Services', details: 'UI Design & Frontend Development' },
    { id: 3, title: 'Website', details: 'https://company.com' },
    { id: 4, title: 'Phone', details: '555 8888 888' },
  ],
  objectivesHeading: 'Objective',
  objectivesDetails:
    'Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, natus! Quibusdam enim quod in esse, mollitia molestias incidunt quas ipsa accusamus veniam.',
  technologies: [
    {
      title: 'Tools & Technologies',
      techs: ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'TailwindCSS', 'AdobeXD'],
    },
  ],
  projectDetailsHeading: 'Challenge',
  projectDetails: [
    {
      id: 1,
      details:
        'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil vel illum asperiores dignissimos cumque quibusdam et fugiat voluptatem nobis suscipit explicabo, eaque consequatur nesciunt, fugit eligendi corporis laudantium adipisci soluta? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt totam dolorum, ducimus obcaecati, voluptas facilis molestias nobis ut quam natus similique inventore excepturi optio ipsa deleniti fugit illo. Unde, amet! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum illo necessitatibus perspiciatis! Aperiam perferendis labore temporibus, eos culpa corporis recusandae quas, fuga voluptatibus nesciunt odit libero tenetur neque consequatur ea.',
    },
    {
      id: 2,
      details:
        'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil vel illum asperiores dignissimos cumque quibusdam et fugiat voluptatem nobis suscipit explicabo, eaque consequatur nesciunt, fugit eligendi corporis laudantium adipisci soluta?',
    },
    {
      id: 3,
      details:
        'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil vel illum asperiores dignissimos cumque quibusdam et fugiat voluptatem nobis suscipit explicabo, eaque consequatur nesciunt, fugit eligendi corporis laudantium adipisci soluta?',
    },
    {
      id: 4,
      details:
        'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil vel illum asperiores dignissimos cumque quibusdam et fugiat voluptatem nobis suscipit explicabo, eaque consequatur nesciunt, fugit eligendi corporis laudantium adipisci soluta? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt totam dolorum, ducimus obcaecati, voluptas facilis molestias nobis ut quam natus similique inventore excepturi optio ipsa deleniti fugit illo. Unde, amet! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum illo necessitatibus perspiciatis! Aperiam perferendis labore temporibus, eos culpa corporis recusandae quas, fuga voluptatibus nesciunt odit libero tenetur neque consequatur ea.',
    },
  ],
  socialSharingsHeading: 'Share This',
  socialSharings: [
    {
      id: 1,
      name: 'Twitter',
      icon: 'twitter',
      url: 'https://twitter.com/realstoman',
    },
    {
      id: 2,
      name: 'Instagram',
      icon: 'instagram',
      url: 'https://instagram.com/realstoman',
    },
    {
      id: 3,
      name: 'Facebook',
      icon: 'facebook',
      url: 'https://facebook.com/',
    },
    {
      id: 4,
      name: 'LinkedIn',
      icon: 'linkedin',
      url: 'https://linkedin.com/',
    },
    {
      id: 5,
      name: 'Youtube',
      icon: 'youtube',
      url: 'https://www.youtube.com/c/StomanStudio',
    },
  ],
};

const relatedProject: RelatedProjectData = {
  relatedProjectsHeading: 'Related Projects',
  relatedProjects: [],
};

export default function SingleProjectPage() {
  return (
    <div className="container mx-auto mt-10 sm:mt-20">
      <ProjectHeader singleProjectHeader={singleProjectHeader} />
      <ProjectGallery projectImages={projectImages} />
      <ProjectInfo projectInfo={projectInfo} />
      <ProjectRelatedProjects relatedProject={relatedProject} />
    </div>
  );
}
