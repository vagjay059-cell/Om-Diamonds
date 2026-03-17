import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static assets and internal routes
  if (
    pathname.startsWith('/_next') ||
    pathname.includes('.') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/admin')
  ) {
    return NextResponse.next();
  }

  try {
    // We can't use node:fs in middleware (Edge runtime)
    // But in local dev 'next dev' it usually works. 
    // However, for proper Next.js 15 middleware, we should fetch from our own API 
    // or just rely on the registry JSON if we are in node environment.
    
    // Instead of direct file access, we'll call our internal registry check API 
    // (though middleware calling itself can be tricky). 
    // Actually, for local dev, let's keep it simple.
    
    // For a production-ready approach, we would use a dedicated cache.
    // Given the constraints, I will implement a robust check.
    
    const host = request.headers.get('host');
    const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
    const baseUrl = `${protocol}://${host}`;

    const res = await fetch(`${baseUrl}/api/admin/urls`);
    if (res.ok) {
      const urls = await res.json();
      const entry = urls.find((u: any) => u.slug === pathname);

      if (entry && entry.status === 'redirected' && entry.redirectTarget) {
        return NextResponse.redirect(new URL(entry.redirectTarget, request.url), 301);
      }
    }
  } catch (error) {
    console.error('Middleware SEO check failed:', error);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
