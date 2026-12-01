'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { format, parseISO } from 'date-fns';
import { ArrowRight, Search, Clock, Shield } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useArticles } from '@/context/ArticlesContext';
import { CHANNELS } from '@/lib/articles';
import clsx from 'clsx';

export default function ArchivePage() {
  const { articles, authors, customSlugs } = useArticles();
  const [selectedChannel, setSelectedChannel] = useState('All');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tag = params.get('tag');
    const channel = params.get('channel');
    if (tag) setSelectedTag(tag);
    if (channel && CHANNELS.includes(channel)) setSelectedChannel(channel);
  }, []);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      if (selectedChannel !== 'All' && a.channel !== selectedChannel) return false;
      if (selectedTag && !a.tags.includes(selectedTag)) return false;
      if (filterText.trim()) {
        const q = filterText.trim().toLowerCase();
        const match =
          a.title.toLowerCase().includes(q) ||
          a.deck.toLowerCase().includes(q) ||
          a.author.name.toLowerCase().includes(q) ||
          a.txHash.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [articles, selectedChannel, selectedTag, filterText]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((a) => a.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [articles]);

  return (
    <>
      <Navbar />

      <main className="max-w-magazine mx-auto px-6 lg:px-10 pt-10 pb-16">
        {/* Archive Masthead */}
        <header className="border-b-2 border-ink pb-8 mb-10">
          <div className="channel-kicker mb-3">Vol. I // Complete Ledger</div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-display-md font-semibold text-ink tracking-tight mb-3">
                Issue Archive &amp; Index
              </h1>
              <p className="text-body-md text-muted max-w-2xl">
                Every verified manuscript published on The Builder Protocol—indexed by channel,
                contributor, and immutable provenance hash.
              </p>
            </div>
            <div className="font-mono text-xs text-muted border border-border px-4 py-2.5">
              Total Indexed Records:{' '}
              <span className="text-ink font-semibold">{articles.length}</span>
            </div>
          </div>
        </header>

        {/* Controls */}
        <section className="mb-10 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-center">
            <div className="relative">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter archive by title, author, or TX hash..."
                className="w-full border border-border bg-transparent pl-10 pr-4 py-2.5 text-sm font-sans text-ink placeholder:text-muted focus:outline-none focus:border-ink"
              />
            </div>

            {(selectedChannel !== 'All' || selectedTag || filterText) && (
              <button
                onClick={() => {
                  setSelectedChannel('All');
                  setSelectedTag(null);
                  setFilterText('');
                }}
                className="font-mono text-xs uppercase tracking-widest text-accent border border-accent/40 px-4 py-2.5 hover:bg-accent hover:text-white transition-colors"
              >
                Reset Filters ×
              </button>
            )}
          </div>

          {/* Channel pills */}
          <div className="flex flex-wrap gap-1.5">
            {CHANNELS.map((ch) => (
              <button
                key={ch}
                onClick={() => setSelectedChannel(ch)}
                className={clsx(
                  'px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors',
                  selectedChannel === ch
                    ? 'border-accent bg-accent text-white'
                    : 'border-border text-muted hover:text-ink hover:border-ink'
                )}
              >
                {ch}
              </button>
            ))}
          </div>

          {/* Tag strip */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted mr-2">
              Topics:
            </span>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={clsx(
                  'font-mono text-[11px] px-2 py-0.5 border transition-colors',
                  selectedTag === tag
                    ? 'border-ink bg-ink text-paper'
                    : 'border-border text-muted hover:text-ink'
                )}
              >
                #{tag}
              </button>
            ))}
          </div>
        </section>

        {/* Ledger Index */}
        <section className="mb-16">
          {filtered.length === 0 ? (
            <div className="border border-border py-16 text-center">
              <p className="font-serif text-xl text-ink mb-2">No matching records in the archive.</p>
              <p className="font-mono text-xs text-muted">Try clearing the active channel or topic filter.</p>
            </div>
          ) : (
            <div className="divide-y divide-border border-y border-border">
              {filtered.map((article) => {
                let dateStr = article.publishedAt;
                try {
                  dateStr = format(parseISO(article.publishedAt), 'MMM dd, yyyy');
                } catch {
                  // ignore
                }
                return (
                  <article
                    key={article.slug}
                    className="py-6 grid grid-cols-1 lg:grid-cols-[150px_1fr_220px] gap-5 items-start group"
                  >
                    <div className="font-mono text-xs text-muted space-y-1">
                      <div className="text-ink font-medium">{dateStr}</div>
                      <div>{article.format}</div>
                      <div className="inline-flex items-center gap-1">
                        <Clock size={10} /> {article.readingTime} min
                      </div>
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="channel-kicker text-xs">{article.channelCode}</span>
                        {customSlugs.includes(article.slug) && (
                          <span className="font-mono text-[10px] uppercase tracking-widest border border-accent/40 text-accent px-1.5 py-0.5">
                            Simulated
                          </span>
                        )}
                      </div>
                      <h2 className="font-serif text-xl lg:text-2xl font-semibold text-ink leading-snug mb-2 group-hover:text-accent transition-colors">
                        <Link href={`/article/${article.slug}`}>{article.title}</Link>
                      </h2>
                      <p className="text-sm text-muted leading-relaxed mb-3 line-clamp-2 max-w-2xl">
                        {article.deck}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs">
                        <Link
                          href={`/author/${article.author.handle}`}
                          className="font-sans font-medium text-ink hover:text-accent transition-colors"
                        >
                          By {article.author.name}
                        </Link>
                        <span className="font-mono text-[11px] text-muted inline-flex items-center gap-1">
                          <Shield size={10} className="text-accent" />
                          {article.txHash}
                        </span>
                      </div>
                    </div>

                    <div className="flex lg:justify-end items-center">
                      <Link
                        href={`/article/${article.slug}`}
                        className="btn-ghost text-xs"
                      >
                        Read Manuscript <ArrowRight size={12} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Columnist Directory */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-mono text-meta uppercase tracking-widest text-muted">
              Contributing Columnists
            </h2>
            <span className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Object.values(authors).map((author) => (
              <Link
                key={author.handle}
                href={`/author/${author.handle}`}
                className="border border-border p-5 hover:border-ink transition-colors flex items-center gap-4 group"
              >
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border shrink-0">
                  <Image
                    src={author.avatar}
                    alt={author.name}
                    fill
                    className="object-cover grayscale"
                    sizes="48px"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-base font-semibold text-ink group-hover:text-accent transition-colors truncate">
                    {author.name}
                  </div>
                  <div className="font-mono text-[11px] text-muted truncate">{author.role}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
