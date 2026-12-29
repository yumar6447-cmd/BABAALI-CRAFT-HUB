import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { PaystackAdapter } from "@/lib/payment-adapter";

const initSchema = z.object({
  reference: z.string().min(6).max(80),
  email: z.string().email(),
  amountMinor: z.number().int().positive(),
  currencyCode: z.enum(["NGN", "USD", "GBP", "EUR", "SAR"]).default("NGN"),
  purpose: z.enum([
    "course_registration",
    "course_subscription",
    "product_order",
    "custom_printing",
    "freelancer_service",
    "membership",
    "advertisement",
  ]),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = initSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payment initialization payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // NOTE: In production with Supabase connected, ALWAYS read authoritative
    // amountMinor & currencyCode from PostgreSQL (never trust client amount).
    const adapter = new PaystackAdapter();
    const result = await adapter.initialize(parsed.data);

    return NextResponse.json(result, {
      status: result.status === "ready" ? 200 : 503,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Payment initialization error" },
      { status: 500 }
    );
  }
}
