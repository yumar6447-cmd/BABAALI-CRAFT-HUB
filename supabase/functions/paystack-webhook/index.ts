// ============================================================
// BabaAli CraftHub (BCH) — Paystack Webhook Edge Function
// Verifies HMAC-SHA512 signature, enforces idempotency,
// double-checks with Paystack Verify API before crediting.
// ============================================================
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const encoder = new TextEncoder();

async function verifyHmacSha512(secret: string, body: string, signature: string): Promise<boolean> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, encoder.encode(body));
  const computedHex = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  if (computedHex.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < computedHex.length; i++) {
    diff |= computedHex.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  return diff === 0;
}

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405 });
  }

  const webhookSecret = Deno.env.get("PAYSTACK_SECRET_KEY") ?? "";
  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  const signature = req.headers.get("x-paystack-signature") ?? "";

  if (!webhookSecret || !supabaseUrl || !serviceKey) {
    return new Response(JSON.stringify({ error: "Server misconfigured" }), { status: 500 });
  }

  const rawBody = await req.text();
  const isValid = await verifyHmacSha512(webhookSecret, rawBody, signature);
  if (!isValid) {
    return new Response(JSON.stringify({ error: "Invalid signature" }), { status: 401 });
  }

  const event = JSON.parse(rawBody);
  const eventId = String(event?.data?.id ?? event?.data?.reference ?? "");
  const reference = String(event?.data?.reference ?? "");
  if (!eventId || !reference) {
    return new Response(JSON.stringify({ error: "Missing event identifier" }), { status: 400 });
  }

  const hashBuf = await crypto.subtle.digest("SHA-256", encoder.encode(rawBody));
  const payloadHash = Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  const supabase = createClient(supabaseUrl, serviceKey);

  // Idempotency guard: duplicate webhook returns 200 without re-crediting
  const { error: dupError } = await supabase.from("webhook_events").insert({
    provider: "paystack",
    event_id: eventId,
    event_type: String(event?.event ?? "unknown"),
    signature_ok: true,
    payload_hash: payloadHash,
  });

  if (dupError?.code === "23505") {
    return new Response(JSON.stringify({ ok: true, duplicate: true }), { status: 200 });
  }
  if (dupError) {
    return new Response(JSON.stringify({ error: "Failed to record event" }), { status: 500 });
  }

  if (event?.event === "charge.success") {
    // Authoritative server-to-server verification against Paystack
    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${webhookSecret}` } }
    );
    const verifyJson = await verifyRes.json();
    const verified = verifyJson?.status === true && verifyJson?.data?.status === "success";

    if (verified) {
      const { data: payment } = await supabase
        .from("payments")
        .select("id, amount_minor, currency_code, status")
        .eq("reference", reference)
        .maybeSingle();

      if (
        payment &&
        payment.status !== "succeeded" &&
        Number(verifyJson.data.amount) === Number(payment.amount_minor) &&
        String(verifyJson.data.currency).toUpperCase() === payment.currency_code
      ) {
        await supabase
          .from("payments")
          .update({
            status: "succeeded",
            provider_txn_id: String(verifyJson.data.id),
            verified_at: new Date().toISOString(),
          })
          .eq("id", payment.id);
      }
    }
  }

  await supabase
    .from("webhook_events")
    .update({ processed_at: new Date().toISOString() })
    .eq("provider", "paystack")
    .eq("event_id", eventId);

  return new Response(JSON.stringify({ ok: true }), { status: 200 });
});
