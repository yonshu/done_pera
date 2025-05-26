// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from '@/auth';

export async function middleware(request: NextRequest) {
  const session = await auth();
  const path = request.nextUrl.pathname;

  // Giriş yapmamış kullanıcıyı /sign-in'e yönlendir (kök dizin ve /home için)
  if (!session && (path === '/' || path === '/home')) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  // Giriş yapmış kullanıcıyı /home'e yönlendir (kök dizinde ise)
  if (session && path === '/') {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/home', '/sign-in'],
};