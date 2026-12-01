import Link from 'next/link';
import Image from 'next/image';
import { Author } from '@/lib/articles';
import { Github, Twitter } from 'lucide-react';

interface AuthorDossierProps {
  author: Author;
}

export default function AuthorDossier({ author }: AuthorDossierProps) {
  return (
    <div className="border-t-2 border-ink pt-8 mt-12">
      <span className="font-mono text-meta uppercase tracking-widest text-muted block mb-5">
        About the Author
      </span>
      <div className="flex gap-5 items-start">
        <div className="relative w-16 h-16 shrink-0 overflow-hidden rounded-full border border-border">
          <Image
            src={author.avatar}
            alt={author.name}
            fill
            className="object-cover grayscale"
            sizes="64px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <Link
            href={`/author/${author.handle}`}
            className="font-serif text-xl font-semibold text-ink hover:text-accent transition-colors block mb-0.5"
          >
            {author.name}
          </Link>
          <div className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
            {author.role}
          </div>
          <p className="text-sm text-muted leading-relaxed mb-4">
            {author.bio}
          </p>
          <div className="flex flex-wrap gap-3">
            {author.github && (
              <a
                href={`https://github.com/${author.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink transition-colors border border-border px-3 py-1.5 hover:border-ink"
              >
                <Github size={12} />
                {author.github}
              </a>
            )}
            {author.twitter && (
              <a
                href={`https://twitter.com/${author.twitter}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink transition-colors border border-border px-3 py-1.5 hover:border-ink"
              >
                <Twitter size={12} />
                @{author.twitter}
              </a>
            )}
            {author.orcid && (
              <a
                href={`https://orcid.org/${author.orcid}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink transition-colors border border-border px-3 py-1.5 hover:border-ink"
              >
                ORCID: {author.orcid}
              </a>
            )}
            <Link
              href={`/author/${author.handle}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:text-accent-dark transition-colors border border-accent/50 px-3 py-1.5 hover:border-accent"
            >
              All articles by {author.name.split(' ')[0]} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

