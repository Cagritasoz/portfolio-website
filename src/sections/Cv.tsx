import { ButtonLink } from '../components/ButtonLink'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/content'

export function Cv() {
  return (
    <section id="cv" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <h2 className="text-4xl sm:text-5xl">CV</h2>
          <p className="mt-4 max-w-[38ch] text-lg text-muted">
            One page. Read it here, open the PDF, or save a copy.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={profile.cv} target="_blank" rel="noreferrer">
              Open PDF
            </ButtonLink>
            <ButtonLink href={profile.cv} download variant="secondary">
              Download
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal className="md:col-span-7" delay={100}>
          <a
            href={profile.cv}
            target="_blank"
            rel="noreferrer"
            className="block overflow-hidden rounded-lg border border-line bg-white transition-transform duration-300 hover:-translate-y-1"
          >
            <img
              src={profile.cvPreview}
              width={1190}
              height={1683}
              loading="lazy"
              alt="Çağrı Taşöz’s CV. Opens the PDF in a new tab."
              className="h-auto w-full"
            />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
