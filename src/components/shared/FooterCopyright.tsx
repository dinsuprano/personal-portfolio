'use client';

import { useEffect, useState } from 'react';

export default function FooterCopyright() {
  const copyrightDate = new Date().getFullYear();
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setUptime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = String(Math.floor(uptime / 60)).padStart(2, '0');
  const secs = String(uptime % 60).padStart(2, '0');

  return (
    <div className="border-t-2 border-coder-border-light dark:border-coder-border-dark pt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-mono text-gray-600 dark:text-gray-400">
      <div>&copy; {copyrightDate} Nuruddin Naim // All rights reserved.</div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="px-2 py-0.5 border border-gray-300 dark:border-coder-border-dark bg-primary-light dark:bg-secondary-dark">
          UTF-8
        </span>
        <span className="px-2 py-0.5 border border-gray-300 dark:border-coder-border-dark bg-primary-light dark:bg-secondary-dark">
          Next.js + TS
        </span>
        <span className="px-2 py-0.5 border border-coder-green-dark/40 dark:border-coder-green/40 text-coder-green-dark dark:text-coder-green font-pixel text-[10px]">
          UPTIME {mins}:{secs}
        </span>
      </div>
    </div>
  );
}
