'use client';

import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { format, parseISO } from 'date-fns';
import { ArrowLeft, Clock, Shield, Tag } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ReadingProgress from '@/components/ReadingProgress';
import TableOfContents from '@/components/TableOfContents';
import ArticleRenderer from '@/components/ArticleRenderer';
import ProvenanceBox from '@/components/ProvenanceBox';
import AuthorDossier from '@/components/AuthorDossier';
import ShareBar from '@/components/ShareBar';
import ContinueReading from '@/components/ContinueReading';
import { useArticles } from '@/context/ArticlesContext';

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~()[\]{}!?,.:;'"\/\\]/g, '')
    .replace(/\s+/g, '-');
}

function extractHeadings(markdown: string) {
  const headings: { id: string; text: string; level: number }[] = [];
  const lines = markdown.split('\n');
  let inCodeBlock = false;
  const counts: Record<string, number> = {};

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const rawText = match[2].replace(/[`*_]/g, '').trim();
      const baseId = slugifyHeading(rawText);
      const count = counts[baseId] || 0;
      counts[baseId] = count + 1;
      const id = count === 0 ? baseId : `${baseId}-${count}`;
      headings.push({ id, text: rawText, level });
    }
  }
  return headings;
}

export default function ArticlePage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : Array.isArray(params?.slug) ? params.slug[0] : '';
  const { articles, getArticle, customSlugs } = useArticles();

  const article = getArticle(slug);

  const headings = useMemo(() => {
    if (!article) return [];
    return extractHeadings(article.body);
  }, [article]);

  const continueReading = useMemo(() => {
    if (!article) return [];
    const others = articles.filter((a) => a.slug !== article.slug);
    const sameChannel = others.filter((a) => a.channel === article.channel);
    const rest = others.filter((a) => a.channel !== article.channel);
    return [...sameChannel, ...rest].slice(0, 3);
  }, [article, articles]);

  if (!article) {
    return (
      <>
        <Navbar />
        <main className="max-w-reading mx-auto px-6 py-28 text-center">
          <div className="channel-kicker mb-4 justify-center">404 // MANUSCRIPT NOT FOUND</div>
          <h1 className="font-serif text-display-sm font-semibold text-ink mb-4">
            This dispatch could not be located in the archive.
          </h1>
          <p className="text-muted text-sm mb-8">
            It may have been moved, or if it was published in a simulated session, your local storage may have been cleared.
          </p>
          <Link href="/" className="btn-primary text-xs">
            ← Return to Front Page
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  let formattedDate = article.publishedAt;
  try {
    formattedDate = format(parseISO(article.publishedAt), 'MMMM d, yyyy');
  } catch {
    // keep raw string
  }

  return (
    <>
      <ReadingProgress />
      <Navbar />

      <main className="max-w-magazine mx-auto px-6 lg:px-10 pt-8 pb-12">
        {/* Back breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft size={12} />
            Back to Front Page
          </Link>

          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            {customSlugs.includes(article.slug) && (
              <span className="border border-accent/40 text-accent px-2 py-0.5 uppercase tracking-widest text-[10px]">
                Simulated Live
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Shield size={11} className="text-accent" />
              {article.txHash}
            </span>
          </div>
        </div>

        {/* Article Masthead / Header */}
        <header className="max-w-4xl mx-auto mb-10">
          <div className="flex flex-wrap items-center gap-4 mb-5">
            <span className="channel-kicker">{article.channelCode}</span>
            <span className="font-mono text-meta uppercase tracking-widest border border-border px-2.5 py-0.5 text-muted">
              {article.format}
            </span>
          </div>

          <h1 className="font-serif text-display-md lg:text-display-lg font-semibold text-ink leading-[1.07] tracking-tight mb-6">
            {article.title}
          </h1>

          <p className="text-xl text-muted font-serif leading-relaxed mb-8 max-w-3xl">
            {article.deck}
          </p>

          {/* Author & Metadata Strip */}
          <div className="border-y border-border py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-border shrink-0">
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  fill
                  className="object-cover grayscale"
                  sizes="44px"
                />
              </div>
              <div>
                <Link
                  href={`/author/${article.author.handle}`}
                  className="font-sans text-sm font-semibold text-ink hover:text-accent transition-colors block"
                >
                  {article.author.name}
                </Link>
                <span className="font-mono text-xs text-muted">{article.author.role}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-widest text-muted">
              <span>{formattedDate}</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={12} />
                {article.readingTime} min read
              </span>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        {article.coverImage && (
          <figure className="max-w-5xl mx-auto mb-14">
            <div className="relative aspect-[16/9] overflow-hidden border border-border">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1024px"
                priority
              />
            </div>
            {article.coverCredit && (
              <figcaption className="mt-2 text-right font-mono text-xs text-muted">
                Illustration / Photograph: {article.coverCredit}
              </figcaption>
            )}
          </figure>
        )}

        {/* 3-Column Reading Grid: Sticky TOC | 65ch Prose | Margin Rail */}
        <div className="grid grid-cols-1 xl:grid-cols-[220px_minmax(0,65ch)_220px] justify-center gap-10 lg:gap-12">
          {/* Left Rail: Sticky TOC */}
          <aside className="hidden xl:block">
            <TableOfContents headings={headings} />
          </aside>

          {/* Center Column: Distraction-free Prose */}
          <article className="min-w-0">
            <ArticleRenderer body={article.body} footnotes={article.footnotes} />

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-border flex flex-wrap items-center gap-2">
                <Tag size={12} className="text-muted mr-1" />
                {article.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/archive?tag=${encodeURIComponent(tag)}`}
                    className="font-mono text-xs border border-border px-2.5 py-1 text-muted hover:text-ink hover:border-ink transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}

            {/* Provenance Box */}
            <ProvenanceBox article={article} />

            {/* Share Bar + Write for TBP Callout */}
            <ShareBar article={article} />

            {/* Author Dossier */}
            <AuthorDossier author={article.author} />
          </article>

          {/* Right Rail: Margin Info / Footnote Hint */}
          <aside className="hidden xl:block">
            <div className="sticky top-24 space-y-6">
              {article.footnotes && article.footnotes.length > 0 && (
                <div className="border-t border-border pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent block mb-2">
                    Margin Notes
                  </span>
                  <p className="font-sans text-xs text-muted leading-relaxed">
                    Click any numbered superscript marker (e.g. <span className="font-mono text-accent">[1]</span>) in the text to expand inline technical annotations.
                  </p>
                </div>
              )}

              <div className="border-t border-border pt-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">
                  Edition Record
                </span>
                <p className="font-mono text-[11px] text-ink break-all mb-1">{article.txHash}</p>
                <p className="font-mono text-[11px] text-muted">{article.license}</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Continue Reading 3-Article Ribbon */}
        <div className="max-w-5xl mx-auto">
          <ContinueReading articles={continueReading} />
        </div>
      </main>

      <Footer />
    </>
  );
}
