'use client';

import { useEffect, useState } from 'react';

interface PixelClockProps {
  showDate?: boolean;
  className?: string;
}

export default function PixelClock({
  showDate = false,
  className = '',
}: PixelClockProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  const hours = now ? pad(now.getHours()) : '--';
  const minutes = now ? pad(now.getMinutes()) : '--';
  const seconds = now ? pad(now.getSeconds()) : '--';
  const dateStr = now
    ? `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
    : '----/--/--';

  return (
    <div
      className={`inline-flex items-center gap-2 font-pixel text-[11px] sm:text-xs tracking-wider select-none ${className}`}
      aria-label="Live pixel clock"
    >
      <span
        className="inline-block w-2 h-2 bg-coder-green-dark dark:bg-coder-green animate-pixel-blink"
        aria-hidden="true"
      />
      {showDate && (
        <span className="text-gray-500 dark:text-gray-400 hidden md:inline">
          {dateStr}
        </span>
      )}
      <span className="text-gray-900 dark:text-coder-green tabular-nums">
        {hours}
        <span className="animate-pixel-blink">:</span>
        {minutes}
        <span className="animate-pixel-blink">:</span>
        {seconds}
      </span>
    </div>
  );
}
