'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface AppHeaderLinksProps {
  isOpen: boolean;
  onNavigate?: () => void;
  onHireClick?: () => void;
}

const navItems = [
  { href: '/', label: 'index.tsx' },
  { href: '/projects', label: 'projects.ts' },
  { href: '/about', label: 'about.md' },
  { href: '/contact', label: 'contact.sh' },
];

export default function AppHeaderLinks({
  isOpen,
  onNavigate,
  onHireClick,
}: AppHeaderLinksProps) {
  const pathname = usePathname();

  return (
    <div
      className={`${
        isOpen ? 'flex' : 'hidden'
      } sm:flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-1.5 pt-4 pb-2 sm:py-0 border-t-2 sm:border-t-0 border-coder-border-light dark:border-coder-border-dark mt-3 sm:mt-0`}
    >
      {navItems.map((item) => {
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`px-3 py-1.5 font-mono text-xs sm:text-sm border-2 transition-all duration-150 ${
              isActive
                ? 'border-coder-border-light dark:border-coder-green bg-coder-border-light text-white dark:bg-coder-green/15 dark:text-coder-green font-semibold'
                : 'border-transparent text-gray-700 dark:text-gray-300 hover:border-coder-border-light dark:hover:border-coder-border-dark hover:bg-ternary-light dark:hover:bg-ternary-dark'
            }`}
          >
            <span className="text-coder-green-dark dark:text-coder-green mr-1">
              {isActive ? '>' : './'}
            </span>
            {item.label}
          </Link>
        );
      })}

      {onHireClick && (
        <button
          type="button"
          onClick={() => {
            onNavigate?.();
            onHireClick();
          }}
          className="sm:hidden mt-2 pixel-btn px-4 py-2 text-left"
        >
          ./hire_me.sh
        </button>
      )}
    </div>
  );
}
