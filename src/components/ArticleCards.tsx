import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { Clock, ArrowRight } from 'lucide-react';
import { Article } from '@/lib/articles';
import clsx from 'clsx';

function ReadingTime({ minutes }: { minutes: number }) {
  return (
    <span className="inline-flex items-center gap-1 font-mono text-meta uppercase tracking-widest text-muted">
      <Clock size={10} />
      {minutes} min read
    </span>
  );
}

function ChannelKicker({ code }: { code: string }) {
  return <span className="channel-kicker">{code}</span>;
}

function TimeAgo({ dateStr }: { dateStr: string }) {
  try {
    return (
      <span className="font-mono text-meta uppercase tracking-widest text-muted">
        {formatDistanceToNow(parseISO(dateStr), { addSuffix: true })}
      </span>
    );
  } catch {
    return null;
  }
}

// ══════════════════════════════════════
// COVER STORY (Featured Hero)
// ══════════════════════════════════════
export function CoverStory({ article }: { article: Article }) {
  return (
    <article className="border-b border-border pb-10 mb-10">
      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-0 items-start">
        {/* Text side */}
        <div className="order-2 lg:order-1 py-8 lg:pr-10 lg:border-r border-border">
          <div className="mb-4">
            <ChannelKicker code={article.channelCode} />
          </div>

          <h1 className="font-serif text-display-md lg:text-display-lg font-semibold text-ink leading-[1.07] tracking-tight mb-5">
            <Link href={`/article/${article.slug}`} className="hover:text-accent transition-colors duration-200">
              {article.title}
            </Link>
          </h1>

          <p className="text-body-lg text-muted leading-relaxed mb-6 max-w-prose">
            {article.deck}
          </p>

          {article.pullQuote && (
            <blockquote className="border-l-2 border-accent pl-5 my-6">
              <p className="font-serif text-lg italic text-ink leading-snug">
                "{article.pullQuote}"
              </p>
            </blockquote>
          )}

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6">
            <Link href={`/author/${article.author.handle}`}
              className="font-sans text-sm font-medium text-ink hover:text-accent transition-colors">
              {article.author.name}
            </Link>
            <span className="text-muted text-sm">{article.author.role}</span>
            <ReadingTime minutes={article.readingTime} />
            <TimeAgo dateStr={article.publishedAt} />
          </div>

          <Link
            href={`/article/${article.slug}`}
            className="inline-flex items-center gap-2 mt-8 font-sans text-sm font-medium text-accent hover:gap-3 transition-all"
          >
            Read the full piece <ArrowRight size={14} />
          </Link>
        </div>

        {/* Image side */}
        <div className="order-1 lg:order-2 relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px] lg:min-h-[480px] overflow-hidden">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          {article.coverCredit && (
            <span className="absolute bottom-2 right-3 font-mono text-xs text-white/50">
              {article.coverCredit}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

// ══════════════════════════════════════
// ARTICLE CARD — Full featured (2-col)
// ══════════════════════════════════════
export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card-editorial group">
      <div className="mb-3">
        <ChannelKicker code={article.channelCode} />
      </div>
      <h2 className="font-serif text-display-sm font-semibold text-ink leading-tight mb-3 group-hover:text-accent transition-colors">
        <Link href={`/article/${article.slug}`}>
          {article.title}
        </Link>
      </h2>
      <p className="text-body-sm text-muted leading-relaxed mb-4 line-clamp-3">
        {article.deck}
      </p>
      {article.coverImage && (
        <div className="relative aspect-[16/9] overflow-hidden mb-4">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          />
        </div>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-auto">
        <Link href={`/author/${article.author.handle}`}
          className="font-sans text-sm font-medium text-ink hover:text-accent transition-colors">
          {article.author.name}
        </Link>
        <ReadingTime minutes={article.readingTime} />
        <TimeAgo dateStr={article.publishedAt} />
      </div>
    </article>
  );
}

// ══════════════════════════════════════
// ARTICLE LIST ITEM — Compact (3-col index)
// ══════════════════════════════════════
export function ArticleListItem({ article, index }: { article: Article; index: number }) {
  return (
    <article className={clsx(
      'flex gap-5 items-start',
      'border-b border-border pb-5 last:border-0 last:pb-0'
    )}>
      <span className="font-mono text-3xl font-light text-border leading-none shrink-0 select-none w-8 text-right">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="flex-1 min-w-0">
        <div className="mb-1.5">
          <ChannelKicker code={article.channelCode} />
        </div>
        <h3 className="font-serif text-lg font-semibold text-ink leading-tight mb-2 hover:text-accent transition-colors">
          <Link href={`/article/${article.slug}`}>{article.title}</Link>
        </h3>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Link href={`/author/${article.author.handle}`}
            className="font-sans text-xs font-medium text-muted hover:text-ink transition-colors">
            {article.author.name}
          </Link>
          <ReadingTime minutes={article.readingTime} />
        </div>
      </div>
    </article>
  );
}

// ══════════════════════════════════════
// EDITORS PICK BANNER
// ══════════════════════════════════════
export function EditorsPick({ article }: { article: Article }) {
  return (
    <div className="border border-border bg-paper dark:bg-dark-surface my-8 p-8 lg:p-10 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-1 h-full bg-accent" />

      <div className="pl-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-meta uppercase tracking-widest text-accent font-medium">Editor's Pick</span>
          <span className="w-8 h-px bg-border" />
          <ChannelKicker code={article.channelCode} />
        </div>

        <h2 className="font-serif text-display-sm font-semibold text-ink leading-tight mb-4 hover:text-accent transition-colors">
          <Link href={`/article/${article.slug}`}>{article.title}</Link>
        </h2>

        {article.pullQuote && (
          <div className="pull-quote my-6">
            <p className="font-serif text-xl font-medium text-ink italic leading-snug">
              {article.pullQuote}
            </p>
          </div>
        )}

        <p className="text-body-sm text-muted leading-relaxed mb-6 max-w-2xl line-clamp-2">
          {article.deck}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href={`/author/${article.author.handle}`}
            className="font-sans text-sm font-medium text-ink hover:text-accent transition-colors">
            {article.author.name}
          </Link>
          <span className="text-muted text-sm">{article.author.role}</span>
          <ReadingTime minutes={article.readingTime} />
        </div>

        <Link
          href={`/article/${article.slug}`}
          className="inline-flex items-center gap-2 mt-6 btn-ghost text-xs"
        >
          Read Essay <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
}

// ══════════════════════════════════════
// NEWS WIRE ITEM
// ══════════════════════════════════════
export const NEWS_ITEMS = [
  {
    id: 1,
    headline: 'OpenAI releases o3-ultra with extended reasoning mode',
    timestamp: '2h ago',
    category: 'AI',
    summary: 'The new model claims 2.3× improvement on AIME 2026 mathematical benchmarks.',
  },
  {
    id: 2,
    headline: 'Linux 7.0 ships with Rust-first networking stack',
    timestamp: '4h ago',
    category: 'Open Source',
    summary: 'A landmark release ships with the first mainline networking components written entirely in Rust.',
  },
  {
    id: 3,
    headline: 'Figma acquires Diagram to accelerate AI design features',
    timestamp: '6h ago',
    category: 'Product',
    summary: 'The acquisition signals Figma\'s intent to build native generative UI tooling.',
  },
  {
    id: 4,
    headline: 'SpaceX Starship reaches first commercial payload milestone',
    timestamp: '8h ago',
    category: 'Space',
    summary: 'Flight 12 successfully deployed 48 Starlink satellites in a first operational commercial mission.',
  },
  {
    id: 5,
    headline: 'Vercel launches V0 Agent for autonomous frontend generation',
    timestamp: '10h ago',
    category: 'Engineering',
    summary: 'The agentic code generation tool can build and iterate on full Next.js apps from a spec document.',
  },
  {
    id: 6,
    headline: 'EU AI Act enforcement begins: first compliance audits underway',
    timestamp: '12h ago',
    category: 'Policy',
    summary: 'The European AI Office has opened formal investigations into three foundation model providers.',
  },
];

export function NewsWire() {
  return (
    <div className="border border-border p-6">
      <div className="flex items-center justify-between mb-5 pb-3 border-b border-border">
        <h2 className="font-mono text-meta uppercase tracking-widest text-ink font-semibold">
          Daily Dispatch
        </h2>
        <span className="font-mono text-meta uppercase tracking-widest text-accent">News Wire</span>
      </div>
      <div className="space-y-5">
        {NEWS_ITEMS.map(item => (
          <div key={item.id} className="card-news-item">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-mono text-meta uppercase tracking-widest text-accent">{item.category}</span>
              <span className="font-mono text-meta text-muted">{item.timestamp}</span>
            </div>
            <h3 className="font-sans text-sm font-semibold text-ink leading-snug mb-1">
              {item.headline}
            </h3>
            <p className="font-sans text-xs text-muted leading-relaxed">
              {item.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

