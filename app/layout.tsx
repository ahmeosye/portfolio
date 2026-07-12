import type { Metadata, Viewport } from "next";
import { Anton, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahmeduddin Syed — Senior AI/ML Engineer",
  description:
    "Senior AI/ML Engineer in Chicago building production-grade machine learning, Generative AI, and agentic systems. Intelligence, engineered.",
  openGraph: {
    title: "Ahmeduddin Syed — Senior AI/ML Engineer",
    description:
      "Production-grade machine learning, Generative AI, and agentic systems. Intelligence, engineered.",
    type: "website",
    locale: "en_US",
    siteName: "Ahmeduddin Syed",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmeduddin Syed — Senior AI/ML Engineer",
    description:
      "Production-grade machine learning, Generative AI, and agentic systems.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
};

// Dev-only: keep rAF-driven motion running when the tab reports itself hidden,
// so automated preview environments can render the animation pipeline.
const RAF_SHIM = `(function(){if(window.__rafShim)return;window.__rafShim=1;var req=window.requestAnimationFrame.bind(window),can=window.cancelAnimationFrame.bind(window),ids=new Set();window.requestAnimationFrame=function(cb){if(document.visibilityState!=='hidden')return req(cb);var id=window.setTimeout(function(){ids.delete(id);cb(performance.now());},16);ids.add(id);return id};window.cancelAnimationFrame=function(id){if(ids.has(id)){clearTimeout(id);ids.delete(id)}else can(id)};})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} ${plexMono.variable}`}>
      <body className="grain">
        {process.env.NODE_ENV === "development" && (
          <script dangerouslySetInnerHTML={{ __html: RAF_SHIM }} />
        )}
        {children}
      </body>
    </html>
  );
}
