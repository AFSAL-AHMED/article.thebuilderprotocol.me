'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Sun, Moon, Search, Menu, X, ArrowUpRight } from 'lucide-react';
import { CHANNELS } from '@/lib/articles';
import { useArticles } from '@/context/ArticlesContext';
import clsx from 'clsx';

interface NavbarProps {
  onChannelChange?: (channel: string) => void;
  activeChannel?: string;
  showChannelBar?: boolean;
}

export default function Navbar({ onChannelChange, activeChannel = 'All', showChannelBar = false }: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const { setSearchOpen, articles } = useArticles();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const issue = `VOL. I · ISSUE 12 · ${articles.length} DISPATCHES`;

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 transition-all duration-300',
        'bg-paper/95 dark:bg-dark-bg/95 backdrop-blur-sm',
        scrolled && 'shadow-[0_1px_0_0_var(--color-border)]'
      )}
    >
      {/* Masthead top bar */}
      <div className="masthead-rule px-6 lg:px-10 hidden md:flex">
        <span className="whitespace-nowrap">{dateStr}</span>
        <span className="hidden lg:inline-flex items-center gap-2 text-ink dark:text-dark-text">
          <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
          {issue}
        </span>
        <span className="ml-auto flex items-center gap-6">
          <a
            href="https://thebuilderprotocol.me"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            thebuilderprotocol.me ↗
          </a>
          <a
            href="https://submit.thebuilderprotocol.me"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            submit.thebuilderprotocol.me ↗
          </a>
        </span>
      </div>

      {/* Main nav */}
      <div className="border-b border-border">
        <div className="max-w-magazine mx-auto px-6 lg:px-10 flex items-center justify-between gap-4 h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="flex flex-col leading-none">
              <span className="font-mono text-meta uppercase tracking-widest text-muted text-[10px]">
                The
              </span>
              <span className="font-serif text-xl font-semibold text-ink tracking-tight leading-tight group-hover:text-accent transition-colors">
                Builder Protocol
              </span>
              <span className="font-mono text-meta uppercase tracking-widest text-accent text-[10px]">
                Articles
              </span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-7 mx-auto">
            <Link href="/" className={clsx('nav-link', pathname === '/' && 'active')}>
              Front Page
            </Link>
            <Link href="/archive" className={clsx('nav-link', pathname === '/archive' && 'active')}>
              Issue Archive
            </Link>
            <a
              href="https://thebuilderprotocol.me"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link flex items-center gap-1"
            >
              Main Hub <ArrowUpRight size={12} />
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 border border-border px-2.5 py-1.5 text-muted hover:text-ink hover:border-ink transition-colors font-mono text-xs"
              aria-label="Search articles (Cmd+K)"
            >
              <Search size={13} />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline-block text-[10px] border border-border px-1 py-0.2 text-muted">
                ⌘K
              </kbd>
            </button>

            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 border border-transparent hover:border-border text-muted hover:text-ink transition-colors"
                aria-label="Toggle dark mode"
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            )}

            <a
              href="https://thebuilderprotocol.me"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex btn-accent text-xs px-4 py-2 items-center gap-1.5"
            >
              Submit a Manuscript →
            </a>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 text-muted hover:text-ink transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Channel filter bar */}
      {showChannelBar && (
        <div className="border-b border-border overflow-x-auto scrollbar-none">
          <div className="max-w-magazine mx-auto px-6 lg:px-10 flex items-center gap-0 py-0 min-w-max">
            {CHANNELS.map((channel) => (
              <button
                key={channel}
                onClick={() => onChannelChange?.(channel)}
                className={clsx(
                  'px-4 py-3 text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all border-b-2 border-transparent',
                  activeChannel === channel
                    ? 'text-accent border-b-accent font-medium'
                    : 'text-muted hover:text-ink'
                )}
              >
                {channel}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-b border-border bg-paper dark:bg-dark-bg">
          <div className="px-6 py-4 space-y-3">
            <Link href="/" className="block nav-link py-2" onClick={() => setMenuOpen(false)}>
              Front Page
            </Link>
            <Link href="/archive" className="block nav-link py-2" onClick={() => setMenuOpen(false)}>
              Issue Archive
            </Link>
            <a
              href="https://thebuilderprotocol.me"
              target="_blank"
              rel="noopener noreferrer"
              className="block nav-link py-2"
            >
              The Builder Protocol Hub ↗
            </a>
            <div className="pt-2">
              <a
                href="https://thebuilderprotocol.me"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent w-full justify-center"
              >
                Submit a Manuscript →
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
