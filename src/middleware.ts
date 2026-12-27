import { NextResponse, type NextRequest } from 'next/server'
import { isAktif } from '@/config/features'

// Halaman yang dimatikan diarahkan ke beranda (sementara, bukan permanen)
export function middleware(request: NextRequest) {
  if (isAktif(request.nextUrl.pathname)) return NextResponse.next()
  return NextResponse.redirect(new URL('/', request.url), 307)
}

export const config = {
  matcher: ['/explore/:path*', '/stories/:path*', '/food/:path*', '/itinerary/:path*', '/jurnal-kkn/:path*'],
}
