import { useEffect, useState } from 'react'
import { ThemeToggle } from '../components/ThemeToggle'

const links = [
  { href: '#stack', label: 'Stack' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#cv', label: 'CV' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-10 border-b bg-bg transition-colors ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" lang="tr" className="hidden font-semibold sm:block">
          Çağrı Taşöz
        </a>
        <nav aria-label="Main" className="-ml-3 flex grow items-center sm:ml-0 sm:grow-0">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-[0.95rem] text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <div className="-mr-3 ml-auto sm:ml-3">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  )
}
