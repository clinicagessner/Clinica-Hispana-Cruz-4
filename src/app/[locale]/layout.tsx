import type { Metadata } from "next";
import localFont from "next/font/local";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { ScrollAnimations } from "@/components/animations/scroll-animations";
import { MetaPixelSPATracker } from "@/components/tracking/meta-pixel";
import { GoogleTags } from "@/components/tracking/google-tags";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { SITE_CONFIG } from "@/lib/constants";
import { getGooglePlaceData } from "@/lib/google-places";
import "../globals.css";
import { ConversionEvents } from "@/components/tracking/conversion-events";

// Las fuentes se sirven desde el repositorio (src/fonts) para que la compilación no
// dependa de Google Fonts. Son los archivos variables del subconjunto latino que servía
// Google; next/font exige valores literales, por eso el rango Unicode se repite.
// Las fuentes provisionales ("… Fallback") están en globals.css: las medidas que calcula
// next/font/local son otras y provocaban saltos al cargar. Sus nombres no pueden llevar
// números sueltos: next/font los escribe sin comillas y la variable dejaría de ser válida.

const spaceGrotesk = localFont({
  src: "../../fonts/space-grotesk-latin-variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Space Grotesk Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Google publica IBM Plex Sans con font-stretch: 100% (el archivo tiene eje de anchura).
const ibmPlexSans = localFont({
  src: "../../fonts/ibm-plex-sans-latin-variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-ibm-plex-sans",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["IBM Plex Sans Fallback"],
  declarations: [
    { prop: "font-stretch", value: "100%" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  const placeData = await getGooglePlaceData();
  // Sin datos de Google no se anuncia rating ("0.0 estrellas" en redes).
  const ogDescription = placeData?.totalReviews
    ? t("ogDescription", {
        rating: placeData.rating.toFixed(1),
        count: placeData.totalReviews,
      })
    : t("description");

  return {
    title: {
      default: t("title"),
      template: t("titleTemplate"),
    },
    description: t("description"),
    keywords: [
      "clínica hispana Houston",
      "Clínica Hispana Cruz 4",
      "médico español Houston",
      "doctor hispano Houston",
      "clínica médica Houston TX",
      "medicina familiar Houston",
      "examen inmigración Houston",
      "laboratorio clínico Houston",
      "Hispanic clinic Houston",
      "Spanish speaking doctor Houston",
      "Beechnut St Houston clinic",
    ],
    authors: [{ name: SITE_CONFIG.name }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
    metadataBase: new URL(SITE_CONFIG.baseUrl),
    alternates: {
      canonical: locale === "en" ? "/en" : "/",
      languages: {
        es: "/",
        en: "/en",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_MX" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_MX",
      url: SITE_CONFIG.baseUrl,
      siteName: SITE_CONFIG.name,
      title: t("title"),
      description: ogDescription,
      images: [
        {
          url: `${SITE_CONFIG.baseUrl}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} - Clínica médica hispana en Houston TX`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: ogDescription,
      images: [`${SITE_CONFIG.baseUrl}/images/og-image.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Espacios de nombres que leen los componentes "use client" con useTranslations.
// Si un componente de cliente nuevo usa otro, hay que añadirlo aquí.
const CLIENT_NAMESPACES = [
  "services",
  "promotions",
  "hero",
  "nav",
  "location",
  "contact",
  "cta",
  "accessibility",
  "common",
  "errorPage",
] as const;

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Sin esto, /ads.txt, /foo.xml o /index.html renderizan la home con 200.
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const [messages, t] = await Promise.all([
    getMessages(),
    getTranslations({ locale, namespace: "accessibility" }),
  ]);

  // Solo los grupos de textos que usan los componentes de cliente. Pasar todos
  // los mensajes metía ~17 KB por idioma en el payload de cada página.
  const clientMessages = Object.fromEntries(
    CLIENT_NAMESPACES.filter((ns) => ns in messages).map((ns) => [ns, messages[ns]])
  );

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#c21f26" />
        <link rel="preconnect" href="https://maps.googleapis.com" />
        <link rel="preconnect" href="https://lh3.googleusercontent.com" />
        <link rel="preconnect" href="https://cdn.callrail.com" />
      </head>
      <body className="antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <MetaPixelSPATracker />
        <NextIntlClientProvider messages={clientMessages}>
          <TooltipProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
            >
              {t("skipToContent")}
            </a>
            {children}
            <ScrollToTop />
            <ScrollAnimations />
            <SpeedInsights />
            <Analytics />
          </TooltipProvider>
        </NextIntlClientProvider>
        <ConversionEvents />
      </body>
      {/* GA4, Ads y Meta Pixel: con la primera interacción (google-tags.tsx) */}
      <GoogleTags />
      <Script
        src="https://cdn.callrail.com/companies/457895388/15a9b373fb1cf7740b87/12/swap.js"
        strategy="lazyOnload"
      />
    </html>
  );
}
