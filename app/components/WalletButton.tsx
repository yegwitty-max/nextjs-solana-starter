"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export function WalletButton() {
  const { connected, publicKey } = useWallet();

  return (
    <div className="flex items-center gap-3">
      {connected && publicKey && (
        <span className="text-sm text-gray-400 hidden sm:block">
          {publicKey.toBase58().slice(0, 4)}...
          {publicKey.toBase58().slice(-4)}
        </span>
      )}
      <WalletMultiButton className="!bg-orange-500 hover:!bg-orange-600 !rounded-lg !border-none !font-medium !transition" />
    </div>
  );
}