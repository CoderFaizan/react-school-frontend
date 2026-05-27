export function isNavActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function hasActiveChild(pathname: string, children?: { href?: string }[]) {
  return children?.some((child) => child.href && isNavActive(pathname, child.href)) ?? false
}
