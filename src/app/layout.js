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
  title: "Sabbella Laharika | AI, Backend & Full-Stack Engineer",
  description:
    "Personal portfolio of Sabbella Laharika, a Software Engineer specializing in AI/LLM Agents, Distributed Backend Systems, RAG Pipelines, and Full-Stack Architecture.",
  keywords: [
    "Sabbella Laharika",
    "Software Engineer",
    "AI Engineer",
    "Backend Engineer",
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
  icons: {
    icon: "/favicon-brand.png",
    apple: "/favicon-brand.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased`}
      >
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          <ScrollProgress />
          {children}
          <ThemeSwitcher />
        </ThemeProvider>
      </body>
    </html>
  );
}
