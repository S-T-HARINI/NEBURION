import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { GlobalSearchModal } from '@/components/layout/GlobalSearchModal';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NEBURION — Beyond What We Know',
  description:
    'Interactive 3D astronomy and astrophysics exploration platform featuring Keplerian orbital mechanics, verified celestial dossiers, scientific labs, and cosmic history.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans bg-[var(--bg-void)] text-[var(--text-primary)] antialiased">
        <Navbar />
        <GlobalSearchModal />
        <main className="min-h-screen pt-16">{children}</main>
      </body>
    </html>
  );
}
