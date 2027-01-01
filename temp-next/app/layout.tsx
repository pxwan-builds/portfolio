import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SmoothScroll from "../components/SmoothScroll";
import CustomCursor from "../components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Pawan Suthar | Creative Developer · Full-Stack Developer · AI Builder",
    template: "%s | Pawan Suthar",
  },
  description:
    "Portfolio of Pawan Suthar (MCA, GLS University) — Creative Developer, Full-Stack Developer, and AI Builder crafting practical digital products, business showcases, AI-assisted workflows, and 3D web experiences.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://PawanSuthar.dev"
  ),
  alternates: {
    canonical: "https://PawanSuthar.dev/",
  },
  openGraph: {
    title: "Pawan Suthar | Creative Developer · Full-Stack Developer · AI Builder",
    description:
      "Building practical digital products, AI-assisted workflows, and immersive web experiences. Featuring AutoFlow, Laxmi Carving & Furniture, and 3D web experiments.",
    type: "website",
    url: "https://PawanSuthar.dev/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pawan Suthar Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pawan Suthar | Creative & Full-Stack Developer",
    description:
      "Practical digital products, MERN & PHP/MySQL systems, AI-assisted development, and 3D web experimentation.",
    images: ["/og-image.png"],
    site: "@pawansuthar310",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050507] text-[#f4f4f6] selection:bg-sky-300/30 selection:text-sky-100">
        <div className="noise-overlay" aria-hidden="true" />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
