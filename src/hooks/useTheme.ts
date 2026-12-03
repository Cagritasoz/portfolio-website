import { useState } from 'react'

type Theme = 'light' | 'dark'

/** Reads the theme set in index.html and lets you switch it. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'

    const apply = () => {
      document.documentElement.dataset.theme = next
    }

    // Crossfade between themes where the browser supports it.
    if (document.startViewTransition) document.startViewTransition(apply)
    else apply()

    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked. The toggle still works for this visit.
    }
  }

  return { theme, toggle }
}
