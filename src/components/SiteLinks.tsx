import {
  BookIcon,
  CryptoComIcon,
  GithubIcon,
  JupiterIcon,
  LovableIcon,
  MetaMaskIcon,
  PumpIcon,
  ScanIcon,
  SolanaIcon,
  TelegramIcon,
  WalletIcon,
  XIcon,
} from "@/components/BrandIcons";

export const TOKEN = "9RwukCBfqoXb4XaqDvchKs8LhSmbbdcVik1S9h47pump";

const links = [
  { label: "pump.fun", href: `https://pump.fun/coin/${TOKEN}`, Icon: PumpIcon },
  { label: "Jupiter", href: `https://jup.ag/tokens/${TOKEN}`, Icon: JupiterIcon },
  { label: "Solscan", href: `https://solscan.io/token/${TOKEN}`, Icon: ScanIcon },
  { label: "Telegram", href: "https://web.telegram.org/k/#@XNOVASOLANAMARKET", Icon: TelegramIcon },
  { label: "@XNOVASOLANA", href: "https://x.com/XNOVASOLANA", Icon: XIcon },
  { label: "XNOVA Terminal", href: "https://xnovaterminal.lovable.app/markets", Icon: WalletIcon },
  { label: "Docs", href: "https://dogekingmike.gitbook.io/xnova", Icon: BookIcon },
  { label: "GitHub", href: "https://github.com", Icon: GithubIcon },
];

export function LinkGrid() {
  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-ember"
        >
          <Icon className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:scale-110" />
          <span className="truncate text-sm font-semibold text-foreground">{label}</span>
        </a>
      ))}
    </div>
  );
}

const trusted = [
  { label: "Solana", Icon: SolanaIcon },
  { label: "MetaMask", Icon: MetaMaskIcon },
  { label: "Crypto.com Onchain", Icon: CryptoComIcon },
  { label: "pump.fun", Icon: PumpIcon },
  { label: "Jupiter", Icon: JupiterIcon },
  { label: "Solscan", Icon: ScanIcon },
  { label: "GitHub", Icon: GithubIcon },
  { label: "Lovable", Icon: LovableIcon },
];

export function TrustedBy() {
  return (
    <div className="w-full">
      <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Trusted rails &amp; wallets
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
        {trusted.map(({ label, Icon }) => (
          <div
            key={label}
            className="flex items-center gap-2 text-muted-foreground opacity-70 transition-all hover:scale-105 hover:text-primary hover:opacity-100"
          >
            <Icon className="h-6 w-6" />
            <span className="text-sm font-semibold tracking-tight">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
