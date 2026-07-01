import type { Metadata } from "next";
import "./globals.css";
import WalletContextProvider from "./components/WalletContextProvider";
import ClientWalletButton from "./components/ClientWalletButton";

export const metadata: Metadata = {
  title: "Solana Next.js Starter — Anchor + Wallet Adapter + Token Mint",
  description:
    "Production-ready Solana + Next.js template. Anchor program, wallet adapter, SPL token mint demo. Built for hackathons and indie builders.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#0a0a0f] text-white">
        <WalletContextProvider>
          <nav className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a3c]">
            <a href="/" className="flex items-center gap-2">
              <span className="text-2xl">◎</span>
              <span className="font-bold text-lg">Solana Starter</span>
            </a>
            <div className="flex items-center gap-6">
              <a href="/token-mint" className="text-sm text-gray-400 hover:text-white transition">
                Token Mint
              </a>
              <a
                href="https://github.com/yegwitty-max/nextjs-solana-starter"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-gray-400 hover:text-white transition"
              >
                GitHub
              </a>
              <ClientWalletButton />
            </div>
          </nav>
          {children}
        </WalletContextProvider>
      </body>
    </html>
  );
}