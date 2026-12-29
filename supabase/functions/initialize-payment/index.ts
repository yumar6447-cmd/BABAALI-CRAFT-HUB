// ============================================================
// BabaAli CraftHub (BCH) — Initialize Payment Edge Function
// Reads authoritative amount from PostgreSQL (never trusts client).
// ============================================================
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405 });
  }

  // Scaffold ready for Step 5 Paystack sandbox wiring
  return new Response(
    JSON.stringify({
      ok: false,
      status: "scaffolded",
      message: "Connect PAYSTACK_SECRET_KEY (test mode) and SUPABASE_SERVICE_ROLE_KEY to enable live sandbox initialization.",
    }),
    { status: 501, headers: { "Content-Type": "application/json" } }
  );
});
