import "@/lib/buffer-polyfill";
import { useCallback, useEffect, useMemo, useState } from "react";

import { ConnectionProvider, WalletProvider, useConnection, useWallet } from "@solana/wallet-adapter-react";
import { WalletModalProvider, WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { PublicKey, Transaction } from "@solana/web3.js";
import {
  TOKEN_PROGRAM_ID,
  TOKEN_2022_PROGRAM_ID,
  getAssociatedTokenAddress,
  getAccount,
  getMint,
  createBurnCheckedInstruction,
} from "@solana/spl-token";
import "@solana/wallet-adapter-react-ui/styles.css";
import { TOKEN_MINT, SOLANA_RPC, formatAmount, parseAmount } from "@/lib/token";

const MINT = new PublicKey(TOKEN_MINT);

type Status =
  | { kind: "idle" }
  | { kind: "working"; msg: string }
  | { kind: "error"; msg: string }
  | { kind: "done"; sig: string };

function BurnCard() {
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();

  const [decimals, setDecimals] = useState(6);
  const [programId, setProgramId] = useState<PublicKey>(TOKEN_PROGRAM_ID);
  const [balance, setBalance] = useState<bigint | null>(null);
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const refresh = useCallback(async () => {
    if (!publicKey) {
      setBalance(null);
      return;
    }
    try {
      let pid = TOKEN_PROGRAM_ID;
      let mintInfo;
      try {
        mintInfo = await getMint(connection, MINT, undefined, TOKEN_PROGRAM_ID);
      } catch {
        pid = TOKEN_2022_PROGRAM_ID;
        mintInfo = await getMint(connection, MINT, undefined, TOKEN_2022_PROGRAM_ID);
      }
      setProgramId(pid);
      setDecimals(mintInfo.decimals);

      const ata = await getAssociatedTokenAddress(MINT, publicKey, false, pid);
      try {
        const acc = await getAccount(connection, ata, undefined, pid);
        setBalance(acc.amount);
      } catch {
        setBalance(0n);
      }
    } catch (e) {
      setStatus({ kind: "error", msg: (e as Error).message });
    }
  }, [connection, publicKey]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const burn = useCallback(async () => {
    if (!publicKey) return;
    try {
      const raw = parseAmount(amount, decimals);
      if (raw <= 0n) throw new Error("Enter an amount greater than zero");
      if (balance !== null && raw > balance) throw new Error("Amount exceeds your balance");

      setStatus({ kind: "working", msg: "Awaiting wallet approval…" });
      const ata = await getAssociatedTokenAddress(MINT, publicKey, false, programId);
      const tx = new Transaction().add(
        createBurnCheckedInstruction(ata, MINT, publicKey, raw, decimals, [], programId),
      );
      const sig = await sendTransaction(tx, connection);
      setStatus({ kind: "working", msg: "Confirming on-chain…" });
      const bh = await connection.getLatestBlockhash();
      await connection.confirmTransaction({ signature: sig, ...bh }, "confirmed");
      setStatus({ kind: "done", sig });
      setAmount("");
      void refresh();
    } catch (e) {
      setStatus({ kind: "error", msg: (e as Error).message });
    }
  }, [amount, balance, connection, decimals, programId, publicKey, refresh, sendTransaction]);

  const pretty = balance === null ? "—" : formatAmount(balance, decimals);

  return (
    <div className="w-full max-w-lg rounded-3xl border border-border bg-card/80 p-8 shadow-ember backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Token</p>
          <p className="mt-1 font-mono text-sm break-all text-foreground">{TOKEN_MINT}</p>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <WalletMultiButton />
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-background/60 p-5">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Your balance</p>
        <p className="mt-1 text-3xl font-bold text-primary">{pretty}</p>
      </div>

      <label className="mt-6 block text-xs uppercase tracking-[0.2em] text-muted-foreground" htmlFor="amt">
        Amount to burn
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="amt"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.0"
          className="flex-1 rounded-xl border border-input bg-background px-4 py-3 text-lg text-foreground outline-none focus:border-primary"
        />
        <button
          type="button"
          onClick={() => balance !== null && setAmount(formatAmount(balance, decimals).replace(/,/g, ""))}
          className="rounded-xl border border-border px-4 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          MAX
        </button>
      </div>

      <button
        type="button"
        disabled={!publicKey || status.kind === "working"}
        onClick={burn}
        className="mt-6 w-full rounded-xl bg-primary px-6 py-4 text-base font-bold uppercase tracking-widest text-primary-foreground shadow-ember transition-transform enabled:hover:scale-[1.02] disabled:opacity-40"
      >
        {publicKey ? (status.kind === "working" ? "Burning…" : "Burn tokens") : "Connect wallet"}
      </button>

      {status.kind === "error" && (
        <p className="mt-4 text-sm text-destructive">{status.msg}</p>
      )}
      {status.kind === "working" && (
        <p className="mt-4 text-sm text-muted-foreground">{status.msg}</p>
      )}
      {status.kind === "done" && (
        <a
          className="mt-4 block text-sm text-primary underline"
          href={`https://solscan.io/tx/${status.sig}`}
          target="_blank"
          rel="noreferrer"
        >
          Burned. View transaction on Solscan
        </a>
      )}

      <p className="mt-6 text-center text-xs text-muted-foreground">
        Burning is irreversible — tokens are permanently removed from supply.
      </p>
    </div>
  );
}

export default function BurnApp() {
  const wallets = useMemo(() => [], []);
  return (
    <ConnectionProvider endpoint={SOLANA_RPC}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <BurnCard />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}
