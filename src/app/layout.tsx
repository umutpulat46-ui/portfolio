import type { Metadata } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kenan Umut Pulat — Web Designer & Website Manager",
  description:
    "Next.js web platforms, 600+ page programmatic SEO architectures, interactive 3D interfaces, and active development of rpmscore.com. Based in Antalya, Türkiye.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F7F6F2] text-[#161615] antialiased">
        {children}
      </body>
    </html>
  );
}
