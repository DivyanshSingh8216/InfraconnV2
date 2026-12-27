import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import FloatingTools from "./components/floating-tools";

export const metadata: Metadata = {
  metadataBase: new URL("https://infraconnv2.vercel.app"),
  title: { default: "Indian House Plans & Home Designs | Infraconn", template: "%s | Infraconn" },
  description: "Browse Indian home designs and house plans by plot size, bedrooms, kitchen style, bathrooms, and floors. Explore sample plans from independent architects.",
  keywords: ["Indian house plans", "home designs India", "house floor plans", "3 BHK house plan", "plot size house plan", "Indian home design", "open kitchen house design", "architectural house plans"],
  openGraph: { type: "website", siteName: "Infraconn", title: "Indian House Plans & Home Designs", description: "Find a home plan that fits your plot and the way your family lives." },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}<FloatingTools /></body>
    </html>
  );
}
