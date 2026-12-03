import { ButtonLink } from '../components/ButtonLink'
import { Name } from '../components/Name'
import { SocialLinks } from '../components/SocialLinks'
import { profile } from '../data/content'

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl scroll-mt-20 flex-col justify-center px-5 pt-6 pb-20 sm:px-8"
    >
      <Name />

      <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p
            className="hero-in text-lg font-medium text-mandarin-text"
            style={{ '--delay': '700ms' }}
          >
            {profile.role}
          </p>
          <p
            className="hero-in mt-3 max-w-[34ch] text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
            style={{ '--delay': '800ms' }}
          >
            {profile.headline}
          </p>
          <p
            className="hero-in mt-5 max-w-[58ch] text-lg text-muted"
            style={{ '--delay': '900ms' }}
          >
            {profile.summary}
          </p>
        </div>

        <div
          className="hero-in flex flex-col gap-5 lg:col-span-4 lg:items-end"
          style={{ '--delay': '1000ms' }}
        >
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#cv">View CV</ButtonLink>
            <ButtonLink href="#projects" variant="secondary">
              Projects
            </ButtonLink>
          </div>
          <SocialLinks />
        </div>
      </div>
    </section>
  )
}
