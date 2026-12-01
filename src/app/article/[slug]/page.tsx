import { ARTICLES } from '@/lib/articles';
import ArticleDetailClient from './ArticleDetailClient';

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export default function ArticlePage() {
  return <ArticleDetailClient />;
}
