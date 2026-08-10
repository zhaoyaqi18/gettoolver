import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'GetToolver — Hand-Tested Online Tools Directory',
  description: 'Discover the best online tools for PDF, images, text, converters, and calculators. Every tool is hand-tested and honestly reviewed — including pricing, sign-up requirements, and privacy notes. Find the right tool fast.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-48x48.png', type: 'image/png', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  metadataBase: new URL('https://gettoolver.com'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'GetToolver — Hand-Tested Online Tools Directory',
    description: 'Hand-tested online tools: PDF, image, text, converters, calculators. Honest reviews with pricing, sign-up, and privacy notes for every tool.',
    url: 'https://gettoolver.com',
    siteName: 'GetToolver',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'GetToolver',
    url: 'https://gettoolver.com',
    description: 'Hand-tested directory of online tools: PDF, image, text, converters, and calculators, with honest reviews including pricing and privacy notes.',
    inLanguage: 'en',
  };

  return (
    <html lang="en">
      <head>
        {/* Google Analytics 4（矩阵统一 ID） */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-N9MCRW56C6" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-N9MCRW56C6');`,
          }}
        />
        {/* 静态 JSON schema，非用户输入，无 XSS 风险 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-light">
                <svg className="h-6 w-6" viewBox="0 0 32 32" fill="none">
                  <defs>
                    <linearGradient id="logobg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0f766e"/>
                      <stop offset="100%" stopColor="#134e4a"/>
                    </linearGradient>
                    <linearGradient id="logobody" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2dd4bf"/>
                      <stop offset="100%" stopColor="#0d9488"/>
                    </linearGradient>
                  </defs>
                  <rect width="32" height="32" rx="9" fill="url(#logobg)"/>
                  <path d="M13 6h6a2 2 0 0 1 2 2v2h-10V8a2 2 0 0 1 2-2z" fill="#5eead4"/>
                  <rect x="4" y="11" width="24" height="6" rx="2" fill="url(#logobody)"/>
                  <rect x="5" y="17" width="22" height="9" rx="2.5" fill="#0f766e"/>
                  <rect x="14.5" y="14" width="3" height="4.5" rx="1" fill="#ffffff" opacity="0.95"/>
                </svg>
              </span>
              <span className="text-lg font-bold text-ink">Get<span className="text-brand">Toolver</span></span>
            </Link>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-2 text-sm text-ink-muted">
                <span className="font-semibold text-ink">GetToolver</span>
                <span>·</span>
                <span>Hand-tested online tools directory</span>
              </div>
              <p className="text-xs text-ink-muted">
                Every tool is hand-tested and honestly reviewed. <Link href="/about" className="text-brand hover:underline">About</Link>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
