import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Agentic Site',
    template: '%s | Agentic Site'
  },
  description: 'A minimal site deployed to Vercel',
  metadataBase: new URL('https://agentic-3e81d7f0.vercel.app'),
  openGraph: {
    title: 'Agentic Site',
    description: 'A minimal site deployed to Vercel',
    url: 'https://agentic-3e81d7f0.vercel.app',
    siteName: 'Agentic Site'
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#0ea5e9'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
