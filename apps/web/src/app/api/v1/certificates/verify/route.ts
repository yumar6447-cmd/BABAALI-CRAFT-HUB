import { NextRequest, NextResponse } from "next/server";
import { SAMPLE_CERTIFICATES } from "@/lib/sample-data";
import { createClient } from "@supabase/supabase-js";

export async function GET(req: NextRequest) {
  const code = (req.nextUrl.searchParams.get("code") ?? "").trim().toUpperCase();
  if (!code || code.length < 4) {
    return NextResponse.json({ found: false, error: "Please provide a valid certificate code." }, { status: 400 });
  }

  // Real Supabase lookup when configured
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && anon) {
    const supabase = createClient(url, anon);
    const { data } = await supabase
      .from("certificates")
      .select("verification_code, issued_at, revoked_at, course:courses(title), student:profiles(full_name)")
      .eq("verification_code", code)
      .maybeSingle();

    if (data && !data.revoked_at) {
      return NextResponse.json({
        found: true,
        source: "supabase",
        certificate: {
          code: data.verification_code,
          issuedDate: data.issued_at,
          courseTitle: (data.course as unknown as { title?: string })?.title ?? "BCH Course",
          studentName: (data.student as unknown as { full_name?: string })?.full_name ?? "Verified Graduate",
          status: "valid",
        },
      });
    }
    return NextResponse.json({ found: false, source: "supabase" }, { status: 404 });
  }

  // Dev preview fallback using clearly labelled sample certificate
  const sample = SAMPLE_CERTIFICATES.find((c) => c.code === code);
  if (sample) {
    return NextResponse.json({ found: true, source: "sample_preview", certificate: sample });
  }
  return NextResponse.json({ found: false, source: "sample_preview" }, { status: 404 });
}
