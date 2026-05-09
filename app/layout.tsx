import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hermes X AENS",
  description: "AI WhatsApp and Telegram business agent for Indian SMBs"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
