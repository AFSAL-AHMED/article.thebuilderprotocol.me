'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useArticles } from '@/context/ArticlesContext';

export default function Footer() {
  const { setDeskOpen } = useArticles();
  const currentYear = new Date().getFullYear();

  const footerChannels = [
    'Engineering',
    'Artificial Intelligence',
    'Startups & Entrepreneurship',
    'Research & Science',
    'Open Source',
    'Product & Design',
  ];

  return (
    <footer className="border-t-2 border-ink mt-20">
      <div className="max-w-magazine mx-auto px-6 lg:px-10">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <span className="font-mono text-meta uppercase tracking-widest text-muted text-xs block">
                The
              </span>
              <span className="font-serif text-2xl font-semibold text-ink tracking-tight leading-tight">
                Builder Protocol
              </span>
              <span className="font-mono text-meta uppercase tracking-widest text-accent text-xs block">
                Editorial
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed max-w-xs mb-5">
              The Builder Protocol is a platform for serious technical writing—engineering explainers,
              founder stories, research analysis, and open-source dispatches for the builder community.
            </p>
            <a
              href="https://thebuilderprotocol.me"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent text-xs inline-flex"
            >
              Submit a Manuscript →
            </a>
          </div>

          {/* Navigation */}
          <div>
            <span className="font-mono text-meta uppercase tracking-widest text-muted block mb-4">
              Navigate
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="nav-link text-sm">
                  Front Page
                </Link>
              </li>
              <li>
                <Link href="/archive" className="nav-link text-sm">
                  Issue Archive
                </Link>
              </li>
              <li>
                <a
                  href="https://thebuilderprotocol.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link text-sm flex items-center gap-1"
                >
                  Main Hub <ArrowUpRight size={11} />
                </a>
              </li>
              <li>
                <a
                  href="https://submit.thebuilderprotocol.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link text-sm flex items-center gap-1"
                >
                  Submit <ArrowUpRight size={11} />
                </a>
              </li>
            </ul>
          </div>

          {/* Channels */}
          <div>
            <span className="font-mono text-meta uppercase tracking-widest text-muted block mb-4">
              Channels
            </span>
            <ul className="space-y-2.5">
              {footerChannels.map((ch) => (
                <li key={ch}>
                  <Link href={`/?channel=${encodeURIComponent(ch)}`} className="nav-link text-sm">
                    {ch}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-5 flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-xs text-muted uppercase tracking-wider">
            © {currentYear} The Builder Protocol. All articles are author-retained under their respective licenses.
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#editorial-desk"
              onClick={(e) => {
                e.preventDefault();
                setDeskOpen(true);
              }}
              className="font-mono text-xs text-muted/60 hover:text-accent transition-colors"
            >
              Editorial Desk
            </a>
            <span className="font-mono text-xs text-muted/50">article.thebuilderprotocol.me</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
