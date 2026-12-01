import { AUTHORS } from '@/lib/articles';
import AuthorDetailClient from './AuthorDetailClient';

export function generateStaticParams() {
  return Object.keys(AUTHORS).map((handle) => ({
    handle,
  }));
}

export default function AuthorPage() {
  return <AuthorDetailClient />;
}
