import { siGithub } from 'simple-icons'
import { profile } from '../data/content'
import { linkedinPath } from '../data/extraLogos'

const links = [
  { label: 'GitHub', href: profile.github, viewBox: '0 0 24 24', path: siGithub.path },
  { label: 'LinkedIn', href: profile.linkedin, viewBox: '0 0 128 128', path: linkedinPath },
]

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 py-1 font-medium text-sea underline-offset-4 hover:underline"
          >
            <svg
              viewBox={link.viewBox}
              className="size-[1.1em]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={link.path} />
            </svg>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
