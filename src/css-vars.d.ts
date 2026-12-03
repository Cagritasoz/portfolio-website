import 'react'

// Lets us write custom CSS properties such as style={{ '--delay': '80ms' }}.
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined
  }
}
