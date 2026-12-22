'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GitBranch, Menu, Terminal, X } from 'lucide-react';
import ThemeSwitcher from '../ThemeSwitcher';
import HireMeModal, { type HireCategory } from '../HireMeModal';
import AppHeaderLinks from './AppHeaderLinks';
import NLogo from './NLogo';
import PixelClock from './PixelClock';

const categories: HireCategory[] = [
  { id: 1, value: 'web', name: 'Web Application' },
  { id: 2, value: 'mobile', name: 'Mobile Application' },
  { id: 3, value: 'ui-ux', name: 'UI/UX Design' },
  { id: 4, value: 'wordpress', name: 'Wordpress Development' },
  { id: 5, value: 'ecommerce', name: 'E-commerce System' },
];

export default function AppHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [modal, setModal] = useState(false);

  const toggleModal = useCallback(() => {
    setModal((prev) => !prev);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('overflow-y-hidden', modal);
    return () => {
      document.documentElement.classList.remove('overflow-y-hidden');
    };
  }, [modal]);

  const routePath = pathname === '/' ? '~' : `~${pathname}`;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top IDE / Pixel System Status Bar */}
      <div className="bg-coder-border-light text-gray-100 dark:bg-secondary-dark border-b-2 border-coder-border-light dark:border-coder-border-dark">
        <div className="container mx-auto flex items-center justify-between py-1.5 text-[11px] font-mono">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-coder-green font-semibold truncate">
              <Terminal className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">nuruddin@dev:{routePath}$</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-gray-400">
              <GitBranch className="w-3 h-3 text-coder-cyan" />
              <span>main</span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 border border-coder-green/40 bg-coder-green/10 text-coder-green font-pixel text-[10px]">
              READY_TO_BUILD
            </span>
            <PixelClock showDate className="text-coder-green" />
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        id="nav"
        className="w-full border-b-2 border-coder-border-light dark:border-coder-border-dark bg-secondary-light/95 dark:bg-primary-dark/95 backdrop-blur-sm transition-colors duration-200"
      >
        <div className="container mx-auto py-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex justify-between items-center">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-2.5 group"
              >
                <div className="p-1.5 border-2 border-coder-border-light dark:border-coder-green bg-primary-light dark:bg-secondary-dark shadow-pixel-sm dark:shadow-pixel-dark-sm group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <NLogo className="w-6 h-6 text-gray-900 dark:text-coder-green" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-pixel text-xs sm:text-sm text-gray-900 dark:text-white tracking-wider">
                    NURUDDIN.DEV
                  </span>
                  <span className="font-mono text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                    v2.0 // next.js
                  </span>
                </div>
              </Link>

              <div className="flex items-center gap-2 sm:hidden">
                <ThemeSwitcher />
                <button
                  onClick={() => setIsOpen((prev) => !prev)}
                  type="button"
                  className="p-1.5 border-2 border-coder-border-light dark:border-coder-border-dark bg-primary-light dark:bg-secondary-dark text-gray-900 dark:text-gray-100"
                  aria-label="Hamburger Menu"
                  aria-expanded={isOpen}
                >
                  {isOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <AppHeaderLinks
              isOpen={isOpen}
              onNavigate={() => setIsOpen(false)}
              onHireClick={toggleModal}
            />

            <div className="hidden sm:flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleModal}
                className="pixel-btn px-3.5 py-1.5"
              >
                HIRE_ME
              </button>
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </nav>

      <HireMeModal
        showModal={toggleModal}
        modal={modal}
        categories={categories}
      />
    </header>
  );
}
