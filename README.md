# Burn Machine — Solana SPL Token Burner

Open-source web app to permanently burn SPL tokens on Solana mainnet from your own wallet.

- Token mint: `9RwukCBfqoXb4XaqDvchKs8LhSmbbdcVik1S9h47pump`
- Wallets: any Wallet Standard wallet detected by the browser (Phantom, Solflare, Backpack, MetaMask with Solana support)
- On-chain: builds a real `burnChecked` instruction; the transaction is signed by your wallet only
- No backend, no database, no accounts — everything runs client-side against a public RPC

## How it works

1. Connect your wallet.
2. The app reads the mint (Token or Token-2022) and your associated token account balance.
3. Enter an amount (or press MAX) and confirm the burn in your wallet.
4. A Solscan link to the confirmed transaction is shown.

Burning is irreversible. Tokens are removed from circulating supply forever.

## Development

Requires Node.js and a package manager (npm, pnpm, or bun).

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev     # http://localhost:8080
npm run build   # production build
```

Configuration lives in `src/lib/token.ts` (`TOKEN_MINT`, `SOLANA_RPC`). Point them at any mint or RPC endpoint to reuse the app for another token.

## Built with

- TanStack Start (React 19, Vite 7)
- TypeScript
- Tailwind CSS
- `@solana/web3.js`, `@solana/spl-token`, `@solana/wallet-adapter-*`

## Contributing

Issues and pull requests are welcome. Please keep changes client-side and avoid adding tracking or custodial logic.

## Disclaimer

This software is provided as-is, with no warranty. You are solely responsible for any tokens you burn. Verify the mint address before use.

## License

[MIT](./LICENSE)
