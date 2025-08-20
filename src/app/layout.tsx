import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Solana NFT Trading Card Game",
  description: "Experience the future of trading card games with our Solana NFT pack-opening system. Booster packs, starter decks, and provably fair on-chain randomness.",
  keywords: "Solana, NFT, Trading Card Game, Booster Packs, Starter Decks, Blockchain Gaming",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
