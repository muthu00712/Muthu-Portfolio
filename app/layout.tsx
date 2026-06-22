import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muthukutti R | AI & Data Science Portfolio",
  description:
    "Personal portfolio of Muthukutti R – AI & Data Science Student, Python Developer, and Machine Learning Enthusiast at Rajalakshmi Engineering College.",
  keywords: [
    "Muthukutti R",
    "AI Data Science",
    "Machine Learning",
    "Python Developer",
    "Portfolio",
    "Rajalakshmi Engineering College",
  ],
  authors: [{ name: "Muthukutti R" }],
  openGraph: {
    title: "Muthukutti R | AI & Data Science Portfolio",
    description:
      "Passionate about building AI-powered applications, analyzing data, and solving real-world problems through technology.",
    type: "website",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
