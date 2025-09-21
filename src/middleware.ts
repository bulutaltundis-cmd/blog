
import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const authCookie = req.cookies.get('auth');

  if (req.nextUrl.pathname.startsWith('/admin')) {
    if (!authCookie || authCookie.value !== 'true') {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return NextResponse.next();
}
