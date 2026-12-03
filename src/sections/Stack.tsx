import { Reveal } from '../components/Reveal'
import { concepts, stack, type Tech } from '../data/stack'

function TechTile({ tech }: { tech: Tech }) {
  return (
    <div
      className="tech flex items-center gap-3.5"
      style={{ '--brand': tech.color, '--brand-dark': tech.colorDark }}
    >
      <span className="tech-icon grid size-14 shrink-0 place-items-center rounded-2xl">
        {tech.path ? (
          <svg
            viewBox={tech.viewBox ?? '0 0 24 24'}
            className="size-8"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={tech.path} />
          </svg>
        ) : (
          <span className="text-[0.95rem] font-bold" aria-hidden="true">
            {tech.text}
          </span>
        )}
      </span>
      <span className="leading-snug font-medium">{tech.name}</span>
    </div>
  )
}

export function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <h2 className="text-4xl sm:text-5xl">Stack</h2>
      </Reveal>

      <div className="mt-10">
        {stack.map((group) => (
          <div key={group.title} className="grid gap-5 border-t border-line py-8 md:grid-cols-12">
            <h3 className="text-lg md:col-span-3 md:pt-3.5">{group.title}</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 md:col-span-9 lg:grid-cols-4">
              {group.items.map((tech, i) => (
                <li key={tech.name}>
                  <Reveal delay={i * 50}>
                    <TechTile tech={tech} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="grid gap-3 border-t border-line pt-8 md:grid-cols-12 md:items-baseline">
          <h3 className="text-lg md:col-span-3">Concepts</h3>
          <p className="text-lg md:col-span-9">{concepts.join(', ')}</p>
        </div>
      </div>
    </section>
  )
}
