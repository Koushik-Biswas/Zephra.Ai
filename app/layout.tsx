import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { IconSprite } from "@/components/Icons";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  authors: [{ name: SITE.shortName, url: SITE.url }],
  publisher: SITE.parent,
  category: "Marketing software",
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    locale: SITE.locale,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark light",
  themeColor: "#060b10",
};

/* Runs before first paint: ?theme= (preview only) → saved choice → system preference. Prevents a theme flash. */
const themeBoot = `(function(){var r=document.documentElement,p=null,s=null,t;
try{p=new URLSearchParams(location.search).get('theme')}catch(e){}
try{s=localStorage.getItem('zephra-theme');if(localStorage.getItem('zephra-ann')==='0')r.classList.add('no-ann')}catch(e){}
t=(p==='light'||p==='dark')?p:(s==='light'||s==='dark')?s:(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
r.setAttribute('data-theme',t);r.classList.add('js');})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-theme="dark" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <IconSprite />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
