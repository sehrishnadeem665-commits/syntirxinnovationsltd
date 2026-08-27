import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://syntrixinnovationsltd.com'),
  title: 'Syntrix Innovations Ltd — SaaS, Web Development, CRM & ERP Solutions',
  description:
    'Syntrix Innovations Ltd builds enterprise-grade SaaS platforms, custom web applications, CRM and ERP systems. Headquartered in London, we help businesses scale with intelligent technology.',
  keywords: [
    'SaaS development',
    'web development',
    'CRM solutions',
    'ERP systems',
    'London software company',
    'Syntrix Innovations',
    'enterprise software',
  ],
  openGraph: {
    title: 'Syntrix Innovations Ltd — SaaS, Web Development, CRM & ERP Solutions',
    description:
      'Enterprise-grade SaaS platforms, custom web applications, CRM and ERP systems. Headquartered in London.',
    type: 'website',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Syntrix Innovations Ltd',
    description:
      'Enterprise-grade SaaS platforms, custom web applications, CRM and ERP systems.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(inter.variable, jakarta.variable)}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
