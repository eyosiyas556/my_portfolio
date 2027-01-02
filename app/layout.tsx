import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  metadataBase: new URL('https://eyosiyasfisseha.pro.et'),
  title: 'Eyosiyas Fisseha | Full-Stack Developer',
  description: 'Eyosiyas Fisseha is a Full-Stack Developer and Software Engineering student at ASTU who builds scalable, secure web applications and backend systems.',
  openGraph: {
    title: 'Eyosiyas Fisseha | Full-Stack Developer',
    description: 'Eyosiyas Fisseha is a Full-Stack Developer and Software Engineering student at ASTU who builds scalable, secure web applications and backend systems.',
    url: 'https://eyosiyasfisseha.pro.et',
    siteName: 'Eyosiyas Fisseha',
    type: 'website',
    images: [
      {
        url: '/eyosiyas-fisseha.jpg',
        alt: 'Eyosiyas Fisseha - Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eyosiyas Fisseha | Full-Stack Developer',
    description: 'Eyosiyas Fisseha is a Full-Stack Developer and Software Engineering student at ASTU who builds scalable, secure web applications and backend systems.',
    images: ['/eyosiyas-fisseha.jpg'],
  },
  verification: {
    google: 'Rv78yqg0KPztarbZq_4gLRsPnqEiLEytX2FKonKDlLc',
  },
  icons: {
    icon: [{ url: '/api/icon' }],
    shortcut: ['/api/icon'],
    apple: [{ url: '/api/icon' }],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Eyosiyas Fisseha',
      url: 'https://eyosiyasfisseha.pro.et',
      image: 'https://eyosiyasfisseha.pro.et/eyosiyas-fisseha.jpg',
      jobTitle: 'Full-Stack Developer',
      description:
        'Full-Stack Developer and Software Engineering student at Adama Science and Technology University (ASTU) building scalable web and mobile applications.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Adama',
        addressCountry: 'Ethiopia',
      },
      sameAs: [
        'https://github.com/eyosiyas556',
        'https://www.linkedin.com/in/eyosiyas-fisseha-b07429362/',
        'https://t.me/Babi_556',
        'https://instagram.com/eyosi__56',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'Eyosiyas Fisseha | Full-Stack Developer',
      url: 'https://eyosiyasfisseha.pro.et',
      description:
        'Eyosiyas Fisseha is a Full-Stack Developer and Software Engineering student at ASTU who builds scalable, secure web applications and backend systems.',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey={undefined}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
