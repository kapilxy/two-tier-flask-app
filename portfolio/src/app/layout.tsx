import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kapil | Full Stack Developer & DevOps Engineer",
  description:
    "Premium portfolio of Kapil - Full Stack Developer, DevOps Engineer, and Cloud Enthusiast. Building scalable applications and infrastructure.",
  keywords: [
    "Full Stack Developer",
    "DevOps Engineer",
    "Cloud",
    "React",
    "Next.js",
    "Kubernetes",
    "AWS",
    "Portfolio",
  ],
  authors: [{ name: "Kapil" }],
  openGraph: {
    title: "Kapil | Full Stack Developer & DevOps Engineer",
    description:
      "Premium portfolio of Kapil - Full Stack Developer, DevOps Engineer, and Cloud Enthusiast.",
    type: "website",
    locale: "en_US",
    siteName: "Kapil Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kapil | Full Stack Developer & DevOps Engineer",
    description:
      "Premium portfolio of Kapil - Full Stack Developer, DevOps Engineer, and Cloud Enthusiast.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-inter">{children}</body>
    </html>
  );
}
