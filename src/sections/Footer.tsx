import { Reveal } from '../components/Reveal'
import { SocialLinks } from '../components/SocialLinks'
import { profile } from '../data/content'

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line">
      <Reveal className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 className="text-2xl sm:text-3xl">Get in touch</h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-3 mb-6 inline-block text-xl font-medium text-sea underline decoration-2 underline-offset-8 transition-colors hover:text-ink sm:text-2xl"
        >
          {profile.email}
        </a>
        <SocialLinks />
      </Reveal>
    </footer>
  )
}
