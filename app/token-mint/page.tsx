"use client";

import { useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import {
  PublicKey,
  Keypair,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import {
  getMint,
  TOKEN_PROGRAM_ID,
  createAssociatedTokenAccountInstruction,
  getAssociatedTokenAddress,
  createMintToInstruction,
  createInitializeMintInstruction,
} from "@solana/spl-token";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export default function TokenMintPage() {
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();

  const [decimals, setDecimals] = useState(9);
  const [tokenName, setTokenName] = useState("");
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [mintAmount, setMintAmount] = useState("1000");
  const [recipient, setRecipient] = useState("");
  const [mintAddress, setMintAddress] = useState("");
  const [status, setStatus] = useState<"idle" | "creating" | "minting" | "done" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const [txSig, setTxSig] = useState("");
  const [supply, setSupply] = useState<string | null>(null);

  // ─── Create a new SPL token mint ──────────────────────────
  const handleCreateMint = async () => {
    if (!publicKey) {
      setStatus("error");
      setStatusMsg("Connect your wallet first");
      return;
    }

    try {
      setStatus("creating");
      setStatusMsg("Creating mint keypair...");

      const mintKeypair = Keypair.generate();

      // Get minimum balance for rent exemption
      const lamports = await connection.getMinimumBalanceForRentExemption(82);

      setStatusMsg("Building transaction...");

      // Build create-account + initialize-mint instructions
      const mintIx = SystemProgram.createAccount({
        fromPubkey: publicKey,
        newAccountPubkey: mintKeypair.publicKey,
        space: 82,
        lamports,
        programId: TOKEN_PROGRAM_ID,
      });

      const initMintIx = createInitializeMintInstruction(
        mintKeypair.publicKey,
        decimals,
        publicKey,
        publicKey
      );

      const messageV0 = await connection.getLatestBlockhash();
      const instructions = [mintIx, initMintIx];

      const tx = new Transaction();
      tx.add(...instructions);

      // Sign with mint keypair (partial) then wallet signs via sendTransaction
      tx.feePayer = publicKey;
      tx.recentBlockhash = messageV0.blockhash;
      tx.sign(mintKeypair);

      const signature = await sendTransaction(tx, connection);
      await connection.confirmTransaction(signature, "confirmed");

      setMintAddress(mintKeypair.publicKey.toBase58());
      setStatusMsg(`Mint created: ${mintKeypair.publicKey.toBase58().slice(0, 8)}...`);
      setTxSig(signature);
      setStatus("done");
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setStatusMsg(err?.message || "Failed to create mint");
    }
  };

  // ─── Mint tokens to a recipient ───────────────────────────
  const handleMintTokens = async () => {
    if (!publicKey || !mintAddress) return;

    try {
      setStatus("minting");
      setStatusMsg("Building mint transaction...");

      const mintPubkey = new PublicKey(mintAddress);
      let recipientPubkey: PublicKey;

      try {
        recipientPubkey = recipient ? new PublicKey(recipient) : publicKey;
      } catch {
        setStatus("error");
        setStatusMsg("Invalid recipient address");
        return;
      }

      // Get or create the associated token account
      const ata = await getAssociatedTokenAddress(mintPubkey, recipientPubkey);

      // Check if ATA exists
      const ataInfo = await connection.getAccountInfo(ata);
      const instructions = [];

      if (!ataInfo) {
        instructions.push(
          createAssociatedTokenAccountInstruction(
            publicKey,
            ata,
            recipientPubkey,
            mintPubkey
          )
        );
      }

      const amount = Math.floor(parseFloat(mintAmount) * Math.pow(10, decimals));

      instructions.push(
        createMintToInstruction(
          mintPubkey,
          ata,
          publicKey,
          amount,
          []
        )
      );

      const tx = new Transaction();
      tx.add(...instructions);
      tx.feePayer = publicKey;

      const { blockhash } = await connection.getLatestBlockhash();
      tx.recentBlockhash = blockhash;

      const signature = await sendTransaction(tx, connection);
      await connection.confirmTransaction(signature, "confirmed");

      setTxSig(signature);
      setStatus("done");
      setStatusMsg(`Minted ${mintAmount} tokens to ${recipientPubkey.toBase58().slice(0, 8)}...`);

      // Fetch updated supply
      const mintInfo = await getMint(connection, mintPubkey);
      setSupply(mintInfo.supply.toString());
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setStatusMsg(err?.message || "Failed to mint tokens");
    }
  };

  return (
    <main className="min-h-screen py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">🪙 Token Mint Demo</h1>
        <p className="text-gray-400 mb-8">
          Create an SPL token mint on devnet and mint tokens to any address. No program
          deployment required — uses the SPL Token Program directly.
        </p>

        {!publicKey ? (
          <div className="bg-[#15151f] border border-[#2a2a3c] rounded-2xl p-10 text-center">
            <p className="text-gray-400 mb-4">Connect your wallet to get started</p>
            <WalletMultiButton className="!bg-[#14f195] hover:!bg-[#12d17e] !rounded-lg !border-none !font-medium" />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Step 1: Create Mint */}
            <div className="bg-[#15151f] border border-[#2a2a3c] rounded-2xl p-6">
              <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#14f195] text-black flex items-center justify-center text-sm font-bold">1</span>
                Create Token Mint
              </h2>

              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm text-gray-400 mb-1.5 block">Decimals</span>
                  <select
                    value={decimals}
                    onChange={(e) => setDecimals(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0f] border border-[#2a2a3c] focus:border-[#14f195] outline-none transition"
                  >
                    <option value={0}>0 — NFTs / whole tokens</option>
                    <option value={6}>6 — USDC-style</option>
                    <option value={9}>9 — Default (SOL-style)</option>
                  </select>
                </label>

                <button
                  onClick={handleCreateMint}
                  disabled={status === "creating" || !!mintAddress}
                  className="w-full py-3 rounded-lg bg-[#14f195] hover:bg-[#12d17e] disabled:opacity-40 disabled:cursor-not-allowed transition font-semibold text-black"
                >
                  {status === "creating" ? "Creating..." : mintAddress ? "✓ Mint Created" : "Create Mint"}
                </button>

                {mintAddress && (
                  <div className="bg-[#0a0a0f] rounded-lg p-3 border border-[#2a2a3c]">
                    <div className="text-xs text-gray-500 mb-1">Mint Address</div>
                    <div className="font-mono text-sm text-[#14f195] break-all">{mintAddress}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Step 2: Mint Tokens */}
            <div className="bg-[#15151f] border border-[#2a2a3c] rounded-2xl p-6">
              <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#14f195] text-black flex items-center justify-center text-sm font-bold">2</span>
                Mint Tokens
              </h2>

              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm text-gray-400 mb-1.5 block">Amount</span>
                  <input
                    type="number"
                    value={mintAmount}
                    onChange={(e) => setMintAmount(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0f] border border-[#2a2a3c] focus:border-[#14f195] outline-none transition"
                    placeholder="1000"
                  />
                </label>

                <label className="block">
                  <span className="text-sm text-gray-400 mb-1.5 block">
                    Recipient (leave empty for yourself)
                  </span>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0f] border border-[#2a2a3c] focus:border-[#14f195] outline-none transition font-mono text-sm"
                    placeholder=" recipient wallet address..."
                  />
                </label>

                <button
                  onClick={handleMintTokens}
                  disabled={!mintAddress || status === "minting"}
                  className="w-full py-3 rounded-lg bg-[#14f195] hover:bg-[#12d17e] disabled:opacity-40 disabled:cursor-not-allowed transition font-semibold text-black"
                >
                  {status === "minting" ? "Minting..." : "Mint Tokens"}
                </button>

                {supply !== null && (
                  <div className="bg-[#0a0a0f] rounded-lg p-3 border border-[#2a2a3c]">
                    <div className="text-xs text-gray-500 mb-1">Current Supply</div>
                    <div className="font-mono text-sm text-[#14f195]">{supply} raw units</div>
                  </div>
                )}
              </div>
            </div>

            {/* Status */}
            {status === "error" && (
              <div className="bg-red-900/20 border border-red-800 rounded-xl p-4 text-red-300 text-sm">
                ⚠ {statusMsg}
              </div>
            )}
            {status === "done" && txSig && (
              <div className="bg-green-900/20 border border-green-800 rounded-xl p-4">
                <div className="text-green-300 text-sm font-medium mb-1">✓ Transaction confirmed</div>
                <a
                  href={`https://explorer.solana.com/tx/${txSig}?cluster=devnet`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-[#14f195] hover:underline font-mono"
                >
                  View on Solana Explorer →
                </a>
              </div>
            )}

            {/* Devnet notice */}
            <div className="text-center text-sm text-gray-500">
              <p>Running on <span className="text-[#14f195]">devnet</span> — no real SOL needed.</p>
              <p>
                Need devnet SOL?{" "}
                <a
                  href="https://faucet.solana.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#14f195] hover:underline"
                >
                  faucet.solana.com
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}