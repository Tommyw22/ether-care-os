import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ether Care OS",
  description: "A coherence engine for family caregiving."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
