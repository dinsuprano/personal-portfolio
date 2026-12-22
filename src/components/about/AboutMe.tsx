import Image from 'next/image';
import { FileCode2, Terminal } from 'lucide-react';

const bios = [
  {
    id: 1,
    bio: 'A skilled software developer with a strong academic background in Software Technology. I hold a Bachelor of Computer Science with Honours from Universiti Kebangsaan Malaysia, where I studied core subjects such as Object-Oriented Programming, Advanced Databases, Operating Systems, Networking, Web Development, and Discrete Mathematics.',
  },
  {
    id: 2,
    bio: 'My expertise lies in web development, specializing in technologies like Laravel, Livewire, React, Vue, PostgreSQL and MySQL, alongside proficiency in programming languages such as JavaScript, Java, Python, and C. With a solid foundation in database management and system optimization, I am passionate about developing efficient and scalable applications while continuously exploring new advancements in technology.',
  },
];

const specs = [
  { label: 'USER', value: 'nuruddin@dev' },
  { label: 'ROLE', value: 'Freelance Dev' },
  { label: 'DEGREE', value: 'B.CS (Hons) UKM' },
  { label: 'STATUS', value: 'OPEN_TO_WORK' },
];

export default function AboutMe() {
  return (
    <section className="pt-8 sm:pt-12">
      <div className="mb-8 border-b-2 border-coder-border-light dark:border-coder-border-dark pb-4">
        <p className="font-mono text-xs text-coder-green-dark dark:text-coder-green mb-1">
          {'$ neofetch && cat README.md'}
        </p>
        <h1 className="font-pixel text-xl sm:text-2xl text-gray-900 dark:text-white tracking-wide">
          ABOUT_ME
        </h1>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left Neofetch Profile Card */}
        <div className="xl:col-span-4 pixel-panel overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-coder-border-light text-white dark:bg-ternary-dark border-b-2 border-coder-border-light dark:border-coder-border-dark">
            <div className="flex items-center gap-2 font-mono text-xs">
              <Terminal className="w-3.5 h-3.5 text-coder-green" />
              <span>profile.sys</span>
            </div>
            <span className="font-pixel text-[9px] text-coder-green">ONLINE</span>
          </div>

          <div className="p-6 flex flex-col items-center">
            <div className="p-1.5 border-2 border-coder-border-light dark:border-coder-green bg-secondary-light dark:bg-primary-dark shadow-pixel-sm dark:shadow-pixel-dark-sm mb-5">
              <Image
                src="/images/profile.png"
                alt="Nuruddin Naim"
                width={176}
                height={176}
                className="h-44 w-44 object-cover grayscale hover:grayscale-0 transition-all duration-300"
                priority
              />
            </div>

            <div className="w-full space-y-2 font-mono text-xs border-t-2 border-dashed border-gray-300 dark:border-coder-border-dark pt-4">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="font-pixel text-[10px] text-coder-green-dark dark:text-coder-green">
                    {spec.label}
                  </span>
                  <span className="text-gray-800 dark:text-gray-200 text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Code-Editor README Panel */}
        <div className="xl:col-span-8 pixel-panel overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-ternary-light dark:bg-ternary-dark border-b-2 border-coder-border-light dark:border-coder-border-dark">
            <div className="flex items-center gap-2 font-mono text-xs text-gray-800 dark:text-gray-200">
              <FileCode2 className="w-4 h-4 text-coder-green-dark dark:text-coder-cyan" />
              <span>README.md</span>
            </div>
            <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
              markdown // utf-8
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-5 text-left">
            <div className="font-mono text-xs text-coder-green-dark dark:text-coder-green">
              # Nuruddin Naim — Software Developer
            </div>
            {bios.map((item, idx) => (
              <div key={item.id} className="flex gap-4">
                <span className="font-mono text-xs text-gray-400 dark:text-gray-600 select-none pt-1">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="font-mono text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
                  {item.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
