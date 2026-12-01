'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ARTICLES, AUTHORS, Article, Author, CHANNEL_CODES } from '@/lib/articles';

export interface SimulatedPayload {
  title: string;
  deck: string;
  channel: string;
  format: string;
  author: {
    name: string;
    handle: string;
    role: string;
    bio: string;
    github?: string;
    twitter?: string;
    orcid?: string;
    avatar?: string;
  };
  txHash: string;
  license?: string;
  aiDisclosure?: string;
  tags?: string[];
  coverImage?: string;
  coverCredit?: string;
  pullQuote?: string;
  body: string;
  footnotes?: { id: string; label: string; text: string }[];
}

interface ArticlesContextType {
  articles: Article[];
  authors: Record<string, Author>;
  customSlugs: string[];
  publishArticle: (payload: SimulatedPayload) => Article;
  resetCustomArticles: () => void;
  getArticle: (slug: string) => Article | undefined;
  getAuthor: (handle: string) => Author | undefined;
  getByAuthor: (handle: string) => Article[];
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isDeskOpen: boolean;
  setDeskOpen: (open: boolean) => void;
}

const STORAGE_KEY = 'tbp_simulated_articles_v1';

const ArticlesContext = createContext<ArticlesContextType | null>(null);

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 72);
}

function estimateReadingTime(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(2, Math.round(words / 220));
}

function extractExcerpt(body: string, deck: string): string {
  const firstPara = body
    .split('\n\n')
    .find(p => p.trim() && !p.trim().startsWith('#') && !p.trim().startsWith('```') && !p.trim().startsWith('>'));
  if (!firstPara) return deck;
  return firstPara.replace(/[*_`[\]]/g, '').slice(0, 280);
}

export function ArticlesProvider({ children }: { children: React.ReactNode }) {
  const [customArticles, setCustomArticles] = useState<Article[]>([]);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isDeskOpen, setDeskOpen] = useState(false);

  // Hydrate simulated articles from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCustomArticles(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for search, and #editorial-desk hash listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };

    const checkHash = () => {
      if (window.location.hash === '#editorial-desk') {
        setDeskOpen(true);
      }
    };

    checkHash();
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hashchange', checkHash);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', checkHash);
    };
  }, []);

  const articles = React.useMemo(() => {
    const merged = [...customArticles, ...ARTICLES];
    return merged;
  }, [customArticles]);

  const authors = React.useMemo(() => {
    const map: Record<string, Author> = { ...AUTHORS };
    for (const a of customArticles) {
      if (a.author?.handle) {
        map[a.author.handle] = a.author;
      }
    }
    return map;
  }, [customArticles]);

  const customSlugs = React.useMemo(
    () => customArticles.map(a => a.slug),
    [customArticles]
  );

  const publishArticle = useCallback((payload: SimulatedPayload): Article => {
    const baseSlug = slugify(payload.title || 'untitled-manuscript');
    const uniqueSlug = articles.some(a => a.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString(36)}`
      : baseSlug;

    const handle = payload.author?.handle || slugify(payload.author?.name || 'guest-builder');
    const existingAuthor = AUTHORS[handle];

    const author: Author = {
      name: payload.author?.name || 'Guest Builder',
      handle,
      role: payload.author?.role || 'Contributing Builder',
      bio: payload.author?.bio || 'Contributor to The Builder Protocol.',
      avatar: payload.author?.avatar || existingAuthor?.avatar || 'https://avatars.githubusercontent.com/u/10',
      github: payload.author?.github || existingAuthor?.github,
      twitter: payload.author?.twitter || existingAuthor?.twitter,
      orcid: payload.author?.orcid || existingAuthor?.orcid,
    };

    const channelCodeNum = CHANNEL_CODES[payload.channel] || 'CH_01';
    const channelCode = `${channelCodeNum} // ${(payload.channel || 'TECHNOLOGY').toUpperCase()}`;

    const newArticle: Article = {
      slug: uniqueSlug,
      title: payload.title,
      deck: payload.deck || '',
      channel: payload.channel || 'Engineering',
      channelCode,
      format: payload.format || 'Technical Explainer',
      author,
      publishedAt: new Date().toISOString(),
      readingTime: estimateReadingTime(payload.body || ''),
      txHash: payload.txHash || `TBP-2026-SIM-0x${Math.random().toString(16).slice(2, 14).toUpperCase()}`,
      license: payload.license || 'CC BY-SA 4.0 — Author-Retained',
      aiDisclosure: payload.aiDisclosure || 'Human-authored submission verified via Editorial Desk.',
      tags: Array.isArray(payload.tags) ? payload.tags : ['builder-protocol'],
      coverImage: payload.coverImage || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=85&fit=crop',
      coverCredit: payload.coverCredit || 'TBP Editorial Desk',
      excerpt: extractExcerpt(payload.body || '', payload.deck || ''),
      pullQuote: payload.pullQuote,
      body: payload.body || '',
      footnotes: payload.footnotes,
    };

    setCustomArticles(prev => {
      const next = [newArticle, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    return newArticle;
  }, [articles]);

  const resetCustomArticles = useCallback(() => {
    setCustomArticles([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const getArticle = useCallback(
    (slug: string) => articles.find(a => a.slug === slug),
    [articles]
  );

  const getAuthor = useCallback(
    (handle: string) => authors[handle],
    [authors]
  );

  const getByAuthor = useCallback(
    (handle: string) => articles.filter(a => a.author.handle === handle),
    [articles]
  );

  return (
    <ArticlesContext.Provider
      value={{
        articles,
        authors,
        customSlugs,
        publishArticle,
        resetCustomArticles,
        getArticle,
        getAuthor,
        getByAuthor,
        isSearchOpen,
        setSearchOpen,
        isDeskOpen,
        setDeskOpen,
      }}
    >
      {children}
    </ArticlesContext.Provider>
  );
}

export function useArticles() {
  const ctx = useContext(ArticlesContext);
  if (!ctx) {
    throw new Error('useArticles must be used inside ArticlesProvider');
  }
  return ctx;
}
