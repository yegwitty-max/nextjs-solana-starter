import Link from "next/link";

export default function Home() {
  const features = [
    {
      icon: "🔧",
      title: "Anchor Program",
      text: "A complete SPL token mint program with Metaplex metadata. Build, deploy, and test with Anchor 0.30.",
    },
    {
      icon: "🔌",
      title: "Wallet Adapter",
      text: "Phantom + Solflare pre-configured. One-click connect, auto-reconnect, devnet by default.",
    },
    {
      icon: "🪙",
      title: "Token Mint Demo",
      text: "Full mint page: create SPL token, set metadata, mint to any address. Copy-paste for your own dApp.",
    },
    {
      icon: "⚡",
      title: "Next.js 16 + TypeScript",
      text: "App Router, server components, typed everything. No hand-holding — just production-ready scaffold.",
    },
    {
      icon: "🧪",
      title: "Test Suite",
      text: "Anchor tests in TypeScript. Run against localnet with `anchor test` — covers mint creation and minting.",
    },
    {
      icon: "🚀",
      title: "Deploy-Ready",
      text: "Vercel-compatible. Set your RPC endpoint as an env var and you're live. No vendor lock-in.",
    },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="hero-bg min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2a2a3c] bg-[#15151f] text-sm text-gray-400 mb-6">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          Anchor 0.30 · Solana Wallet Adapter · Next.js 16
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl leading-[1.1]">
          Ship your Solana dApp in <span className="text-[#14f195]">minutes</span>, not weekends.
        </h1>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mt-6">
          A production-ready Next.js + Anchor template with wallet adapter, SPL token mint, and
          Metaplex metadata. Skip the RPC wiring hell and focus on your product.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Link
            href="/token-mint"
            className="px-8 py-3.5 rounded-xl bg-[#14f195] hover:bg-[#12d17e] transition font-semibold text-black text-lg"
          >
            🪙 Try Token Mint Demo
          </Link>
          <a
            href="https://github.com/yegwitty-max/nextjs-solana-starter"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3.5 rounded-xl border border-[#2a2a3c] hover:bg-[#15151f] transition font-semibold text-lg"
          >
            ⭐ Star on GitHub
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 border-t border-[#2a2a3c]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            What's in the box
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-[#15151f] border border-[#2a2a3c] rounded-xl p-6 hover:border-[#14f195]/30 transition"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick start */}
      <section className="py-16 px-6 border-t border-[#2a2a3c]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Quick start</h2>
          <div className="bg-[#15151f] border border-[#2a2a3c] rounded-xl p-6 font-mono text-sm overflow-x-auto">
            <div className="text-gray-500"># Clone the template</div>
            <div className="text-green-400">npx create-next-app@latest my-solana-app -e https://github.com/yegwitty-max/nextjs-solana-starter</div>
            <br />
            <div className="text-gray-500"># Install dependencies</div>
            <div className="text-green-400">cd my-solana-app && npm install</div>
            <br />
            <div className="text-gray-500"># Set your RPC endpoint (optional — defaults to devnet)</div>
            <div className="text-green-400">{`echo "NEXT_PUBLIC_RPC_ENDPOINT=https://api.devnet.solana.com" > .env.local`}</div>
            <br />
            <div className="text-gray-500"># Run the frontend</div>
            <div className="text-green-400">npm run dev</div>
            <br />
            <div className="text-gray-500"># Build & deploy the Anchor program</div>
            <div className="text-green-400">anchor build && anchor deploy</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2a2a3c] py-8 px-6 text-center text-sm text-gray-500">
        <p>
          Built for the Solana community · MIT License ·{" "}
          <a
            href="https://github.com/yegwitty-max/nextjs-solana-starter"
            target="_blank"
            rel="noreferrer"
            className="text-[#14f195] hover:underline"
          >
            GitHub
          </a>
        </p>
      </footer>
    </main>
  );
}