# 🔥 BURN MACHINE — Solana SPL Token Burner

<p align="center">
  **A Permanent On-Chain Token Burning Experience**
</p>

<p align="center">
  Open-source • Non-custodial • Client-side • Solana Mainnet
</p>

<p align="center">
  <a href="#overview">Overview</a> •
  <a href="#how-it-works">How It Works</a> •
  <a href="#security--transparency">Security</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#contributing">Contributing</a>
</p>

---

## 🔥 Overview

**Burn Machine** is an open-source web application designed to permanently burn SPL tokens on the Solana blockchain directly from a user's connected wallet.

The application creates genuine on-chain token burn transactions using the Solana Token Program or Token-2022 Program. Users retain control of their wallets and must authorize every transaction themselves.

There are no custodial wallets, user accounts, application databases, or backend transaction services. The application operates client-side and communicates with Solana through a public RPC endpoint.

**Token mint:**

`9RwukCBfqoXb4XaqDvchKs8LhSmbbdcVik1S9h47pump`

<details>
<summary>Core principles</summary>

- **Non-custodial:** Private keys never leave the user's wallet.
- **Real transactions:** Uses an actual on-chain `burnChecked` instruction.
- **User authorization:** Every burn must be signed by the connected wallet.
- **Client-side architecture:** No application backend or database is required.
- **Transparent verification:** Confirmed transactions can be inspected through Solscan.
- **Irreversible operation:** Burned tokens cannot be recovered.

</details>

---

## 🎯 Platform Objectives

| Objective | Description |
|---|---|
| Permanent token burning | Submit real SPL token burn instructions on Solana. |
| Wallet ownership | Allow users to burn tokens directly from their own wallets. |
| Token compatibility | Support standard SPL Token and Token-2022 mints. |
| Accurate balances | Read the connected wallet's associated token account balance. |
| Transaction verification | Provide a Solscan link after confirmation. |
| Open-source access | Make the application available for public inspection and contributions. |

---

## ⚙️ How It Works

1. **Connect Wallet** — Connect a supported Solana wallet through the browser.
2. **Read Token Information** — The application reads the configured mint and identifies the relevant token program.
3. **Check Balance** — Retrieve the connected wallet's associated token account balance.
4. **Choose Burn Amount** — Enter the amount manually or use the MAX option.
5. **Authorize Transaction** — Review and sign the burn transaction inside your wallet.
6. **Confirm On-Chain** — The transaction is submitted to Solana for processing.
7. **Verify Transaction** — Open the confirmed transaction through Solscan.

### Supported Wallets

Wallet support is based on browser-detected Wallet Standard compatibility. Examples include:

- Phantom
- Solflare
- Backpack
- MetaMask with Solana support

Actual availability depends on the wallet installation, browser environment, and supported Wallet Standard features.

---

## 🏗️ Application Architecture

| Component | Responsibility |
|---|---|
| Wallet Connection | Detect and connect compatible Solana wallets. |
| Solana RPC | Retrieve mint information, token accounts, and transaction status. |
| Token Program Detection | Identify SPL Token or Token-2022 ownership of the mint. |
| Balance Reader | Read the user's available token account balance. |
| Burn Instruction | Construct a real `burnChecked` instruction. |
| Transaction Signing | Request authorization directly from the user's wallet. |
| Transaction Verification | Provide a Solscan transaction link after confirmation. |

### Client-Side Architecture

Burn Machine does not require a proprietary backend to execute burns.

```text
User
  |
  v
Burn Machine Web Application
  |
  +---- Wallet Standard Connection
  |
  +---- Public Solana RPC
  |
  +---- Token / Token-2022 Program
  |
  +---- burnChecked Instruction
  |
  v
User Wallet Signs Transaction
  |
  v
Solana Mainnet
  |
  v
Confirmed Transaction
  |
  v
Solscan Verification
```

---

## 🛡️ Security & Transparency

Burn Machine is designed around direct wallet authorization and transparent on-chain execution.

- The application does not require users to deposit tokens into a project-controlled wallet.
- The application does not need access to private keys or seed phrases.
- Transaction signing takes place through the connected wallet.
- Token burning is executed through the relevant Solana token program.
- No custodial transaction processing is required.
- The configured mint and RPC endpoint can be inspected in the source code.

**Important:** Always verify the token mint, selected amount, token account, and transaction details before signing. A confirmed token burn is irreversible.

---

## 🚀 Getting Started

### Requirements

- Node.js
- npm, pnpm, or bun
- A compatible Solana wallet
- Solana Mainnet RPC access

### Installation

```bash
git clone <this-repository-url>
cd <repository-name>
npm install
```

### Run Development Server

```bash
npm run dev
```

The development application is available at:

`http://localhost:8080`

### Production Build

```bash
npm run build
```

---

## 🔧 Configuration

The token and RPC configuration is located in:

`src/lib/token.ts`

| Configuration | Description |
|---|---|
| `TOKEN_MINT` | Solana token mint address used by the application. |
| `SOLANA_RPC` | Solana RPC endpoint used for blockchain communication. |

The application can be adapted for another token by updating the mint and RPC configuration.

**Before using a different mint:** Verify its address and token program. Ensure the application correctly handles the token's decimals and associated token account.

---

## 💻 Technology Stack

| Technology | Purpose |
|---|---|
| TanStack Start | Application framework |
| React 19 | User interface |
| Vite 7 | Development and build tooling |
| TypeScript | Type-safe application logic |
| Tailwind CSS | Interface styling |
| `@solana/web3.js` | Solana blockchain communication |
| `@solana/spl-token` | SPL Token and Token-2022 instructions |
| `@solana/wallet-adapter-*` | Wallet integration |

---

## 🤝 Contributing

Burn Machine is an open-source project. Contributions, bug reports, improvements, and pull requests are welcome.

When contributing:

- Keep transaction execution non-custodial.
- Preserve direct wallet authorization.
- Do not introduce private-key collection or custodial functionality.
- Avoid unnecessary tracking and data collection.
- Maintain compatibility with supported Solana token programs.
- Test transaction construction and confirmation logic carefully.

---

## ⚠️ Disclaimer

Burn Machine is provided **as-is**, without warranties of any kind.

Token burning is permanent and irreversible. Burned tokens cannot be restored, recovered, or transferred back into circulation through this application.

Users are solely responsible for verifying the mint address, token account, burn amount, transaction details, and wallet authorization before proceeding.

This software does not guarantee token price changes, market performance, or any particular economic outcome.

---

## 📜 License

This project is licensed under the **MIT License**.

See [`LICENSE`](./LICENSE) for details.

---

<p align="center">
  **BURN MACHINE**
</p>

<p align="center">
  Built for transparent, non-custodial, on-chain token burning on Solana.
</p>

<p align="center">
  Open Source • Solana • SPL Token • Token-2022
</p>
