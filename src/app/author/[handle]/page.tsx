'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { format, parseISO } from 'date-fns';
import { ArrowLeft, Github, Twitter, Clock, BookOpen, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useArticles } from '@/context/ArticlesContext';

export default function AuthorPage() {
  const params = useParams();
  const handle =
    typeof params?.handle === 'string'
      ? params.handle
      : Array.isArray(params?.handle)
      ? params.handle[0]
      : '';

  const { getAuthor, getByAuthor, authors } = useArticles();
  const author = getAuthor(handle);
  const authorArticles = getByAuthor(handle);
  const otherAuthors = Object.values(authors).filter((a) => a.handle !== handle);

  if (!author) {
    return (
      <>
        <Navbar />
        <main className="max-w-reading mx-auto px-6 py-28 text-center">
          <div className="channel-kicker mb-4 justify-center">404 // COLUMNIST NOT FOUND</div>
          <h1 className="font-serif text-display-sm font-semibold text-ink mb-4">
            Contributor dossier not found.
          </h1>
          <Link href="/archive" className="btn-primary text-xs">
            ← Browse Issue Archive
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const totalMinutes = authorArticles.reduce((acc, a) => acc + a.readingTime, 0);

  return (
    <>
      <Navbar />

      <main className="max-w-magazine mx-auto px-6 lg:px-10 pt-8 pb-16">
        {/* Top bar */}
        <div className="mb-8 border-b border-border pb-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft size={12} />
            Back to Front Page
          </Link>
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            Columnist Dossier // @{author.handle}
          </span>
        </div>

        {/* Columnist Header */}
        <section className="border-b-2 border-ink pb-10 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-8 items-start">
            <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border border-border shrink-0">
              <Image
                src={author.avatar}
                alt={author.name}
                fill
                className="object-cover grayscale"
                sizes="144px"
                priority
              />
            </div>

            <div>
              <div className="channel-kicker mb-2">TBP Columnist</div>
              <h1 className="font-serif text-display-md font-semibold text-ink tracking-tight mb-1">
                {author.name}
              </h1>
              <div className="font-mono text-xs uppercase tracking-widest text-muted mb-5">
                {author.role}
              </div>

              <p className="font-serif text-lg text-ink/90 leading-relaxed max-w-2xl mb-6">
                {author.bio}
              </p>

              {/* Social & Metrics */}
              <div className="flex flex-wrap items-center gap-3">
                {author.github && (
                  <a
                    href={`https://github.com/${author.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs border border-border px-3 py-1.5 text-muted hover:text-ink hover:border-ink transition-colors"
                  >
                    <Github size={12} />
                    github.com/{author.github}
                  </a>
                )}
                {author.twitter && (
                  <a
                    href={`https://twitter.com/${author.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs border border-border px-3 py-1.5 text-muted hover:text-ink hover:border-ink transition-colors"
                  >
                    <Twitter size={12} />@{author.twitter}
                  </a>
                )}
                {author.orcid && (
                  <a
                    href={`https://orcid.org/${author.orcid}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs border border-border px-3 py-1.5 text-muted hover:text-ink hover:border-ink transition-colors"
                  >
                    ORCID: {author.orcid}
                  </a>
                )}

                <span className="ml-auto font-mono text-xs text-muted flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen size={12} className="text-accent" />
                    {authorArticles.length} Published {authorArticles.length === 1 ? 'Essay' : 'Essays'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={12} />
                    {totalMinutes} min total reading
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Published Works */}
        <section className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="font-mono text-meta uppercase tracking-widest text-muted">
              Published Manuscripts by {author.name}
            </h2>
            <span className="flex-1 h-px bg-border" />
          </div>

          {authorArticles.length === 0 ? (
            <p className="text-muted text-sm">No published articles yet.</p>
          ) : (
            <div className="divide-y divide-border border-y border-border">
              {authorArticles.map((article) => {
                let dateStr = article.publishedAt;
                try {
                  dateStr = format(parseISO(article.publishedAt), 'MMM d, yyyy');
                } catch {
                  // ignore
                }
                return (
                  <article
                    key={article.slug}
                    className="py-8 grid grid-cols-1 lg:grid-cols-[180px_1fr_240px] gap-6 items-start group"
                  >
                    <div className="font-mono text-xs text-muted space-y-1">
                      <div className="text-ink font-medium">{dateStr}</div>
                      <div className="text-accent">{article.format}</div>
                      <div>{article.readingTime} min read</div>
                    </div>

                    <div>
                      <div className="channel-kicker mb-2 text-xs">{article.channelCode}</div>
                      <h3 className="font-serif text-2xl font-semibold text-ink leading-snug mb-3 group-hover:text-accent transition-colors">
                        <Link href={`/article/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="text-sm text-muted leading-relaxed mb-4 max-w-2xl">
                        {article.deck}
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[11px] text-muted">{article.txHash}</span>
                        <Link
                          href={`/article/${article.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline ml-auto lg:ml-0"
                        >
                          Read Essay <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>

                    {article.coverImage && (
                      <Link
                        href={`/article/${article.slug}`}
                        className="relative aspect-[16/10] overflow-hidden border border-border block"
                      >
                        <Image
                          src={article.coverImage}
                          alt={article.title}
                          fill
                          className="object-cover grayscale-[25%] group-hover:grayscale-0 transition-all duration-300"
                          sizes="240px"
                        />
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Other Columnists */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-mono text-meta uppercase tracking-widest text-muted">
              More TBP Columnists
            </h2>
            <span className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherAuthors.map((col) => (
              <Link
                key={col.handle}
                href={`/author/${col.handle}`}
                className="border border-border p-5 hover:border-ink transition-colors flex items-center gap-4 group"
              >
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border shrink-0">
                  <Image
                    src={col.avatar}
                    alt={col.name}
                    fill
                    className="object-cover grayscale"
                    sizes="48px"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-base font-semibold text-ink group-hover:text-accent transition-colors truncate">
                    {col.name}
                  </div>
                  <div className="font-mono text-[11px] text-muted truncate">{col.role}</div>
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
