import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const grotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-grotesk',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trishla-portfolio.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Trishla Mishra · AI / GenAI Engineer',
    template: '%s · Trishla Mishra',
  },
  description:
    'AI / GenAI Engineer with 1.5+ years shipping production LLM agents, RAG systems, and document-AI pipelines in a US healthcare environment. Python · FastAPI · LangChain · OpenAI · pgvector.',
  keywords: [
    'AI Engineer',
    'GenAI Engineer',
    'LLM Engineer',
    'AI Agents',
    'LangChain',
    'RAG',
    'OpenAI',
    'GPT-4o',
    'pgvector',
    'FastAPI',
    'Document AI',
    'Prompt Engineering',
    'Trishla Mishra',
  ],
  authors: [{ name: 'Trishla Mishra', url: siteUrl }],
  creator: 'Trishla Mishra',
  publisher: 'Trishla Mishra',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Trishla Mishra',
    title: 'Trishla Mishra · AI / GenAI Engineer',
    description:
      'Production LLM agents, RAG, and document AI — 1.5+ yrs shipping GenAI systems.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Trishla Mishra — AI / GenAI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trishla Mishra · AI / GenAI Engineer',
    description:
      'Production LLM agents, RAG, and document AI — 1.5+ yrs shipping GenAI systems.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#070014',
  width: 'device-width',
  initialScale: 1,
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Trishla Mishra',
  jobTitle: 'AI / GenAI Engineer',
  url: siteUrl,
  image: `${siteUrl}/avatar.png`,
  sameAs: [
    'https://www.linkedin.com/in/trishla-mishra14/',
    'https://github.com/trishlamishra14',
  ],
  knowsAbout: [
    'LLMs',
    'GenAI',
    'OpenAI GPT-4o',
    'LangChain',
    'RAG',
    'pgvector',
    'Document AI',
    'Prompt Engineering',
    'FastAPI',
    'Python',
    'FHIR',
  ],
  description:
    'AI / GenAI Engineer shipping production LLM agents, RAG, and document-AI pipelines.',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Trishla Mishra',
  url: siteUrl,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
