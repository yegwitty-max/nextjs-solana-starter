"use client";

import { useMemo } from "react";
import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import {
  PhantomWalletAdapter,
  SolflareWalletAdapter,
} from "@solana/wallet-adapter-wallets";
import { clusterApiUrl } from "@solana/web3.js";

// Default styles for wallet adapter buttons
import "@solana/wallet-adapter-react-ui/styles.css";

// Polyfills for Node.js modules in browser
import { Buffer } from "buffer";
if (typeof window !== "undefined") {
  window.Buffer = window.Buffer || Buffer;
}

export default function WalletContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Use devnet by default. Override with NEXT_PUBLIC_RPC_ENDPOINT for custom RPC.
  const endpoint = useMemo(() => {
    const custom = process.env.NEXT_PUBLIC_RPC_ENDPOINT;
    return custom || clusterApiUrl("devnet");
  }, []);

  const wallets = useMemo(
    () => [new PhantomWalletAdapter(), new SolflareWalletAdapter()],
    []
  );

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>{children}</WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}