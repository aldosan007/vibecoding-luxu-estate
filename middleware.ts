import { NextRequest, NextResponse } from 'next/server';
import { locales } from './i18n/config';

export function middleware(request: NextRequest) {
  // Cookie-only locale strategy: no URL prefix routing.
  // The locale is read server-side from the NEXT_LOCALE cookie in i18n/request.ts.
  // This middleware simply passes through all requests unchanged.
  const response = NextResponse.next();

  // If the request carries a NEXT_LOCALE cookie not in our supported list, reset it.
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (cookieLocale && !(locales as readonly string[]).includes(cookieLocale)) {
    response.cookies.set('NEXT_LOCALE', 'en', { path: '/', maxAge: 31536000, sameSite: 'lax' });
  }

  return response;
}

export const config = {
  matcher: [
    // Match all paths except static files and API routes
    '/((?!_next|_vercel|api|favicon.ico|.*\\..*).*)',
  ],
};
