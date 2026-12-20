"use client";
import { currencyNames, formatMoney, useCurrency } from "@/lib/currency";

/* A USD price shown in the visitor's currency. The server (and search engines) always get USD. */
export default function Price({ usd, from = false }: { usd: number; from?: boolean }) {
  const code = useCurrency();
  return <>{from ? "From " : ""}{formatMoney(usd, code)}</>;
}

/** One line saying which currency the prices are in. */
export function CurrencyNote({ className }: { className?: string }) {
  const code = useCurrency();
  return <p className={className}>{code === "USD"
    ? "Prices in US dollars."
    : `Prices shown in ${currencyNames[code]}, converted from US dollars at an approximate rate. Your quote confirms the exact amount.`} Local pricing available for Malaysia &amp; Pakistan.</p>;
}
