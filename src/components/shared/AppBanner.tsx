'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowDownCircle, ArrowRight, Terminal } from 'lucide-react';
import { useTheme } from '../ThemeProvider';
import PixelClock from './PixelClock';

interface TerminalLine {
  id: number;
  kind: 'cmd' | 'out' | 'accent' | 'error';
  text: string;
}

const initialLines: TerminalLine[] = [
  { id: 1, kind: 'cmd', text: 'whoami' },
  {
    id: 2,
    kind: 'accent',
    text: 'nuruddin_naim // freelance software developer',
  },
  { id: 3, kind: 'cmd', text: 'cat status.json' },
  {
    id: 4,
    kind: 'out',
    text: '{ "stack": ["Next.js", "React", "Vue", "Laravel"], "open_to_work": true }',
  },
  {
    id: 5,
    kind: 'out',
    text: 'Type "help" below or click a command chip to explore.',
  },
];

const quickCommands = ['help', 'skills', 'time', 'projects', 'about'];

export default function AppBanner({ className = '' }: { className?: string }) {
  const router = useRouter();
  const { toggleTheme, theme } = useTheme();
  const [lines, setLines] = useState<TerminalLine[]>(initialLines);
  const [input, setInput] = useState('');
  const nextId = useRef(initialLines.length + 1);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const addLines = (items: Omit<TerminalLine, 'id'>[]) => {
      setLines((prev) => [
        ...prev,
        ...items.map((item) => ({ ...item, id: nextId.current++ })),
      ]);
    };

    if (cmd === 'clear') {
      setLines([
        {
          id: nextId.current++,
          kind: 'out',
          text: 'Terminal cleared. Type "help" for available commands.',
        },
      ]);
      return;
    }

    const output: Omit<TerminalLine, 'id'>[] = [{ kind: 'cmd', text: raw.trim() }];

    switch (cmd) {
      case 'help':
        output.push(
          {
            kind: 'accent',
            text: 'Available commands:',
          },
          {
            kind: 'out',
            text: '  whoami    - developer profile summary',
          },
          {
            kind: 'out',
            text: '  skills    - list core tech stack',
          },
          {
            kind: 'out',
            text: '  projects  - open /projects explorer',
          },
          {
            kind: 'out',
            text: '  about     - open /about timeline',
          },
          {
            kind: 'out',
            text: '  contact   - open /contact terminal',
          },
          {
            kind: 'out',
            text: '  cv        - download CV_Nuruddin.pdf',
          },
          {
            kind: 'out',
            text: '  time      - print current local timestamp',
          },
          {
            kind: 'out',
            text: '  theme     - toggle dark/light IDE mode',
          },
          {
            kind: 'out',
            text: '  clear     - clear terminal buffer',
          }
        );
        break;
      case 'whoami':
        output.push(
          { kind: 'accent', text: 'Nuruddin Naim — Freelance Software Developer' },
          {
            kind: 'out',
            text: 'B.CS (Software Technology), UKM. Building fast, scalable web apps.',
          }
        );
        break;
      case 'skills':
        output.push(
          {
            kind: 'accent',
            text: '[FRONTEND] Next.js, React, Vue.js, TypeScript, Tailwind CSS',
          },
          {
            kind: 'out',
            text: '[BACKEND]  Laravel, Livewire, Filament, PHP, Node.js, Python, Java, C',
          },
          { kind: 'out', text: '[DATABASE] PostgreSQL, MySQL, Prisma' }
        );
        break;
      case 'time':
      case 'date':
        output.push({
          kind: 'accent',
          text: `[LOCAL_TIME] ${new Date().toLocaleString()}`,
        });
        break;
      case 'theme':
        toggleTheme();
        output.push({
          kind: 'accent',
          text: `Switched theme to ${theme === 'dark' ? 'LIGHT_IDE' : 'DARK_CRT'} mode.`,
        });
        break;
      case 'projects':
        output.push({ kind: 'accent', text: 'Navigating to /projects ...' });
        setTimeout(() => router.push('/projects'), 250);
        break;
      case 'about':
        output.push({ kind: 'accent', text: 'Navigating to /about ...' });
        setTimeout(() => router.push('/about'), 250);
        break;
      case 'contact':
        output.push({ kind: 'accent', text: 'Navigating to /contact ...' });
        setTimeout(() => router.push('/contact'), 250);
        break;
      case 'cv': {
        output.push({ kind: 'accent', text: 'Downloading /files/CV_Nuruddin.pdf ...' });
        const link = document.createElement('a');
        link.href = '/files/CV_Nuruddin.pdf';
        link.download = 'CV_Nuruddin.pdf';
        link.click();
        break;
      }
      default:
        output.push({
          kind: 'error',
          text: `zsh: command not found: ${cmd}. Try "help".`,
        });
    }

    addLines(output);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section
      className={`mt-10 sm:mt-16 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center ${className}`}
    >
      {/* Left Intro Column */}
      <div className="lg:col-span-6 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 border-2 border-coder-border-light dark:border-coder-green/60 bg-primary-light dark:bg-coder-green/10 text-coder-green-dark dark:text-coder-green font-pixel text-[11px] shadow-pixel-sm dark:shadow-none">
          <span className="w-2 h-2 bg-coder-green-dark dark:bg-coder-green animate-pixel-blink" />
          <span>PLAYER_01 // FREELANCE DEV</span>
        </div>

        <h1 className="font-pixel text-3xl sm:text-4xl xl:text-5xl leading-tight tracking-tight text-gray-900 dark:text-white mb-4">
          NURUDDIN NAIM
          <span
            className="inline-block w-3 sm:w-4 h-7 sm:h-10 bg-coder-green-dark dark:bg-coder-green ml-2 align-middle animate-pixel-blink"
            aria-hidden="true"
          />
        </h1>

        <p className="font-mono text-base sm:text-lg font-semibold text-coder-green-dark dark:text-coder-cyan mb-4">
          &gt; Full-Stack Web Developer
        </p>

        <p className="font-mono text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-7 max-w-xl">
          Building efficient, clean, and scalable web applications with modern
          technologies like Next.js, React, Vue, and Laravel.
        </p>

        {/* Pixel Action Buttons */}
        <div className="flex flex-wrap items-center gap-3.5 mb-7">
          <a
            download="CV_Nuruddin.pdf"
            href="/files/CV_Nuruddin.pdf"
            className="pixel-btn px-5 py-3 gap-2"
            aria-label="Download Resume"
          >
            <ArrowDownCircle className="w-4 h-4" />
            <span>DOWNLOAD_CV</span>
          </a>
          <Link
            href="/projects"
            className="pixel-btn-secondary px-5 py-3 gap-2"
            aria-label="Browse Projects"
          >
            <span>VIEW_REPOS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Pixel Specs Strip */}
        <div className="grid grid-cols-3 gap-2.5 max-w-md">
          <div className="border-2 border-coder-border-light dark:border-coder-border-dark bg-primary-light dark:bg-secondary-dark px-3 py-2">
            <div className="font-pixel text-base sm:text-lg text-gray-900 dark:text-coder-green">
              09+
            </div>
            <div className="font-mono text-[10px] text-gray-500 dark:text-gray-400 uppercase">
              Projects
            </div>
          </div>
          <div className="border-2 border-coder-border-light dark:border-coder-border-dark bg-primary-light dark:bg-secondary-dark px-3 py-2">
            <div className="font-pixel text-base sm:text-lg text-gray-900 dark:text-coder-cyan">
              11
            </div>
            <div className="font-mono text-[10px] text-gray-500 dark:text-gray-400 uppercase">
              Tech Stack
            </div>
          </div>
          <div className="border-2 border-coder-border-light dark:border-coder-border-dark bg-primary-light dark:bg-secondary-dark px-3 py-2">
            <div className="font-pixel text-base sm:text-lg text-gray-900 dark:text-coder-amber">
              MY
            </div>
            <div className="font-mono text-[10px] text-gray-500 dark:text-gray-400 uppercase">
              GMT+8
            </div>
          </div>
        </div>
      </div>

      {/* Right Interactive Terminal Column */}
      <div className="lg:col-span-6">
        <div className="pixel-panel overflow-hidden">
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-coder-border-light text-gray-100 dark:bg-ternary-dark border-b-2 border-coder-border-light dark:border-coder-border-dark">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-red-500 inline-block" />
              <span className="w-2.5 h-2.5 bg-coder-amber inline-block" />
              <span className="w-2.5 h-2.5 bg-coder-green inline-block" />
              <span className="ml-2 font-mono text-xs text-gray-300 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-coder-green" />
                <span>zsh — interactive</span>
              </span>
            </div>
            <PixelClock className="text-coder-green" />
          </div>

          {/* Terminal Buffer */}
          <div
            ref={scrollRef}
            className="bg-[#0B0F14] text-gray-200 p-4 h-64 sm:h-72 overflow-y-auto font-mono text-xs sm:text-sm space-y-1.5 text-left"
          >
            {lines.map((line) => (
              <div key={line.id} className="leading-relaxed break-words">
                {line.kind === 'cmd' && (
                  <div>
                    <span className="text-coder-green mr-2">nuruddin@dev:~$</span>
                    <span className="text-white">{line.text}</span>
                  </div>
                )}
                {line.kind === 'accent' && (
                  <div className="text-coder-cyan">{line.text}</div>
                )}
                {line.kind === 'out' && (
                  <div className="text-gray-300 whitespace-pre-wrap">
                    {line.text}
                  </div>
                )}
                {line.kind === 'error' && (
                  <div className="text-red-400">{line.text}</div>
                )}
              </div>
            ))}
          </div>

          {/* Interactive Prompt Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#0F141B] border-t-2 border-coder-border-dark"
          >
            <span className="font-mono text-xs sm:text-sm text-coder-green flex-shrink-0">
              $
            </span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='type "help" and press Enter...'
              aria-label="Interactive terminal input"
              className="w-full bg-transparent border-0 p-0 text-xs sm:text-sm font-mono text-white placeholder-gray-500 focus:ring-0 focus:outline-none"
            />
            <button
              type="submit"
              className="px-2.5 py-1 border border-coder-green text-coder-green hover:bg-coder-green hover:text-primary-dark font-pixel text-[10px] transition-colors flex-shrink-0"
            >
              RUN
            </button>
          </form>

          {/* Quick Command Chips */}
          <div className="px-4 py-2 bg-secondary-light dark:bg-secondary-dark border-t-2 border-coder-border-light dark:border-coder-border-dark flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
              quick_run:
            </span>
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="px-2 py-0.5 font-mono text-[11px] border border-coder-border-light/40 dark:border-coder-border-dark bg-primary-light dark:bg-primary-dark text-gray-800 dark:text-gray-200 hover:border-coder-green-dark dark:hover:border-coder-green hover:text-coder-green-dark dark:hover:text-coder-green transition-colors"
              >
                $ {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
