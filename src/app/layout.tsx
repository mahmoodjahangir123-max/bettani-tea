import type { Metadata } from "next";
import { ClientLayout } from "@/components/layout/client-layout";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Bettani Tea — Pure Taste, Perfectly Preserved",
  description:
    "Authentic tea brand rooted in the heritage of the Bettani tribe from Northern Pakistan. Handpicked Kenyan leaves, crafted at our Hattar Haripur facility.",
  keywords: [
    "Bettani Tea",
    "Pakistani tea",
    "Kenyan tea",
    "black tea",
    "premium tea",
    "Hattar Haripur",
    "Bettani tribe",
  ],
  openGraph: {
    title: "Bettani Tea — Pure Taste, Perfectly Preserved",
    description:
      "Born from the heritage of the Bettani tribe. Handpicked Kenyan leaves, perfectly preserved.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
