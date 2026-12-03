import type { ComponentProps } from 'react'

const styles = {
  primary: 'bg-ink text-bg border-ink hover:opacity-85',
  secondary: 'border-muted/50 hover:border-ink',
}

type Props = ComponentProps<'a'> & { variant?: keyof typeof styles }

/** A link that looks like a button. Accepts everything a normal <a> does. */
export function ButtonLink({ variant = 'primary', ...props }: Props) {
  return (
    <a
      className={`rounded-full border px-6 py-3 font-semibold transition ${styles[variant]}`}
      {...props}
    />
  )
}
