import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { getStoreLink } from '../shared'

/**
 * Smart download link, for QR codes and messages: phones go straight to their store, everything
 * else (desktop, or a platform whose listing is not public yet) lands on the app page.
 */
export function GET(request: NextRequest) {
  const destination =
    getStoreLink(request.headers.get('user-agent')) ??
    new URL('/2-player-games', request.url)
  const response = NextResponse.redirect(destination, 307)

  response.headers.set('Cache-Control', 'private, no-store')
  response.headers.append('Vary', 'User-Agent')

  return response
}
