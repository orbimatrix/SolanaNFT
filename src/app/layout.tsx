import type { Metadata } from "next";
import "./globals.css";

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Orbitron:wght@400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
