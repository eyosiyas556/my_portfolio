import type { Metadata } from 'next';
import { connection } from 'next/server';
import { prisma } from '@/lib/prisma';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export async function generateMetadata(): Promise<Metadata> {
  await connection();

  let profileImageUrl: string | null = null;
  try {
    const profile = await prisma.profile.findFirst({
      select: { profile_image_url: true },
    });
    profileImageUrl = profile?.profile_image_url ?? null;
  } catch (error) {
    console.error('Metadata profile query fallback triggered:', error);
  }

  return {
    title: 'Eyosiyas | Full-Stack Developer',
    description: 'Software Engineering student at ASTU specializing in full-stack web development and backend architecture.',
    icons: profileImageUrl
      ? {
          icon: [{ url: profileImageUrl }],
          shortcut: [profileImageUrl],
          apple: [{ url: profileImageUrl }],
        }
      : {
          icon: [
            { url: '/icon.svg', type: 'image/svg+xml' },
            { url: '/favicon.ico', sizes: 'any' },
          ],
          apple: '/apple-touch-icon.png',
        },
  };
}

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