import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZayMarket | Everyday essentials",
  description: "Discover useful everyday finds at ZayMarket."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}