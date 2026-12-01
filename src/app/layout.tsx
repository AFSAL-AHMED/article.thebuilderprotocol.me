import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { ArticlesProvider } from '@/context/ArticlesContext';
import SearchModal from '@/components/SearchModal';
import EditorialDeskModal from '@/components/EditorialDesk';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'The Builder Protocol — Articles',
    template: '%s | The Builder Protocol',
  },
  description:
    'Editorial magazine and technology news for builders — engineering explainers, founder stories, research analysis, and open-source dispatches.',
  keywords: ['technology', 'engineering', 'startups', 'AI', 'open source', 'research', 'builder'],
  authors: [{ name: 'The Builder Protocol' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://article.thebuilderprotocol.me',
    siteName: 'The Builder Protocol',
    title: 'The Builder Protocol — Articles',
    description: 'Editorial magazine and technology news for builders.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Builder Protocol — Articles',
    description: 'Editorial magazine and technology news for builders.',
    site: '@BuilderProtocol',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <ArticlesProvider>
            {children}
            <SearchModal />
            <EditorialDeskModal />
          </ArticlesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
