import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'HairSavvy AI - Your Personalized Hair Care Guide',
  description: 'Get personalized AI-powered advice for post-treatment hair care and maintain your straightening results.',
  keywords: 'hair care, hair straightening, AI advice, post-treatment care',
  openGraph: {
    title: 'HairSavvy AI',
    description: 'Your Personalized AI Guide to Post-Treatment Hair Care',
    type: 'website',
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
        <Providers>
          <div className="app-shell">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
