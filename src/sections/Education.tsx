import { Reveal } from '../components/Reveal'
import { education } from '../data/content'

const { range, items, languages } = education
const span = range.end - range.start
const toPercent = (amount: number) => `${(amount / span) * 100}%`
const years = Array.from({ length: span }, (_, i) => range.start + i)

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <h2 className="text-4xl sm:text-5xl">Education</h2>
      </Reveal>

      <Reveal className="mt-10">
        <div aria-hidden="true">
          <div className="relative h-11 overflow-hidden rounded-lg bg-line/50">
            {items.map((item) => (
              <div
                key={item.title}
                className={`grow-x absolute inset-y-0 ${item.highlight ? 'bg-mandarin' : 'bg-sea'}`}
                style={{
                  left: toPercent(item.start - range.start),
                  width: toPercent(item.end - item.start),
                }}
              />
            ))}
          </div>
          <div className="mt-2 flex text-sm text-muted tabular-nums">
            {years.map((year) => (
              <span key={year} className="flex-1">
                {year}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {items.map((item) => (
            <div key={item.title}>
              <p className="flex items-center gap-2.5 text-muted">
                <span
                  className={`size-3 rounded-sm ${item.highlight ? 'bg-mandarin' : 'bg-sea'}`}
                  aria-hidden="true"
                />
                {item.dates}
              </p>
              <h3 className="mt-2 text-xl">{item.title}</h3>
              <p className="mt-2">{item.school}</p>
              <p className="text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-12 border-t border-line pt-8">
        <h3 className="text-xl">Languages</h3>
        <dl className="mt-4 flex flex-wrap gap-x-12 gap-y-3">
          {languages.map((language) => (
            <div key={language.name} className="flex gap-2.5 text-lg">
              <dt className="font-medium">{language.name}</dt>
              <dd className="text-muted">{language.level}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
