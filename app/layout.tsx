import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AEVY — Luxury Fragrance',
  description: 'AEVY is a luxury fragrance brand pre-launch site built to evoke anticipation through cinematic editorial design, quiet luxury, and early access signups.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#050505] text-[#f5f2ed] font-['Helvetica_Neue',_Arial,_sans-serif] antialiased selection:bg-white selection:text-black suppressHydrationWarning overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
