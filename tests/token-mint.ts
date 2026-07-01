import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { PublicKey, Keypair, SystemProgram } from "@solana/web3.js";
import {
  TOKEN_PROGRAM_ID,
  createInitializeMintInstruction,
  getMint,
  getOrCreateAssociatedTokenAccount,
  mintTo,
} from "@solana/spl-token";
import { assert } from "chai";

describe("token-mint", () => {
  // Configure the client to use devnet
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.TokenMint as Program;
  const payer = provider.wallet;

  let mint: Keypair;

  it("Creates an SPL token mint", async () => {
    mint = Keypair.generate();
    const lamports = await provider.connection.getMinimumBalanceForRentExemption(82);

    // Create mint account
    const tx = new anchor.web3.Transaction().add(
      SystemProgram.createAccount({
        fromPubkey: payer.publicKey,
        newAccountPubkey: mint.publicKey,
        space: 82,
        lamports,
        programId: TOKEN_PROGRAM_ID,
      })
    );

    // Initialize mint with 9 decimals
    const initIx = await createInitializeMintInstruction(
      mint.publicKey,
      9,
      payer.publicKey,
      payer.publicKey
    );
    tx.add(initIx);

    // Send and confirm
    const sig = await provider.sendAndConfirm(tx, [mint]);
    console.log("Mint created:", mint.publicKey.toBase58());
    console.log("Tx:", sig);
  });

  it("Mints tokens to a token account", async () => {
    // Get or create ATA for the payer
    const ata = await getOrCreateAssociatedTokenAccount(
      provider.connection,
      payer,
      mint.publicKey,
      payer.publicKey
    );

    // Mint 1000 tokens
    const amount = 1000 * Math.pow(10, 9);
    const sig = await mintTo(
      provider.connection,
      payer,
      mint.publicKey,
      ata.address,
      payer.publicKey,
      amount
    );

    console.log("Minted 1000 tokens, tx:", sig);

    // Verify supply
    const mintInfo = await getMint(provider.connection, mint.publicKey);
    assert.equal(mintInfo.supply.toNumber(), amount);
    console.log("Total supply:", mintInfo.supply.toNumber());
  });
});

