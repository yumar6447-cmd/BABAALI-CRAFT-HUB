import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "babaali-crafthub-web",
    supabaseConfigured: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ),
    paystackConfigured: Boolean(
      process.env.PAYSTACK_SECRET_KEY &&
        !process.env.PAYSTACK_SECRET_KEY.includes("YOUR_PAYSTACK_SECRET_KEY")
    ),
    commissionBps: Number(process.env.BCH_DEFAULT_COMMISSION_BPS ?? 500),
    timestamp: new Date().toISOString(),
  });
}
