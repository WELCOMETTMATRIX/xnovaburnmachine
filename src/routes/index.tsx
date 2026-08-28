import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { TOKEN_MINT } from "@/lib/token";

const BurnApp = lazy(async () => {
  // Must run before the Solana chunk evaluates: it touches Buffer at module scope.
  await import("@/lib/buffer-polyfill");
  return import("@/components/BurnApp");
});


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Solana Token Burn — Permanently Destroy Supply" },
      {
        name: "description",
        content:
          "Connect your Solana wallet and burn tokens from mint 9Rwuk…pump. Irreversible on-chain burn with live balance and Solscan receipt.",
      },
      { property: "og:title", content: "Solana Token Burn" },
      {
        property: "og:description",
        content: "Burn SPL tokens on Solana directly from your wallet. Live balance, one-click burn.",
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
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-16">
      <div className="pointer-events-none absolute inset-0 bg-ember-glow" aria-hidden />
      <header className="relative z-10 mb-10 text-center">
        <h1 className="bg-flame bg-clip-text text-5xl font-black uppercase tracking-tight text-transparent sm:text-6xl">
          Burn Machine
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          Send SPL tokens to the void on Solana. Supply down, forever.
        </p>
      </header>

      <div className="relative z-10 flex w-full justify-center">
        <ClientOnly fallback={<Skeleton />}>
          <Suspense fallback={<Skeleton />}>
            <BurnApp />
          </Suspense>
        </ClientOnly>
      </div>

      <footer className="relative z-10 mt-10 text-center text-xs text-muted-foreground">
        Mint <span className="font-mono">{TOKEN_MINT.slice(0, 6)}…{TOKEN_MINT.slice(-6)}</span> · Solana mainnet
      </footer>
    </main>
  );
}
