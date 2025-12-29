import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Memoria — Превращаем воспоминания в искусство',
  description:
    'Трансформируйте ваши фотографии в анимированный художественный ролик с уникальным музыкальным сопровождением',
  keywords: ['photo', 'animation', 'art', 'music', 'AI', 'video'],
  authors: [{ name: 'Memoria' }],
  openGraph: {
    title: 'Memoria',
    description: 'Превращаем воспоминания в искусство',
    type: 'website',
    locale: 'ru_RU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Memoria',
    description: 'Превращаем воспоминания в искусство',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0A0A0B',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-bg text-text-primary">
        <main className="relative">{children}</main>
      </body>
    </html>
  );
}
