export const TOKEN_MINT = "9RwukCBfqoXb4XaqDvchKs8LhSmbbdcVik1S9h47pump";

export const SOLANA_RPC =
  "https://solana-rpc.publicnode.com";

export function formatAmount(raw: bigint, decimals: number) {
  const s = raw.toString().padStart(decimals + 1, "0");
  const whole = s.slice(0, s.length - decimals);
  const frac = decimals ? s.slice(s.length - decimals).replace(/0+$/, "") : "";
  return frac ? `${Number(whole).toLocaleString()}.${frac}` : Number(whole).toLocaleString();
}

export function parseAmount(input: string, decimals: number): bigint {
  const clean = input.trim().replace(/,/g, "");
  if (!/^\d*\.?\d*$/.test(clean) || clean === "" || clean === ".") throw new Error("Invalid amount");
  const [w = "0", f = ""] = clean.split(".");
  if (f.length > decimals) throw new Error(`Max ${decimals} decimals`);
  return BigInt(w + f.padEnd(decimals, "0"));
}
