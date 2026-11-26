import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import LenisProvider from "@/components/ui/LenisProvider";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Narciso III Javier | Software & Systems Portfolio",
  description:
    "Portfolio of Narciso III Javier, B.S. Computer Science student at Saint Louis University (Class of 2027) building systems software, backend services, geospatial web apps, and desktop tools.",
  keywords: [
    "Narciso III Javier",
    "Software Engineer Portfolio",
    "Computer Science",
    "Systems Programming",
    "Go",
    "Python",
    "Flutter",
    "Next.js",
    "Docker",
    "GIS",
  ],
  authors: [{ name: "Narciso III Javier" }],
  creator: "Narciso III Javier",
  metadataBase: new URL("https://narcisojavier.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://narcisojavier.vercel.app",
    siteName: "Narciso III Javier",
    title: "Narciso III Javier | Software & Systems Portfolio",
    description:
      "Practical systems, containerized Go microservices, mobile SSH tooling, and regional GIS applications built by Narciso III Javier.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Narciso III Javier Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Narciso III Javier | Software & Systems Portfolio",
    description:
      "B.S. Computer Science student building practical systems, backend services, web GIS platforms, and workflow tooling.",
    images: ["/og-image.jpg"],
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
  themeColor: "#151E1C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
      </head>
      <body className="min-h-full bg-[#E6EAE6] text-[#151E1C]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#141414] focus:text-[#F7F5F0] focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#C8232C]"
        >
          Skip to main content
        </a>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
