import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Public client-safe Supabase instance (RLS enforced).
 * Returns null until environment variables are configured.
 */
export function getSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  });
}

/**
 * Format integer minor units (e.g., 2500000 kobo) safely without floats.
 */
export function formatMinorCurrency(
  amountMinor: number,
  currencyCode: string = "NGN",
  minorUnits: number = 2
): string {
  if (amountMinor === 0) return "Free";
  const divisor = 10 ** minorUnits;
  const whole = Math.floor(amountMinor / divisor);
  const fraction = String(Math.abs(amountMinor % divisor)).padStart(minorUnits, "0");
  const symbolMap: Record<string, string> = {
    NGN: "₦",
    USD: "$",
    GBP: "£",
    EUR: "€",
    SAR: "﷼",
  };
  const symbol = symbolMap[currencyCode] ?? `${currencyCode} `;
  const formattedWhole = whole.toLocaleString("en-NG");
  return minorUnits > 0 && fraction !== "00"
    ? `${symbol}${formattedWhole}.${fraction}`
    : `${symbol}${formattedWhole}`;
}
