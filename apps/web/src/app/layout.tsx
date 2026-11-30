import { AuthModal } from '@/components/features/auth';
import { Config, CookieConsent, Toaster } from '@/components/layout';
import { ReviewsModal } from '@/components/layout/reviews-modal';
import { AnalyticsProvider, QueryProvider } from '@/providers';
import { SOCIAL_PROFILE_URLS } from '@/utils/constants/social-profiles.constants';
import {
  CONTACT_EMAIL,
  ORGANIZATION_DESCRIPTION,
  SITE_ALTERNATE_NAMES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  THEME_COLOR,
} from '@/utils/constants/site.constants';
import { serializeJsonLd } from '@/utils/helpers/json-ld.helper';
import {
  createPageMetadata,
  shouldIndexSite,
} from '@/utils/helpers/site-metadata.helper';
import type { Metadata, Viewport } from 'next';
import './globals.css';

const rootMetadata = createPageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: '/',
});

export const metadata: Metadata = {
  ...rootMetadata,
  // Canonical, og:url e robots ficam com cada página: herdados daqui, a 404 e
  // qualquer página sem metadata própria apontariam para a home como "index".
  alternates: undefined,
  openGraph: { ...rootMetadata.openGraph, url: undefined },
  robots: shouldIndexSite() ? undefined : rootMetadata.robots,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
};

/**
 * Sem cookies aqui: o layout raiz passa por todas as páginas, e ler cookies
 * tornaria todas dinâmicas (sem ISR, uma chamada à API por visita, bots
 * incluídos). As páginas públicas buscam o usuário no navegador; o painel e o
 * perfil trazem a sessão pelo `UserSession`.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <AnalyticsProvider>
          <QueryProvider>
            {children}
            <Config />
            <AuthModal />
            <Toaster />
            <ReviewsModal />
            <CookieConsent />
          </QueryProvider>
        </AnalyticsProvider>

        {/* <script> comum: o next/script só injeta via JS, fora do HTML inicial. */}
        <script
          type="application/ld+json"
          id="json-ld"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${SITE_URL}/#organization`,
                  name: SITE_NAME,
                  alternateName: SITE_ALTERNATE_NAMES,
                  url: SITE_URL,
                  // Quadrado e acima de 112 px, como o Google pede para o logo.
                  logo: {
                    '@type': 'ImageObject',
                    url: `${SITE_URL}/icon-512.png`,
                    width: 512,
                    height: 512,
                  },
                  description: ORGANIZATION_DESCRIPTION,
                  email: CONTACT_EMAIL,
                  areaServed: [
                    { '@type': 'Country', name: 'Brasil' },
                    { '@type': 'Country', name: 'Portugal' },
                  ],
                  sameAs: SOCIAL_PROFILE_URLS,
                },
                {
                  '@type': 'WebSite',
                  '@id': `${SITE_URL}/#website`,
                  // O Google usa `name` e `alternateName` como nome do site.
                  name: SITE_NAME,
                  alternateName: SITE_ALTERNATE_NAMES,
                  description: SITE_DESCRIPTION,
                  url: SITE_URL,
                  image: `${SITE_URL}/og-image.png`,
                  publisher: { '@id': `${SITE_URL}/#organization` },
                  inLanguage: 'pt-BR',
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: `${SITE_URL}/booking?query={search_term_string}`,
                    'query-input': 'required name=search_term_string',
                  },
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
