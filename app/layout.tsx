import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Eyosiyas Fisseha | Full-Stack Developer',
  description: 'Eyosiyas Fisseha is a Full-Stack Developer and Software Engineering student at ASTU who builds scalable, secure web applications and backend systems.',
  verification: {
    google: 'Rv78yqg0KPztarbZq_4gLRsPnqEiLEytX2FKonKDlLc',
  },
  icons: {
    icon: [{ url: '/api/icon' }],
    shortcut: ['/api/icon'],
    apple: [{ url: '/api/icon' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey={undefined}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
