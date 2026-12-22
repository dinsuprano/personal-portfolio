import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import FooterCopyright from './FooterCopyright';
import { socialLinks, type SocialIconName } from '@/data/socialLinks';

function SocialIcon({ name }: { name: SocialIconName }) {
  const className = 'w-5 h-5 sm:w-6 sm:h-6';

  switch (name) {
    case 'github':
      return <Github className={className} />;
    case 'twitter':
      return <Twitter className={className} />;
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'mail':
      return <Mail className={className} />;
  }
}

export default function AppFooter() {
  return (
    <footer className="container mx-auto mt-20 pb-8">
      <div className="pixel-panel p-6 sm:p-8">
        <div className="flex flex-col justify-center items-center mb-10">
          <p className="font-mono text-xs text-coder-green-dark dark:text-coder-green mb-2">
            {'// ping_me'}
          </p>
          <p className="font-pixel text-xl sm:text-2xl text-gray-900 dark:text-white mb-6 tracking-wide">
            LET&apos;S_CONNECT
          </p>
          <ul className="flex flex-wrap justify-center gap-4 sm:gap-5">
            {socialLinks.map((social) => (
              <li key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="social-icon-container group"
                >
                  <SocialIcon name={social.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterCopyright />
      </div>
    </footer>
  );
}
