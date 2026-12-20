"use client";
import { useSyncExternalStore } from "react";

/*
 * Prices are set in USD and shown in the visitor's currency, detected from the device's time zone
 * (no network request, no permission prompt). The server and search engines always see USD.
 * Rates are approximate and updated by hand; AED, SAR and QAR are pegged to the dollar.
 */
export const RATES_UPDATED = "2026-12";
const rates: Record<string, number> = {
  USD: 1, GBP: 0.79, EUR: 0.92, MYR: 4.45, SGD: 1.35, AED: 3.6725, SAR: 3.75, QAR: 3.64,
  KWD: 0.307, PKR: 280, CAD: 1.38, AUD: 1.53, INR: 84,
};
const symbols: Record<string, string> = {
  USD: "$", GBP: "£", EUR: "€", MYR: "RM ", SGD: "S$", AED: "AED ", SAR: "SAR ", QAR: "QAR ",
  KWD: "KWD ", PKR: "Rs ", CAD: "CA$", AUD: "A$", INR: "₹",
};
export const currencyNames: Record<string, string> = {
  USD: "US dollars", GBP: "pounds", EUR: "euros", MYR: "ringgit", SGD: "Singapore dollars", AED: "dirhams",
  SAR: "riyals", QAR: "riyals", KWD: "dinars", PKR: "rupees", CAD: "Canadian dollars", AUD: "Australian dollars", INR: "rupees",
};

const euroZones = ["Paris", "Berlin", "Madrid", "Rome", "Amsterdam", "Brussels", "Vienna", "Dublin", "Lisbon", "Helsinki", "Athens", "Luxembourg", "Monaco", "Malta", "Bratislava", "Ljubljana", "Tallinn", "Riga", "Vilnius", "Zagreb", "Nicosia"];
const canadaZones = ["Toronto", "Vancouver", "Edmonton", "Winnipeg", "Halifax", "Regina", "St_Johns", "Montreal", "Moncton"];
const byZone: Record<string, string> = {
  "Asia/Kuala_Lumpur": "MYR", "Asia/Kuching": "MYR", "Asia/Singapore": "SGD", "Asia/Dubai": "AED", "Asia/Riyadh": "SAR",
  "Asia/Qatar": "QAR", "Asia/Kuwait": "KWD", "Asia/Karachi": "PKR", "Europe/London": "GBP", "Europe/Belfast": "GBP",
  "Asia/Kolkata": "INR", "Asia/Calcutta": "INR",
  ...Object.fromEntries(euroZones.map((city) => [`Europe/${city}`, "EUR"])),
  ...Object.fromEntries(canadaZones.map((city) => [`America/${city}`, "CAD"])),
};
const byRegion: Record<string, string> = {
  US: "USD", GB: "GBP", MY: "MYR", SG: "SGD", AE: "AED", SA: "SAR", QA: "QAR", KW: "KWD", PK: "PKR", CA: "CAD", AU: "AUD", IN: "INR",
  FR: "EUR", DE: "EUR", ES: "EUR", IT: "EUR", NL: "EUR", BE: "EUR", AT: "EUR", IE: "EUR", PT: "EUR", FI: "EUR", GR: "EUR",
};

let detected: string | null = null;
function detect() {
  if (detected) return detected;
  let code = "USD";
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    if (byZone[zone]) code = byZone[zone];
    else if (zone.startsWith("Australia/")) code = "AUD";
    else if (!zone.startsWith("America/")) {
      // Unknown zone: fall back to the region in the browser language (en-GB → GBP).
      const region = navigator.languages?.map((lang) => lang.split("-")[1]?.toUpperCase()).find((r) => r && byRegion[r]);
      if (region) code = byRegion[region];
    }
  } catch { /* keep USD */ }
  detected = code;
  return code;
}
const subscribe = () => () => {};
/** The visitor's currency on the client; USD during server rendering and hydration. */
export const useCurrency = () => useSyncExternalStore(subscribe, detect, () => "USD");

/** Converted and rounded to a clean figure: 1,759.84 → 1,760; 111,720 → 111,700. */
export function formatMoney(usd: number, code: string) {
  const raw = usd * (rates[code] ?? 1);
  const step = code === "USD" ? 1 : raw < 100 ? 1 : raw < 1000 ? 5 : raw < 10000 ? 10 : 100;
  const value = Math.round(raw / step) * step;
  return `${symbols[code] ?? "$"}${value.toLocaleString("en-US")}`;
}
