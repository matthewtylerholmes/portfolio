import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import ParticleBackground from '@/components/ParticleBackground';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Matthew Tyler Holmes',
  description: 'Programmer, Security Professional, and Linux Enthusiast',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen flex items-center justify-center p-8">
          <ParticleBackground />
          <Navbar />
          <div className="relative z-10 w-full max-w-6xl">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
