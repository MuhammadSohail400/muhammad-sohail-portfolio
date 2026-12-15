import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';
import MotionProvider from '@/components/motion/motion-provider';
import ScrollProgress from '@/components/global/scroll-progress';
import { site } from '@/lib/site';
import { getCanonicalSiteUrl } from '@/lib/seo';

const canonicalSiteUrl = getCanonicalSiteUrl();

export const metadata: Metadata = {
  metadataBase: canonicalSiteUrl,
  title: {
    default: 'Muhammad Sohail — Junior AI Engineer & Full-Stack Developer',
    template: '%s | Muhammad Sohail',
  },
  description: 'Portfolio of Muhammad Sohail, a Computer Science student focused on full-stack development and learning AI engineering, LLM applications, and intelligent systems.',
  applicationName: 'Muhammad Sohail Portfolio',
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  ...(canonicalSiteUrl ? { alternates: { canonical: '/' } } : {}),
  openGraph: {
    title: 'Muhammad Sohail — Junior AI Engineer & Full-Stack Developer',
    description: 'Building practical web applications and exploring intelligent systems.',
    type: 'website',
    siteName: 'Muhammad Sohail Portfolio',
    ...(canonicalSiteUrl ? { url: canonicalSiteUrl.toString() } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Sohail — Junior AI Engineer & Full-Stack Developer',
    description: 'Building practical web applications and exploring intelligent systems.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
};

export const viewport: Viewport = { themeColor: '#080b12', colorScheme: 'dark' };

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Red+Hat+Text:wght@500;600;700&family=Source+Code+Pro:wght@400;500&display=swap';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'Computer Science Student',
  url: canonicalSiteUrl?.toString(),
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Muhammad Sohail Portfolio',
  url: canonicalSiteUrl?.toString(),
  description: 'Portfolio of Muhammad Sohail, showcasing full-stack development projects and AI engineering learning.',
  author: { '@type': 'Person', name: site.name },
};

function safeJsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONT_URL} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(personJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(websiteJsonLd) }} />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
