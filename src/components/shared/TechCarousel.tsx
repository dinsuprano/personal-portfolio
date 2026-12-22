import Image from 'next/image';

const technologies = [
  { name: 'Next.js', src: '/logos/next.png', tag: 'FRAMEWORK' },
  { name: 'React', src: '/logos/react.png', tag: 'UI' },
  { name: 'Vue.js', src: '/logos/vue.png', tag: 'UI' },
  { name: 'JavaScript', src: '/logos/js1.png', tag: 'LANG' },
  { name: 'Laravel', src: '/logos/laravel.png', tag: 'BACKEND' },
  { name: 'PHP', src: '/logos/php.png', tag: 'LANG' },
  { name: 'Python', src: '/logos/python.png', tag: 'LANG' },
  { name: 'Java', src: '/logos/java.png', tag: 'LANG' },
  { name: 'C', src: '/logos/C.png', tag: 'SYSTEMS' },
  { name: 'PostgreSQL', src: '/logos/postgress.png', tag: 'DB' },
  { name: 'MySQL', src: '/logos/mysql.png', tag: 'DB' },
];

export default function TechCarousel() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className="pixel-card p-4 flex items-center justify-between gap-3 group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 p-1.5 border border-gray-300 dark:border-coder-border-dark bg-secondary-light dark:bg-primary-dark flex-shrink-0 flex items-center justify-center">
                <Image
                  src={tech.src}
                  alt={tech.name}
                  width={28}
                  height={28}
                  className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-200"
                />
              </div>
              <div className="min-w-0">
                <div className="font-mono font-semibold text-xs sm:text-sm text-gray-900 dark:text-gray-100 truncate">
                  {tech.name}
                </div>
                <div className="font-pixel text-[9px] text-gray-500 dark:text-coder-green mt-0.5">
                  [{tech.tag}]
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
