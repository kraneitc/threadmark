import type { Metadata } from "next";
import { productConfig } from "@/config/product";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(productConfig.siteUrl),
  title: productConfig.title,
  description: productConfig.description,
  openGraph: {
    title: productConfig.title,
    description: productConfig.description,
    images: [{ url: "/og.png", width: 1745, height: 909, alt: productConfig.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: productConfig.title,
    description: productConfig.description,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
