import { EnergyDiagram } from '../components/EnergyDiagram'
import { Reveal } from '../components/Reveal'
import { TicketDiagram } from '../components/TicketDiagram'
import { projects, type Project } from '../data/content'

const diagrams = {
  energy: EnergyDiagram,
  tickets: TicketDiagram,
}

// Deliberately not clickable for now: both projects are still being built.
function ProjectCard({ project }: { project: Project }) {
  const Diagram = diagrams[project.id]

  return (
    <article className="flex h-full cursor-default flex-col overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="border-b border-line bg-bg p-5 sm:p-8">
        <Diagram />
      </div>

      <div className="flex grow flex-col p-6 sm:p-8">
        <p className="flex items-center gap-2 font-medium text-mandarin-text">
          <span className="size-2 rounded-full bg-mandarin" aria-hidden="true" />
          {project.status}
        </p>
        <h3 className="mt-3 text-2xl">{project.title}</h3>
        <p className="mt-1 text-muted">{project.kind}</p>
        <p className="mt-4 text-lg leading-snug">{project.summary}</p>

        <ul className="mt-5 list-disc space-y-2.5 pl-5 text-muted marker:text-mandarin">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <ul className="mt-auto flex flex-wrap gap-2 pt-7" aria-label="Technologies used">
          {project.tech.map((name) => (
            <li key={name} className="rounded-md bg-bg px-2.5 py-1 text-sm">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <h2 className="text-4xl sm:text-5xl">Projects</h2>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 100}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
