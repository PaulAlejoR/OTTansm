import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const defaultLocale = 'es';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Si la ruta empieza con /es, redirige a la misma ruta sin /es
  if (pathname.startsWith('/es')) {
    const newPathname = pathname.replace('/es', '') || '/';
    return NextResponse.redirect(new URL(newPathname, request.url));
  }

  // Para todas las demás rutas, reescribe internamente a /es
  // excepto para archivos estáticos y rutas de API
  const isApiRoute = pathname.startsWith('/api');
  const isStaticFile = pathname.includes('.');
  const isNextInternalRoute = pathname.startsWith('/_next');

  if (!isApiRoute && !isStaticFile && !isNextInternalRoute) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Aplica el proxy a todas las rutas excepto archivos estáticos
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*|api).*)',
  ],
};
