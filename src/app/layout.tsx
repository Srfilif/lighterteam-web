import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { SearchProvider } from "@/components/search/use-search";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SearchModal } from "@/components/search/search-modal";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    template: `%s | ${SITE.name}`,
    default: `${SITE.name} - Apps y juegos gratis optimizados`,
  },
  description: SITE.description,
  keywords: SITE.keywords,
  authors: [{ name: SITE.author }],
  creator: SITE.author,
  publisher: SITE.author,
  icons: {
    icon: [{ url: "/images/LighterIco.ico" }],
  },
  openGraph: {
    siteName: SITE.name,
    title: `${SITE.name} - Apps y juegos gratis optimizados`,
    description: SITE.description,
    url: SITE.url,
    locale: "es_ES",
    type: "website",
    images: [{ url: `${SITE.url}${SITE.ogImage}`, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} - Apps y juegos gratis optimizados`,
    description: SITE.description,
    images: [`${SITE.url}${SITE.ogImage}`],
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

const initScript = `(function(){try{var r=document.documentElement;var t=localStorage.getItem("lt-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}r.setAttribute("data-theme",t);var l=localStorage.getItem("lt-locale");if(l==="es"||l==="en")r.lang=l}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      data-theme="light"
      suppressHydrationWarning
      className="h-full"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseClient}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased selection:bg-primary selection:text-background">
        <ThemeProvider>
          <MotionProvider>
            <LanguageProvider>
              <SearchProvider>
                <Navbar />
                <main className="flex-1 pt-16">{children}</main>
                <Footer />
                <SearchModal />
              </SearchProvider>
            </LanguageProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
