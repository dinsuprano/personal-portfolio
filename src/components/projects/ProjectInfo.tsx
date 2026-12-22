import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

export type ShareIconName =
  | 'twitter'
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'youtube';

export interface ProjectInfoData {
  clientHeading: string;
  companyInfos: { id: number; title: string; details: string }[];
  objectivesHeading: string;
  objectivesDetails: string;
  technologies: { title: string; techs: string[] }[];
  projectDetailsHeading: string;
  projectDetails: { id: number; details: string }[];
  socialSharingsHeading: string;
  socialSharings: {
    id: number;
    name: string;
    icon: ShareIconName;
    url: string;
  }[];
}

function ShareIcon({ icon }: { icon: ShareIconName }) {
  const className = 'w-4 h-4';
  switch (icon) {
    case 'twitter':
      return <Twitter className={className} />;
    case 'instagram':
      return <Instagram className={className} />;
    case 'facebook':
      return <Facebook className={className} />;
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'youtube':
      return <Youtube className={className} />;
  }
}

export default function ProjectInfo({
  projectInfo,
}: {
  projectInfo: ProjectInfoData;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
      <div className="lg:col-span-4 pixel-panel p-6 text-left space-y-6">
        <div>
          <p className="font-pixel text-sm text-gray-900 dark:text-coder-green mb-3">
            {projectInfo.clientHeading}
          </p>
          <ul className="space-y-1.5 font-mono text-xs sm:text-sm">
            {projectInfo.companyInfos.map((info) => (
              <li key={info.id} className="text-gray-700 dark:text-gray-300">
                <span className="text-gray-500 dark:text-gray-400">
                  {info.title}:{' '}
                </span>
                <span>{info.details}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-pixel text-sm text-gray-900 dark:text-coder-green mb-2">
            {projectInfo.objectivesHeading}
          </p>
          <p className="font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {projectInfo.objectivesDetails}
          </p>
        </div>

        <div>
          <p className="font-pixel text-sm text-gray-900 dark:text-coder-green mb-2">
            {projectInfo.technologies[0].title}
          </p>
          <div className="flex flex-wrap gap-2">
            {projectInfo.technologies[0].techs.map((tech) => (
              <span key={tech} className="pixel-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="font-pixel text-sm text-gray-900 dark:text-coder-green mb-3">
            {projectInfo.socialSharingsHeading}
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {projectInfo.socialSharings.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Share on ${social.name}`}
                className="p-2 border-2 border-coder-border-light dark:border-coder-border-dark bg-secondary-light dark:bg-primary-dark text-gray-600 dark:text-gray-300 hover:border-coder-green-dark dark:hover:border-coder-green hover:text-coder-green-dark dark:hover:text-coder-green transition-colors"
              >
                <ShareIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 pixel-panel p-6 sm:p-8 text-left">
        <p className="font-pixel text-lg text-gray-900 dark:text-white mb-5">
          {projectInfo.projectDetailsHeading}
        </p>
        {projectInfo.projectDetails.map((projectDetail) => (
          <p
            key={projectDetail.id}
            className="font-mono mb-4 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed"
          >
            {projectDetail.details}
          </p>
        ))}
      </div>
    </div>
  );
}
