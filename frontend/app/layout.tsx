import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Infraconn — Find a design that feels like yours",
  description:
    "Discover thoughtful architectural designs from independent architects. Find a home that fits your site, budget, and way of living.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
