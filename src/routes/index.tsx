import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

import { TOKEN_MINT } from "@/lib/token";
import { MemeGrid, MemeStrip } from "@/components/MemeStrip";
import { LinkGrid, TrustedBy } from "@/components/SiteLinks";
import heroMonster from "@/assets/hero-monster.png.asset.json";

const BurnApp = lazy(async () => {
  // Must run before the Solana chunk evaluates: it touches Buffer at module scope.
  await import("@/lib/buffer-polyfill");
  return import("@/components/BurnApp");
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "XNOVA Burn Machine — Burn XNOVA on Solana" },
      {
        name: "description",
        content:
          "Connect your Solana wallet and permanently burn XNOVA tokens. Live balance, one-click on-chain burn, Solscan receipt, charts and memes.",
      },
      { property: "og:title", content: "XNOVA Burn Machine" },
      {
        property: "og:description",
        content: "Burn XNOVA SPL tokens on Solana straight from your wallet. Supply down, forever.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Skeleton() {
  return <div className="h-[520px] w-full max-w-lg animate-pulse rounded-3xl border border-border bg-card/60" />;
}

function Index() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 bg-ember-glow" aria-hidden />

      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <div className="flex items-center gap-3">
          <img src={heroMonster.url} alt="XNOVA mascot" className="h-10 w-10 rounded-full object-cover animate-float" />
          <span className="bg-flame bg-clip-text text-lg font-black uppercase tracking-widest text-transparent">
            XNOVA
          </span>
        </div>
        <a
          href={`https://pump.fun/coin/${TOKEN_MINT}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-ember transition-transform hover:scale-105"
        >
          Buy XNOVA
        </a>
      </nav>

      <header className="relative z-10 mx-auto max-w-3xl px-4 pt-8 text-center">
        <h1 className="bg-flame bg-clip-text text-5xl font-black uppercase tracking-tight text-transparent sm:text-6xl">
          Burn Machine
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
          Send XNOVA to the void on Solana. Supply down, forever. Connect MetaMask, Phantom, Solflare or Crypto.com
          Onchain and torch your tokens.
        </p>
      </header>

      <section className="relative z-10 mt-10 flex w-full justify-center px-4">
        <ClientOnly fallback={<Skeleton />}>
          <Suspense fallback={<Skeleton />}>
            <BurnApp />
          </Suspense>
        </ClientOnly>
      </section>

      <section className="relative z-10 mx-auto mt-14 max-w-5xl px-4">
        <TrustedBy />
      </section>

      <section className="relative z-10 mx-auto mt-14 max-w-6xl px-4">
        <h2 className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">XNOVA memes</h2>
        <MemeStrip />
      </section>

      <section className="relative z-10 mx-auto mt-8 max-w-5xl px-4">
        <h2 className="mb-5 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">Live chart</h2>
        <div className="overflow-hidden rounded-3xl border border-border bg-card/70 shadow-ember">
          <iframe
            title="XNOVA live price chart"
            src={`https://dexscreener.com/solana/${TOKEN_MINT}?embed=1&theme=dark&info=0`}
            className="h-[460px] w-full"
            loading="lazy"
          />
        </div>
      </section>

      <section className="relative z-10 mx-auto mt-14 max-w-5xl px-4">
        <h2 className="mb-5 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">Ecosystem</h2>
        <LinkGrid />
      </section>

      <section className="relative z-10 mx-auto mt-14 max-w-5xl px-4">
        <h2 className="mb-5 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">Meme vault</h2>
        <MemeGrid />
      </section>

      <footer className="relative z-10 mt-16 border-t border-border py-8 text-center text-xs text-muted-foreground">
        <p>
          Mint <span className="font-mono">{TOKEN_MINT}</span>
        </p>
        <p className="mt-2">XNOVA · Solana mainnet · Burning is irreversible</p>
      </footer>
    </main>
  );
}
