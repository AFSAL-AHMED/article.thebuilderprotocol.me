'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';

interface Heading {
  id: string;
  text: string;
  level: number;
}

export default function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-10% 0px -80% 0px', threshold: 0 }
    );

    headings.forEach(h => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav className="sticky top-24 hidden xl:block" aria-label="Table of contents">
      <div className="mb-4">
        <span className="font-mono text-meta uppercase tracking-widest text-muted">Contents</span>
      </div>
      <ul className="space-y-0.5">
        {headings.map(h => (
          <li key={h.id} style={{ paddingLeft: h.level === 3 ? '0.75rem' : 0 }}>
            <a
              href={`#${h.id}`}
              className={clsx(
                'toc-link text-xs',
                active === h.id && 'active'
              )}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

