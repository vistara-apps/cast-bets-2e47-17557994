import './globals.css';
import '@coinbase/onchainkit/styles.css';
import type { Metadata, Viewport } from 'next';
import { Providers } from './providers';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Cast Bets',
  description: 'Bet on Farcaster & X post impressions, powered by AI',
  other: {
    'fc:frame': JSON.stringify({
      version: 'next',
      imageUrl: '/api/og',
      button: {
        title: 'Launch Cast Bets',
        action: {
          type: 'launch_frame',
          name: 'Cast Bets',
          url: process.env.NEXT_PUBLIC_URL || 'http://localhost:3000',
          splashImageUrl: '/splash.png',
          splashBackgroundColor: '#f0f4f8',
        },
      },
    }),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
