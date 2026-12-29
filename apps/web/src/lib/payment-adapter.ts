// ============================================================
// BabaAli CraftHub (BCH) — Payment Provider Adapter & Ledger Math
// Integer minor units ONLY (e.g., kobo for NGN). Never floats.
// ============================================================

export const DEFAULT_COMMISSION_BPS = 500; // 5% on eligible 3rd-party product sales, excl. delivery

export interface CommissionBreakdown {
  subtotalMinor: number;
  deliveryFeeMinor: number;
  discountMinor: number;
  eligibleBaseMinor: number; // subtotal - discount (excludes delivery fee!)
  rateBps: number;
  commissionMinor: number;
  netSellerPayoutMinor: number;
  totalChargeMinor: number;
  currencyCode: string;
}

/**
 * Pure integer minor-unit commission calculator.
 * Initial BCH rule: 5% (500 bps) on eligible 3rd-party product sales, excluding delivery fees.
 */
export function calculateOrderCommission(params: {
  subtotalMinor: number;
  deliveryFeeMinor: number;
  discountMinor?: number;
  rateBps?: number;
  currencyCode?: string;
}): CommissionBreakdown {
  const {
    subtotalMinor,
    deliveryFeeMinor,
    discountMinor = 0,
    rateBps = DEFAULT_COMMISSION_BPS,
    currencyCode = "NGN",
  } = params;

  if (subtotalMinor < 0 || deliveryFeeMinor < 0 || discountMinor < 0) {
    throw new Error("Monetary values must be non-negative integers.");
  }
  const eligibleBaseMinor = Math.max(0, subtotalMinor - discountMinor);
  // Integer rounding: half-up in basis points (10000 bps = 100%)
  const commissionMinor = Math.floor((eligibleBaseMinor * rateBps + 5000) / 10000);
  const netSellerPayoutMinor = eligibleBaseMinor - commissionMinor;
  const totalChargeMinor = eligibleBaseMinor + deliveryFeeMinor;

  return {
    subtotalMinor,
    deliveryFeeMinor,
    discountMinor,
    eligibleBaseMinor,
    rateBps,
    commissionMinor,
    netSellerPayoutMinor,
    totalChargeMinor,
    currencyCode,
  };
}

export interface PaymentInitRequest {
  reference: string;
  email: string;
  amountMinor: number;
  currencyCode: string;
  purpose:
    | "course_registration"
    | "course_subscription"
    | "product_order"
    | "custom_printing"
    | "freelancer_service"
    | "membership"
    | "advertisement";
  metadata?: Record<string, string | number | boolean>;
}

export interface PaymentInitResult {
  provider: string;
  status: "ready" | "requires_configuration";
  authorizationUrl?: string;
  accessCode?: string;
  reference: string;
  message: string;
}

export interface PaymentProvider {
  name: string;
  initialize(req: PaymentInitRequest): Promise<PaymentInitResult>;
}

/**
 * Paystack server-side adapter.
 * Uses PAYSTACK_SECRET_KEY strictly on the server (never exposed to browser code).
 */
export class PaystackAdapter implements PaymentProvider {
  name = "paystack";

  async initialize(req: PaymentInitRequest): Promise<PaymentInitResult> {
    const secretKey = process.env.PAYSTACK_SECRET_KEY;
    if (!secretKey || secretKey.includes("YOUR_PAYSTACK_SECRET_KEY")) {
      return {
        provider: this.name,
        status: "requires_configuration",
        reference: req.reference,
        message:
          "Paystack test secret key is not configured yet. Add PAYSTACK_SECRET_KEY=sk_test_... to .env.local to enable sandbox checkout.",
      };
    }

    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: req.email,
        amount: req.amountMinor,
        currency: req.currencyCode,
        reference: req.reference,
        metadata: { ...req.metadata, purpose: req.purpose },
      }),
    });

    const data = await res.json();
    if (!res.ok || !data?.status) {
      throw new Error(data?.message ?? "Failed to initialize Paystack transaction");
    }

    return {
      provider: this.name,
      status: "ready",
      authorizationUrl: data.data.authorization_url,
      accessCode: data.data.access_code,
      reference: req.reference,
      message: "Paystack transaction initialized.",
    };
  }
}
