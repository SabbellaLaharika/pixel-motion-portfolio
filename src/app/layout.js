import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import ScrollProgress from "@/components/ScrollProgress";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://sabbella-laharika-portfolio.vercel.app"),
  title: "Sabbella Laharika | Portfolio — AI, Backend & Full-Stack Engineer",
  description:
    "Portfolio of Sabbella Laharika, an AI, Backend & Full-Stack Engineer specializing in Multi-Agent Systems, RAG Pipelines, and Distributed Architectures.",
  keywords: [
    "Sabbella Laharika",
    "Laharika Sabbella",
    "sabbellalaharika",
    "laharikasabbella",
    "Laharika",
    "Software Engineer",
    "AI Engineer",
    "Backend Engineer",
    "Full Stack Engineer",
    "Software Developer",
    "Full Stack Developer",
    "Backend Developer",
    "Distributed Systems",
    "LangGraph",
    "RAG",
    "Event Sourcing",
    "CQRS",
    "Node.js",
    "Python",
    "FastAPI",
    "Next.js",
  ],
  authors: [{ name: "Sabbella Laharika" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sabbella Laharika | Portfolio — AI, Backend & Full-Stack Engineer",
    description:
      "Explore 46+ systems, architecture case studies, and 35+ video walkthroughs by Sabbella Laharika.",
    url: "https://sabbella-laharika-portfolio.vercel.app",
    siteName: "Sabbella Laharika Portfolio",
    images: [
      {
        url: "/Photo1.webp",
        width: 960,
        height: 1280,
        alt: "Sabbella Laharika",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabbella Laharika | Portfolio — AI, Backend & Full-Stack Engineer",
    description:
      "AI, Backend & Full-Stack Engineer specializing in Multi-Agent Systems, RAG Pipelines, and Distributed Architectures.",
    images: ["/Photo1.webp"],
  },
  icons: {
    icon: "/favicon-brand.png",
    apple: "/favicon-brand.png",
  },
  verification: {
    google: "FUWqchQt9cXLkwSp3Df5xRyo-zTYXR1UEPV0yo5DzI4",
    other: {
      "msvalidate.01": "8D3F0D82165EA9A32E40153B5AD4554B",
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const sameAs = [
    process.env.NEXT_PUBLIC_PERSONAL_GITHUB,
    process.env.NEXT_PUBLIC_PERSONAL_LINKEDIN,
    "https://www.youtube.com/@LaharikaSabbella",
  ].filter(Boolean);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sabbella Laharika",
    alternateName: [
      "Laharika Sabbella",
      "sabbellalaharika",
      "laharikasabbella",
    ],
    url: "https://sabbella-laharika-portfolio.vercel.app",
    image: "https://sabbella-laharika-portfolio.vercel.app/Photo1.webp",
    jobTitle: "AI, Backend & Full-Stack Engineer",
    sameAs,
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sabbella Laharika",
    alternateName: [
      "Laharika Sabbella",
      "Sabbella Laharika Portfolio",
      "Laharika Sabbella Portfolio",
      "Sabbella Laharika Website",
      "Laharika Sabbella Website",
      "sabbellalaharika",
      "laharikasabbella",
    ],
    url: "https://sabbella-laharika-portfolio.vercel.app",
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personJsonLd, websiteJsonLd]),
          }}
        />
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          <ScrollProgress />
          {children}
          <ThemeSwitcher />
        </ThemeProvider>
      </body>
    </html>
  );
}
