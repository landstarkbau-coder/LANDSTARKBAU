import NextAuth from 'next-auth'
import authConfig from './auth.config'
import createMiddleware from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n/request'
import { NextRequest, NextResponse } from 'next/server'

const { auth } = NextAuth(authConfig)

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
  localeDetection: false,
})

// Функція перевірки базового пароля для закриття сайту на час розробки
function checkBasicAuth(req: NextRequest): boolean {
  const basicAuth = req.headers.get('authorization')
  if (!basicAuth || !basicAuth.startsWith('Basic ')) {
    return false
  }

  try {
    const authValue = basicAuth.split(' ')[1]
    const [user, pwd] = atob(authValue).split(':')

    return (
      user === process.env.BASIC_AUTH_USER &&
      pwd === process.env.BASIC_AUTH_PASSWORD
    )
  } catch {
    return false
  }
}

export default async function proxy(req: NextRequest) {
  const { nextUrl } = req
  const isAdminRoute = nextUrl.pathname.startsWith('/admin')
  const isLoginPage = nextUrl.pathname === '/admin/login'

  // 1. Логіка для адмінки /admin/* (залишаємо без змін)
  if (isAdminRoute) {
    if (isLoginPage) {
      return NextResponse.next()
    }

    const session = await auth()
    if (!session) {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }
    return NextResponse.next()
  }

  // 2. Тимчасовий захист публічного сайту паролем
  // Перевіряємо, чи задані змінні в .env (зручно, щоб вимкнути захист без зміни коду)
  if (process.env.BASIC_AUTH_USER && process.env.BASIC_AUTH_PASSWORD) {
    if (!checkBasicAuth(req)) {
      return new NextResponse('Site is under maintenance', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="Restricted Area"',
        },
      })
    }
  }

  // 3. Локалізація для публічного сайту
  return intlMiddleware(req)
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|_next/data|.*\\..*).*)'],
}
