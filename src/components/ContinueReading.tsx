import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { Clock } from 'lucide-react';
import { Article } from '@/lib/articles';

export default function ContinueReading({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <div className="border-t-2 border-ink pt-8 mt-12">
      <span className="font-mono text-meta uppercase tracking-widest text-muted block mb-6">
        Continue Reading
      </span>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.slice(0, 3).map(article => (
          <article key={article.slug} className="card-editorial group">
            {article.coverImage && (
              <div className="relative aspect-[16/9] overflow-hidden mb-3">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            )}
            <div className="mb-1.5">
              <span className="channel-kicker text-xs">{article.channelCode}</span>
            </div>
            <h3 className="font-serif text-lg font-semibold text-ink leading-tight mb-2 group-hover:text-accent transition-colors line-clamp-2">
              <Link href={`/article/${article.slug}`}>{article.title}</Link>
            </h3>
            <div className="flex items-center gap-3 mt-2">
              <span className="font-sans text-xs text-muted">{article.author.name}</span>
              <span className="inline-flex items-center gap-1 font-mono text-meta text-muted">
                <Clock size={9} />
                {article.readingTime} min
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

