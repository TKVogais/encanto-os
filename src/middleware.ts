import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// 🔹 Rotas e permissões configuradas
const pathnames: RouteConfig[] = [
  { pathname: "/cadastros/usuarios", permissoes: ["admin", "ADMIN"] },
  { pathname: "/home", permissoes: [] },
  { pathname: "/signin", permissoes: [] },
  { pathname: "/cadastros/pessoas", permissoes: ["usuario"] },
  { pathname: "/cadastros/lotes", permissoes: ["editar_projetos"] },
  { pathname: "/cadastros/mediasareas", permissoes: ["gerenciar_medias"] },
  { pathname: "/gerenciamento/cortecoracao", permissoes: ["admin", "ADMIN"] },
  { pathname: "/gerenciamento/colheitas", permissoes: ["admin", "ADMIN"] },
  { pathname: "/dashboard/cortecoracao", permissoes: ["admin", "ADMIN"] }
]

type RouteConfig = { pathname: string; permissoes: string[] }
type Permissao = { idpermissao: number; permissao: string; descricao: string }
type UserData = { isAuthenticaded: boolean; permissoes: Permissao[] }

// 🔹 Verifica se o usuário tem acesso à rota
function hasAccess(pathname: string, userData: UserData | null, routes: RouteConfig[]): boolean {
  if (!userData || !userData.isAuthenticaded) return false

  const isAdmin = userData.permissoes.some(p => p.permissao.toLowerCase() === "admin")
  if (isAdmin) return true

  const route = routes.find(r => r.pathname === pathname)
  if (!route) return true
  if (route.permissoes.length === 0) return true

  return route.permissoes.some(required =>
    userData.permissoes.some(userPerm => userPerm.permissao === required)
  )
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('authToken')?.value
  const pathname = request.nextUrl.pathname


  if (pathname === "/") {
    return NextResponse.redirect(new URL('/home', request.url))
  }
  // 🔹 Ignora arquivos estáticos
  const ignoredPaths = ['/_next/', '/favicon.ico', '/images/']
  if (ignoredPaths.some(p => pathname.startsWith(p))) {
    return NextResponse.next()
  }

  let isAuth = false
  let userData: UserData | null = null
  const baseURL = process.env.NEXT_PUBLIC_BASE_URL_API ?? "http://localhost:4000"
  // 🔹 Valida token com backend
  console.log(baseURL)
  if (token) {
    try {
      const response = await fetch(`${baseURL}/auths/autenticate`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      if (response.ok) {
        userData = await response.json()
        isAuth = userData?.isAuthenticaded ?? false
      }
    } catch (err) {
      console.error('❌ Erro ao verificar token:', err)
    }
  }

  const isProtectedRoute = ['/home', '/cadastros', '/tasks'].some(route =>
    pathname.startsWith(route)
  )

  // ======================= LOG =======================
  console.log("=====================================================")
  console.log(`Userdata: ${JSON.stringify(userData)}`)
  console.log(`Pathname da Rota: ${pathname}`)
  console.log(`Usuario Autenticado: ${isAuth}`)
  console.log(`Rota Protegida: ${isProtectedRoute}`)
  if (isAuth && pathname !== '/home') {
    const allowed = hasAccess(pathname, userData, pathnames)
    console.log(`Rota com permissão restrita: ${allowed}`)
  } else {
    console.log(`Rota com permissão restrita: false`)
  }
  console.log("=====================================================")

  // 🔹 Redirecionamentos
  if (pathname === '/signin') {
    if (isAuth) return NextResponse.redirect(new URL('/home', request.url))
    return NextResponse.next()
  }

  if (isProtectedRoute && !isAuth) {
    return NextResponse.redirect(new URL('/signin', request.url))
  }

  if (isAuth && pathname !== '/home') {
    const allowed = hasAccess(pathname, userData, pathnames)
    if (!allowed) {
      return NextResponse.redirect(new URL('/home', request.url))
    }
  }

  // 🔹 Continua a request
  const res = NextResponse.next()
  if (userData) res.headers.set('x-user-permissions', JSON.stringify(userData.permissoes))
  return res
}

// 🔹 Configuração de rotas para middleware
export const config = {
  matcher: [
    '/',
    '/home',
    '/cadastros/:path*',
    '/signin',
    '/gerenciamento/:path*',
    '/dashboard/:path*'
  ],
}
