import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MemeCoin Pulse - Track Trending Meme Coins on Base',
  description: 'Real-time meme coin intelligence, sentiment analysis, and HODL badges on Base',
  openGraph: {
    title: 'MemeCoin Pulse',
    description: 'Track trending meme coins, sentiment, and earn HODL badges on Base',
    images: ['/icon.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
