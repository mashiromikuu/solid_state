import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Topology Lab · Mainline B",
  description: "Static-first interactive topology lab for two-band Chern physics."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
