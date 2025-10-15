import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://brujo.net/curanderos'),
  title: {
    default: 'Curandero Ovidio - Amarres de Amor, Brujería de Pareja, Endulzamientos y Hechizos Fuertes',
    template: '%s | Curandero Ovidio'
  },
  description: 'Soy un curandero altamente experimentado y con una gran reputación en el mundo de la brujería. Me he dedicado a estudiar y practicar la brujería durante más de 20 años.',
  keywords: ['amarres de amor', 'brujería', 'curandero', 'magia negra', 'magia blanca', 'magia roja', 'hechizos', 'endulzamientos', 'limpias espirituales'],
  authors: [{ name: 'Brujo Ovidio' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://brujo.net/curanderos/',
    siteName: 'Brujo Ovidio - Amarres de Amor, Brujería de Pareja, Endulzamientos y Hechizos Fuertes',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W5BS9W5D');`,
          }}
        />
        {/* Font Awesome for icons */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W5BS9W5D"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
