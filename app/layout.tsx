import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'HairSavvy AI - Your Personalized Hair Care Guide',
  description: 'Get personalized AI-powered advice for post-treatment hair care and maintain your results.',
  keywords: 'hair care, hair straightening, post-treatment, AI advice, hair damage prevention',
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
          {children}
        </Providers>
      </body>
    </html>
  );
}
