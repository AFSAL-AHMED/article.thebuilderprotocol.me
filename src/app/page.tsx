'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  CoverStory,
  ArticleCard,
  ArticleListItem,
  EditorsPick,
  NewsWire,
} from '@/components/ArticleCards';
import { useArticles } from '@/context/ArticlesContext';
import { CHANNELS } from '@/lib/articles';

export default function HomePage() {
  const { articles, customSlugs, setDeskOpen } = useArticles();
  const [activeChannel, setActiveChannel] = useState('All');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ch = params.get('channel');
    if (ch && CHANNELS.includes(ch)) {
      setActiveChannel(ch);
    }
  }, []);

  // If a simulated article was published, feature the newest or the designated featured article
  const featured =
    activeChannel === 'All'
      ? articles.find((a) => customSlugs.includes(a.slug)) || articles.find((a) => a.featured) || articles[0]
      : articles.find((a) => a.channel === activeChannel) || articles[0];

  const editorsPick = articles.find((a) => a.editorsPick && a.slug !== featured.slug);

  const filtered =
    activeChannel === 'All'
      ? articles
      : articles.filter(
          (a) =>
            a.channel === activeChannel ||
            a.channel.toLowerCase().includes(activeChannel.toLowerCase())
        );

  const restArticles = filtered.filter((a) => a.slug !== featured?.slug);

  return (
    <>
      <Navbar
        showChannelBar
        activeChannel={activeChannel}
        onChannelChange={setActiveChannel}
      />

      <main className="max-w-magazine mx-auto px-6 lg:px-10">
        {/* Channel filter banner when filtered */}
        {activeChannel !== 'All' && (
          <div className="pt-8 pb-2 border-b border-border flex items-center justify-between gap-4">
            <div>
              <span className="font-mono text-meta uppercase tracking-widest text-accent block mb-1">
                Channel View
              </span>
              <h1 className="font-serif text-3xl font-semibold text-ink">{activeChannel}</h1>
            </div>
            <button
              onClick={() => setActiveChannel('All')}
              className="font-mono text-xs uppercase tracking-widest text-muted hover:text-ink border border-border px-3 py-1.5"
            >
              All Channels ×
            </button>
          </div>
        )}

        {/* Cover Story */}
        {filtered.length > 0 && featured && (
          <section className="pt-10">
            {customSlugs.includes(featured.slug) && (
              <div className="mb-4 inline-flex items-center gap-2 border border-accent/40 bg-accent/5 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-accent">
                <span>● Live Simulated Publication from Editorial Desk</span>
              </div>
            )}
            <CoverStory article={featured} />
          </section>
        )}

        {/* Main content grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-8 xl:gap-12">
          {/* Left: curated editorial columns */}
          <div>
            {/* 2-column deep dives */}
            {restArticles.length > 0 && (
              <section className="mb-12">
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="font-mono text-meta uppercase tracking-widest text-muted">
                    Deep Dives &amp; Dispatches
                  </h2>
                  <span className="flex-1 h-px bg-border" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {restArticles.slice(0, 2).map((article) => (
                    <ArticleCard key={article.slug} article={article} />
                  ))}
                </div>
              </section>
            )}

            {/* Editor's pick pull-quote banner */}
            {editorsPick && activeChannel === 'All' && <EditorsPick article={editorsPick} />}

            {/* 3-column index list */}
            {restArticles.length > 2 && (
              <section className="mb-12">
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="font-mono text-meta uppercase tracking-widest text-muted">
                    Issue Index
                  </h2>
                  <span className="flex-1 h-px bg-border" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-border pt-6">
                  {restArticles.slice(2).map((article, i) => (
                    <div
                      key={article.slug}
                      className="md:border-r md:last:border-r-0 border-border md:pr-6 last:pr-0"
                    >
                      <ArticleListItem article={article} index={i} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {filtered.length === 0 && (
              <div className="py-20 text-center border border-border my-8 px-6">
                <p className="font-mono text-meta uppercase tracking-widest text-muted mb-2">
                  {activeChannel}
                </p>
                <p className="font-serif text-2xl text-ink mb-2">
                  No dispatches filed in this channel yet.
                </p>
                <p className="text-sm text-muted max-w-md mx-auto mb-6">
                  Be the first builder to inaugurate this column or test a draft using the Editorial Desk simulator.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="https://thebuilderprotocol.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent text-xs"
                  >
                    Submit a Manuscript →
                  </a>
                  <button onClick={() => setDeskOpen(true)} className="btn-ghost text-xs">
                    Simulate via Editorial Desk
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: news wire */}
          <aside className="xl:border-l xl:border-border xl:pl-8">
            <div className="sticky top-28">
              <NewsWire />

              {/* Submit CTA */}
              <div className="mt-6 border border-accent/30 p-5">
                <div className="font-mono text-xs uppercase tracking-widest text-accent mb-2">
                  Write for TBP
                </div>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  Got an engineering deep-dive, founder story, or open-source dispatch? Submit directly via the contributor gateway.
                </p>
                <a
                  href="https://thebuilderprotocol.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent text-xs w-full justify-center"
                >
                  Submit a Manuscript →
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
