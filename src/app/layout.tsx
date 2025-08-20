import type { Metadata } from "next";
import { Orbitron, Lato } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Solana NFT Trading Card Game",
  description: "Experience the future of trading card games with our revolutionary Solana NFT pack-opening system. Booster packs, starter decks, and provably fair on-chain randomness.",
  keywords: "Solana, NFT, Trading Card Game, Booster Packs, Starter Decks, Blockchain Gaming",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${lato.variable}`}>
      <body className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
