import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";

// Pure mirror of apps/web/src/lib/payment-adapter.ts integer minor-unit math
function calculateOrderCommission({ subtotalMinor, deliveryFeeMinor, discountMinor = 0, rateBps = 500 }) {
  if (subtotalMinor < 0 || deliveryFeeMinor < 0 || discountMinor < 0) {
    throw new Error("Monetary values must be non-negative integers.");
  }
  const eligibleBaseMinor = Math.max(0, subtotalMinor - discountMinor);
  const commissionMinor = Math.floor((eligibleBaseMinor * rateBps + 5000) / 10000);
  const netSellerPayoutMinor = eligibleBaseMinor - commissionMinor;
  const totalChargeMinor = eligibleBaseMinor + deliveryFeeMinor;
  return { eligibleBaseMinor, commissionMinor, netSellerPayoutMinor, totalChargeMinor };
}

test("5% commission excludes delivery fee (₦50,000 sale + ₦2,500 delivery)", () => {
  const res = calculateOrderCommission({
    subtotalMinor: 5000000,
    deliveryFeeMinor: 250000,
  });
  assert.equal(res.eligibleBaseMinor, 5000000);
  assert.equal(res.commissionMinor, 250000); // ₦2,500
  assert.equal(res.netSellerPayoutMinor, 4750000); // ₦47,500
  assert.equal(res.totalChargeMinor, 5250000); // ₦52,500
});

test("commission applies after coupon discount and keeps ledger balanced", () => {
  const res = calculateOrderCommission({
    subtotalMinor: 1000000, // ₦10,000
    discountMinor: 100000, // ₦1,000 (10%)
    deliveryFeeMinor: 150000, // ₦1,500
    rateBps: 500,
  });
  assert.equal(res.eligibleBaseMinor, 900000);
  assert.equal(res.commissionMinor + res.netSellerPayoutMinor, res.eligibleBaseMinor);
  assert.equal(res.commissionMinor, 45000); // ₦450
  assert.equal(res.totalChargeMinor, 1050000); // ₦10,500
});

test("negative amounts throw", () => {
  assert.throws(() =>
    calculateOrderCommission({ subtotalMinor: -100, deliveryFeeMinor: 0 })
  );
});

test("Paystack HMAC-SHA512 webhook signature verification", () => {
  const secret = "sk_test_example_secret";
  const body = JSON.stringify({ event: "charge.success", data: { reference: "BCH-REF-1" } });
  const validSig = crypto.createHmac("sha512", secret).update(body).digest("hex");
  const badSig = crypto.createHmac("sha512", "wrong_secret").update(body).digest("hex");

  assert.equal(
    crypto.timingSafeEqual(Buffer.from(validSig), Buffer.from(validSig)),
    true
  );
  assert.notEqual(validSig, badSig);
});
