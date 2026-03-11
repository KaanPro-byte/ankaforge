import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// ============================================================================
// ANKAFORGE — SINIR MUHAFIZI (Middleware)
// SRS 3.3: /admin rotaları yalnızca role='superadmin' kullanıcılar erişebilir.
// Giriş yapmamış veya yetkisiz kullanıcı → anında / redirect
// ============================================================================

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Sadece /admin rotalarını koru
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  // ─── SUPABASE SESSION KONTROLÜ ──────────────────────────────────────────

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });
          response = NextResponse.next({
            request: { headers: request.headers },
          });
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // Session al
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  // ─── GUARD 1: Giriş yapmamış kullanıcı ─────────────────────────────────
  if (authError || !user) {
    console.warn("[Middleware] ⛔ Unauthorized access to /admin — no session");
    const redirectUrl = new URL("/", request.url);
    redirectUrl.searchParams.set("auth_required", "true");
    return NextResponse.redirect(redirectUrl);
  }

  // ─── GUARD 2: Rol kontrolü — 'superadmin' değilse reddet ───────────────
  const { data: userData, error: dbError } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single();

  if (dbError || !userData || userData.role !== "superadmin") {
    console.warn(
      `[Middleware] ⛔ Forbidden — user ${user.id} role: ${userData?.role || "unknown"}`
    );
    const redirectUrl = new URL("/", request.url);
    redirectUrl.searchParams.set("forbidden", "true");
    return NextResponse.redirect(redirectUrl);
  }

  // ─── GUARD GEÇTİ — Erişim izni ─────────────────────────────────────────
  console.log(`[Middleware] ✅ Superadmin access: ${user.email} → ${pathname}`);
  return response;
}

// ─── MATCHER: Hangi rotalar middleware'den geçecek? ────────────────────────

export const config = {
  matcher: ["/admin/:path*"],
};
