/** Outbox pattern: service -> database + outbox -> Kafka -> consumer. */
export function EnergyDiagram() {
  return (
    <svg
      className="diagram w-full"
      viewBox="0 0 440 250"
      role="img"
      aria-label="A service writes its data and an outbox row in one transaction. A relay publishes the outbox row to Kafka, a consumer handles it, and failed events go to a dead-letter topic."
    >
      <path className="wire" d="M92 122H122M212 146H358M397 168V206" />

      <rect className="box" x="12" y="100" width="80" height="44" rx="8" />
      <text x="52" y="127">Service</text>

      <rect className="box" x="122" y="46" width="100" height="130" rx="10" />
      <text x="172" y="68">PostgreSQL</text>
      <rect className="box" x="132" y="80" width="80" height="36" rx="6" />
      <rect className="flash energy-tx" x="132" y="80" width="80" height="36" rx="6" />
      <text x="172" y="103">data</text>
      <rect className="box" x="132" y="128" width="80" height="36" rx="6" />
      <rect className="flash energy-tx" x="132" y="128" width="80" height="36" rx="6" />
      <text x="172" y="151">outbox</text>
      <text className="quiet" x="172" y="198">one transaction</text>

      <text className="quiet" x="242" y="138">relay</text>

      <rect className="box" x="262" y="128" width="70" height="36" rx="6" />
      <path
        className="wire"
        style={{ stroke: 'var(--line)' }}
        d="M279.5 128V164M297 128V164M314.5 128V164"
      />
      <text x="297" y="118">Kafka</text>

      <rect className="box" x="358" y="124" width="78" height="44" rx="8" />
      <rect className="flash energy-ok" x="358" y="124" width="78" height="44" rx="8" />
      <text x="397" y="151">Consumer</text>

      <rect className="box dashed" x="306" y="206" width="130" height="34" rx="8" />
      <rect className="flash energy-dlq" x="306" y="206" width="130" height="34" rx="8" />
      <text className="quiet" x="371" y="228">dead-letter topic</text>

      <circle className="dot energy-dot" r="6" />
    </svg>
  )
}
