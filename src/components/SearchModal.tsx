'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowRight, Clock, User } from 'lucide-react';
import { useArticles } from '@/context/ArticlesContext';
import clsx from 'clsx';

export default function SearchModal() {
  const { articles, authors, isSearchOpen, setSearchOpen } = useArticles();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return articles.slice(0, 5).map(a => ({ type: 'article' as const, article: a }));
    }

    const matchedArticles = articles
      .filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.deck.toLowerCase().includes(q) ||
        a.channel.toLowerCase().includes(q) ||
        a.author.name.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q)) ||
        a.txHash.toLowerCase().includes(q)
      )
      .map(a => ({ type: 'article' as const, article: a }));

    const matchedAuthors = Object.values(authors)
      .filter(au =>
        au.name.toLowerCase().includes(q) ||
        au.role.toLowerCase().includes(q) ||
        au.handle.toLowerCase().includes(q)
      )
      .map(au => ({ type: 'author' as const, author: au }));

    return [...matchedArticles, ...matchedAuthors].slice(0, 8);
  }, [query, articles, authors]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isSearchOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(i => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(i => (results.length ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        const item = results[selectedIndex];
        setSearchOpen(false);
        if (item.type === 'article') {
          router.push(`/article/${item.article.slug}`);
        } else {
          router.push(`/author/${item.author.handle}`);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, results, selectedIndex, router, setSearchOpen]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-ink/50 dark:bg-black/75 backdrop-blur-xs animate-fadeIn"
      onClick={() => setSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search The Builder Protocol"
    >
      <div
        className="w-full max-w-2xl bg-paper dark:bg-dark-surface border border-ink dark:border-dark-border shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border dark:border-dark-border">
          <Search size={16} className="text-accent shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search essays, channels, tags, authors, or TX hashes..."
            className="flex-1 bg-transparent font-sans text-sm text-ink dark:text-dark-text placeholder:text-muted focus:outline-none"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="font-mono text-xs uppercase tracking-widest text-muted hover:text-ink border border-border dark:border-dark-border px-2 py-0.5"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto divide-y divide-border dark:divide-dark-border">
          <div className="px-5 py-2 bg-border/20 dark:bg-dark-bg/50 font-mono text-[11px] uppercase tracking-widest text-muted">
            {query.trim() ? `${results.length} matching records` : 'Recent Dispatches'}
          </div>

          {results.length === 0 ? (
            <div className="px-5 py-12 text-center">
              <p className="font-serif text-lg text-ink dark:text-dark-text mb-1">No matching dispatches</p>
              <p className="font-mono text-xs text-muted">Try another keyword, channel, or author name.</p>
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === selectedIndex;
              if (item.type === 'article') {
                return (
                  <button
                    key={item.article.slug}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(`/article/${item.article.slug}`);
                    }}
                    className={clsx(
                      'w-full text-left px-5 py-4 flex items-start justify-between gap-4 transition-colors',
                      active ? 'bg-border/30 dark:bg-dark-bg/80' : 'hover:bg-border/20'
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
                          {item.article.channelCode}
                        </span>
                        <span className="font-mono text-[11px] text-muted flex items-center gap-1">
                          <Clock size={10} /> {item.article.readingTime} min
                        </span>
                      </div>
                      <div className="font-serif text-base font-semibold text-ink dark:text-dark-text leading-snug">
                        {item.article.title}
                      </div>
                      <div className="font-sans text-xs text-muted mt-1 line-clamp-1">
                        {item.article.author.name} — {item.article.deck}
                      </div>
                    </div>
                    <ArrowRight size={14} className={clsx('shrink-0 mt-2 transition-opacity', active ? 'text-accent opacity-100' : 'opacity-30')} />
                  </button>
                );
              }

              return (
                <button
                  key={item.author.handle}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    setSearchOpen(false);
                    router.push(`/author/${item.author.handle}`);
                  }}
                  className={clsx(
                    'w-full text-left px-5 py-3.5 flex items-center justify-between gap-4 transition-colors',
                    active ? 'bg-border/30 dark:bg-dark-bg/80' : 'hover:bg-border/20'
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <User size={14} className="text-accent shrink-0" />
                    <div>
                      <div className="font-serif text-sm font-semibold text-ink dark:text-dark-text">
                        {item.author.name}
                      </div>
                      <div className="font-mono text-[11px] text-muted">{item.author.role}</div>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted">Columnist →</span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer hints */}
        <div className="px-5 py-2.5 border-t border-border dark:border-dark-border flex items-center justify-between font-mono text-[11px] text-muted">
          <div className="flex items-center gap-4">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
          </div>
          <span>The Builder Protocol Archive Index</span>
        </div>
      </div>
    </div>
  );
}
