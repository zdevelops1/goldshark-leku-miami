import './globals.css';

export const metadata = {
  title: 'Leku Miami | Basque in Allapattah, Miami',
  description: 'Visit Leku Miami for authentic Basque in Allapattah, Miami. Call (305) 432-0199.',
  keywords: 'Leku Miami, Basque, Allapattah, Miami restaurant, food Miami',
  openGraph: {
    title: 'Leku Miami | Basque in Allapattah, Miami',
    description: 'Visit Leku Miami for authentic Basque in Allapattah, Miami. Call (305) 432-0199.',
    url: 'https://goldshark-leku-miami.vercel.app',
    type: 'website',
    images: [{ url: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=1200&q=80&fit=crop&auto=format' }],
  },
  twitter: { card: 'summary_large_image', title: 'Leku Miami | Basque in Allapattah, Miami', description: 'Visit Leku Miami for authentic Basque in Allapattah, Miami. Call (305) 432-0199.' },
  alternates: { canonical: 'https://goldshark-leku-miami.vercel.app' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* GA4 TAG: Replace with client tracking ID */}
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script> */}
      </head>
      <body>{children}</body>
    </html>
  );
}
