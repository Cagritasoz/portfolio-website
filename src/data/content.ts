// All the text on the site lives here. Edit this file to change what it says.

export const profile = {
  role: 'Backend developer in İzmir, Türkiye',
  headline: 'I build distributed backend systems in Java, Spring Boot and Go.',
  summary:
    'I’m a 4th-year Computer Engineering student, comfortable reasoning about consistency, failure modes and clean architecture, and eager to grow in a production backend team.',
  email: 'cagritasoz@gmail.com',
  github: 'https://github.com/Cagritasoz',
  linkedin: 'https://www.linkedin.com/in/%C3%A7a%C4%9Fr%C4%B1-ta%C5%9F%C3%B6z-819642289/',
  cv: '/Cagri_Tasoz_CV.pdf',
  cvPreview: '/cv-preview.png',
}

export type Project = {
  id: 'energy' | 'tickets'
  title: string
  kind: string
  status: string
  summary: string
  points: string[]
  tech: string[]
}

export const projects: Project[] = [
  {
    id: 'energy',
    title: 'Home Energy Tracker',
    kind: 'Event-driven microservices',
    status: 'In progress',
    summary: 'A microservices platform with a database per service, run locally with Docker Compose.',
    points: [
      'A transactional outbox with a Kafka relay keeps database writes and published events consistent without distributed transactions.',
      'A cancellable account-deletion saga runs across services, Keycloak and Kafka, with idempotent consumers and a dead-letter topic.',
      'Keycloak is the OAuth2/OIDC provider. Services validate JWTs and share the OIDC subject as the user ID.',
      'User data lives in PostgreSQL, high-volume energy readings in InfluxDB as time series.',
    ],
    tech: [
      'Java 21',
      'Spring Boot 4',
      'Apache Kafka',
      'Keycloak',
      'PostgreSQL',
      'InfluxDB',
      'Docker Compose',
      'Maven',
      'Testcontainers',
      'GitHub Actions',
    ],
  },
  {
    id: 'tickets',
    title: 'Concurrent Ticket Booking System',
    kind: 'Go modular monolith',
    status: 'In progress',
    summary: 'A ticketing backend designed so that no ticket is ever sold twice.',
    points: [
      'Seat holds are prototyped in Redis and verified by a 10,000-goroutine test where exactly one concurrent booking wins.',
      'Concurrent edits are guarded by optimistic locking (ETag / If-Match) in row-locked transactions.',
      'The event schema uses versioned migrations and an exclusion constraint against overlapping events.',
      'Venue endpoints in Gin use keyset pagination and type-safe sqlc queries. Integration tests run against real Postgres in CI.',
    ],
    tech: [
      'Go 1.27',
      'Gin',
      'PostgreSQL 17',
      'pgx',
      'sqlc',
      'golang-migrate',
      'Redis',
      'Docker Compose',
      'Testcontainers',
      'golangci-lint',
      'GitHub Actions',
    ],
  },
]

// `start` and `end` are year + month/12. They position the bars on the timeline.
export const education = {
  range: { start: 2023, end: 2028 },
  items: [
    {
      title: 'B.Sc. Computer Engineering',
      school: 'İzmir Ekonomi Üniversitesi, İzmir, Türkiye',
      detail: 'GPA 3.18 / 4.00',
      dates: 'Sep 2023 – Jun 2027 (expected)',
      start: 2023 + 8 / 12,
      end: 2027 + 6 / 12,
      highlight: false,
    },
    {
      title: 'Erasmus Exchange, Computer Engineering',
      school: 'Technische Hochschule Würzburg-Schweinfurt, Würzburg, Germany',
      detail: 'Coursework in backend development and systems engineering',
      dates: 'Oct 2025 – Feb 2026',
      start: 2025 + 9 / 12,
      end: 2026 + 2 / 12,
      highlight: true,
    },
  ],
  languages: [
    { name: 'Turkish', level: 'Native' },
    { name: 'English', level: 'C2' },
    { name: 'German', level: 'A2' },
  ],
}
