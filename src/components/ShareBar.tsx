'use client';

import { useState } from 'react';
import { Link2, Twitter, Linkedin, ArrowRight, Eye } from 'lucide-react';
import { Article } from '@/lib/articles';

export default function ShareBar({ article }: { article: Article }) {
  const [copied, setCopied] = useState(false);
  const [showCardPreview, setShowCardPreview] = useState(false);

  const url =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://article.thebuilderprotocol.me/article/${article.slug}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `"${article.title}" — ${article.author.name}`
  )}&url=${encodeURIComponent(url)}&via=BuilderProtocol`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <div className="border-t border-border pt-8 mt-10">
      <div className="flex flex-wrap items-start justify-between gap-6">
        {/* Share buttons */}
        <div className="flex-1 min-w-[260px]">
          <span className="font-mono text-meta uppercase tracking-widest text-muted block mb-3">
            Share &amp; Cite This Piece
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 font-mono text-xs border border-border px-3 py-2 text-muted hover:text-ink hover:border-ink transition-colors"
            >
              <Link2 size={12} />
              {copied ? 'Link copied!' : 'Copy link'}
            </button>
            <a
              href={twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs border border-border px-3 py-2 text-muted hover:text-ink hover:border-ink transition-colors"
            >
              <Twitter size={12} />
              Share on X
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs border border-border px-3 py-2 text-muted hover:text-ink hover:border-ink transition-colors"
            >
              <Linkedin size={12} />
              Share on LinkedIn
            </a>
            <button
              onClick={() => setShowCardPreview((v) => !v)}
              className="inline-flex items-center gap-1.5 font-mono text-xs border border-border px-3 py-2 text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <Eye size={12} />
              {showCardPreview ? 'Hide card preview' : 'Share card preview'}
            </button>
          </div>

          {showCardPreview && (
            <div className="mt-4 border border-border p-4 max-w-md bg-paper dark:bg-dark-surface">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted mb-2">
                Social OG Card Preview · X / LinkedIn
              </div>
              <div className="border border-border p-4 bg-paper dark:bg-dark-bg">
                <div className="font-mono text-[10px] uppercase tracking-widest text-accent mb-1">
                  article.thebuilderprotocol.me · {article.channelCode}
                </div>
                <div className="font-serif text-base font-semibold text-ink leading-snug mb-1">
                  {article.title}
                </div>
                <p className="font-sans text-xs text-muted line-clamp-2 mb-2">{article.deck}</p>
                <div className="font-mono text-[10px] text-muted">
                  By {article.author.name} · {article.readingTime} min read · {article.txHash}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Become an author CTA */}
        <div className="border border-accent/30 p-5 max-w-sm">
          <span className="font-mono text-meta uppercase tracking-widest text-accent block mb-2">
            Write for TBP
          </span>
          <p className="text-sm text-muted leading-relaxed mb-3">
            Are you a builder with something to say? The Builder Protocol publishes deep technical essays,
            founder stories, and open-source dispatches.
          </p>
          <a
            href="https://thebuilderprotocol.me"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 btn-accent text-xs"
          >
            Publish on TBP <ArrowRight size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
