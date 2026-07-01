# Next.js + Solana Starter Template

A production-ready Solana dApp template built with Next.js 16, Anchor 0.30, and the Solana Wallet Adapter. Ships with a working SPL token mint demo page.

> Built for indie Solana builders, hackathon teams, and frontend devs who want to skip the RPC wiring hell.

## ⚡ What's included

| Feature | Details |
|---|---|
| **Next.js 16** | App Router, TypeScript, Tailwind CSS v4 |
| **Solana Wallet Adapter** | Phantom + Solflare pre-configured, auto-reconnect |
| **Anchor Program** | SPL token mint with Metaplex metadata support |
| **Token Mint Demo** | Full page: create mint, mint tokens to any address |
| **Devnet by default** | No real SOL needed. Custom RPC via env var |
| **TypeScript tests** | Anchor test suite with ts-mocha |
| **Vercel-ready** | Deploy the frontend in one click |

## 🚀 Quick start

### Frontend only (skip Anchor, use existing SPL Token Program)

```bash
npx create-next-app@latest my-solana-app -e https://github.com/yegwitty-max/nextjs-solana-starter
cd my-solana-app
npm install
npm run dev
```

Visit `http://localhost:3000/token-mint` to create and mint SPL tokens on devnet.

### Full stack (with Anchor program)

```bash
# 1. Clone
git clone https://github.com/yegwitty-max/nextjs-solana-starter.git
cd nextjs-solana-starter

# 2. Install frontend deps
npm install

# 3. Install Anchor (if not already installed)
# Requires Rust + Solana CLI
# See: https://www.anchor-lang.com/docs/installation

# 4. Build the on-chain program
anchor build

# 5. Deploy to devnet
anchor deploy

# 6. Run tests
anchor test

# 7. Run the frontend
npm run dev
```

## 📁 Project structure

```
nextjs-solana-starter/
├── app/
│   ├── components/
│   │   ├── WalletContextProvider.tsx   # Wallet adapter setup
│   │   ├── WalletButton.tsx            # Connect wallet button
│   │   └── ClientWalletButton.tsx      # Client wrapper for layout
│   ├── token-mint/
│   │   └── page.tsx                    # SPL token mint demo
│   ├── globals.css
│   ├── layout.tsx                      # Root layout with wallet provider
│   └── page.tsx                        # Landing page
├── programs/
│   └── token-mint/
│       ├── Cargo.toml
│       └── src/
│           └── lib.rs                  # Anchor program (SPL token + metadata)
├── idl/
│   └── token_mint.json                 # Anchor IDL
├── tests/
│   └── token-mint.ts                   # TypeScript tests
├── Anchor.toml
├── package.json
└── README.md
```

## 🔧 Configuration

### Environment variables

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_RPC_ENDPOINT` | `https://api.devnet.solana.com` | Custom RPC endpoint (Helius, QuickNode, etc.) |

Create a `.env.local`:

```bash
NEXT_PUBLIC_RPC_ENDPOINT=https://your-rpc-endpoint.com
```

### Using a custom RPC provider

For production, use [Helius](https://helius.dev) or [QuickNode](https://quicknode.com) for better rate limits and reliability:

```bash
NEXT_PUBLIC_RPC_ENDPOINT=https://devnet.helius-rpc.com/?api-key=YOUR_KEY
```

## 🪙 Token Mint Demo

The `/token-mint` page lets you:

1. **Create an SPL token mint** — Choose decimals (0 for NFTs, 6 for USDC-style, 9 for SOL-style)
2. **Mint tokens** — Send tokens to any Solana address (or yourself)
3. **View on Explorer** — Every transaction links to Solana Explorer

All transactions happen on **devnet** — no real SOL required.

Get devnet SOL from [faucet.solana.com](https://faucet.solana.com).

## 🧪 Anchor Program

The included Anchor program (`programs/token-mint/`) provides:

- `create_mint` — Initialize a new SPL token mint
- `mint_tokens` — Mint tokens to a token account
- `create_metadata` — Attach Metaplex metadata (name, symbol, URI)

### Build & deploy

```bash
# Build
anchor build

# Get program ID
solana address -k target/deploy/token_mint-keypair.json

# Update Anchor.toml + lib.rs declare_id! with your program ID
# Then deploy:
anchor deploy
```

### Run tests

```bash
anchor test
```

Tests cover mint creation and token minting against devnet.

## 🚢 Deploy frontend to Vercel

```bash
npx vercel --prod
```

Or import the repo on [vercel.com](https://vercel.com) — it auto-detects Next.js.

Set `NEXT_PUBLIC_RPC_ENDPOINT` as an environment variable in Vercel project settings.

## 📋 Prerequisites

- Node.js 18+
- For on-chain program: [Rust](https://rustup.rs/), [Solana CLI](https://docs.solana.com/cli), [Anchor](https://www.anchor-lang.com/)
- A Solana wallet ([Phantom](https://phantom.app/) or [Solflare](https://solflare.com/))

## 📜 License

MIT — do whatever you want. No attribution required.

## 🤝 Contributing

PRs welcome. This template exists to save indie builders from spending a weekend on boilerplate.

---

Built for the Solana community. Star the repo if it saves you time.