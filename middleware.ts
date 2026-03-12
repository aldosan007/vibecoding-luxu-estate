import { NextRequest, NextResponse } from 'next/server';
import { locales } from './i18n/config';
import { createServerClient } from '@supabase/ssr';

export async function middleware(request: NextRequest) {
  // ─── Build a mutable response we can attach cookies to ───
  let response = NextResponse.next({ request });

  // ─── Supabase session refresh (required by @supabase/ssr) ────────────
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // ─── i18n cookie sanitisation ────────────────────────────────────────
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (cookieLocale && !(locales as readonly string[]).includes(cookieLocale)) {
    response.cookies.set('NEXT_LOCALE', 'en', {
      path: '/',
      maxAge: 31536000,
      sameSite: 'lax',
    });
  }

  // ─── Admin route guard ────────────────────────────────────────────────
  const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');
  if (isAdminRoute) {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      // Not logged in → redirect to login
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // Check role in user_roles table
    const { data: roleRow } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .single();

    if (!roleRow || roleRow.role !== 'admin') {
      // Logged in but not admin → redirect to home
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    // Match all paths except static files and API routes
    '/((?!_next|_vercel|api|favicon.ico|.*\\..*).*)',
  ],
};
