import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Intelliwave ? Agence d\'automatisation IA & Chatbots sur mesure',
  description: 'Intelliwave con?oit des assistants IA et chatbots sur mesure pour booster vos ventes, r?duire les co?ts de support et automatiser vos processus.',
  metadataBase: new URL('https://agentic-0749232f.vercel.app'),
  openGraph: {
    title: 'Intelliwave ? Agence d\'automatisation IA',
    description: 'Chatbots sur mesure, int?grations CRM, automatisations end-to-end.',
    url: 'https://agentic-0749232f.vercel.app',
    siteName: 'Intelliwave',
    locale: 'fr_FR',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Intelliwave ? Agence d\'automatisation IA',
    description: 'Chatbots sur mesure, int?grations CRM, automatisations end-to-end.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
