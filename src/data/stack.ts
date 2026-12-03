import {
  siApachekafka,
  siApachemaven,
  siDocker,
  siGin,
  siGit,
  siGithub,
  siGo,
  siH2database,
  siHibernate,
  siInfluxdb,
  siJsonwebtokens,
  siJunit5,
  siKeycloak,
  siOpenid,
  siPostgresql,
  siPostman,
  siPython,
  siRedis,
  siSpringboot,
  siSpringsecurity,
} from 'simple-icons'
import { javaPath } from './extraLogos'

export type Tech = {
  name: string
  /** SVG path of the logo. Tools without a public logo use `text` instead. */
  path?: string
  text?: string
  viewBox?: string
  /** Brand colour, and an optional lighter one for dark mode. */
  color: string
  colorDark?: string
}

type Icon = { path: string; hex: string }
type Colors = { color?: string; colorDark?: string }

function tech(name: string, icon: Icon, colors: Colors = {}): Tech {
  return { name, path: icon.path, color: `#${icon.hex}`, ...colors }
}

function textTech(name: string): Tech {
  return { name, text: name, color: 'var(--sea)' }
}

// For brands whose logo is black: follow the text colour of the theme.
const ink = { color: 'var(--ink)' }
const springGreen = { color: '#4C9A22', colorDark: '#6DB33F' }
const dockerBlue = { color: '#1D63ED', colorDark: '#5B93FF' }

export const stack: { title: string; items: Tech[] }[] = [
  {
    title: 'Languages',
    items: [
      {
        name: 'Java',
        path: javaPath,
        viewBox: '0 0 128 128',
        color: '#E0302E',
        colorDark: '#FF6B5E',
      },
      tech('Go', siGo, { color: '#0090B5', colorDark: '#00ADD8' }),
      tech('Python', siPython, { colorDark: '#5C9FD8' }),
      textTech('SQL'),
    ],
  },
  {
    title: 'Frameworks',
    items: [
      tech('Spring Boot', siSpringboot, springGreen),
      tech('Spring Security', siSpringsecurity, springGreen),
      tech('Spring Data JPA / Hibernate', siHibernate, { colorDark: '#B4C0C5' }),
      tech('JUnit', siJunit5, { color: '#1B8A54', colorDark: '#2FBF77' }),
      tech('Gin', siGin),
      textTech('pgx'),
    ],
  },
  {
    title: 'Messaging and security',
    items: [
      tech('Apache Kafka', siApachekafka, ink),
      tech('Keycloak', siKeycloak, ink),
      tech('OAuth2 / OIDC', siOpenid, { color: '#DB6D1C', colorDark: '#F78C40' }),
      tech('JWT', siJsonwebtokens, ink),
    ],
  },
  {
    title: 'Databases',
    items: [
      tech('PostgreSQL', siPostgresql, { colorDark: '#7C9BF5' }),
      tech('InfluxDB', siInfluxdb, { color: '#1287C9', colorDark: '#22ADF6' }),
      tech('Redis', siRedis),
      tech('H2', siH2database, { colorDark: '#5FA9D6' }),
    ],
  },
  {
    title: 'Tools',
    items: [
      tech('Docker', siDocker, dockerBlue),
      tech('Docker Compose', siDocker, dockerBlue),
      tech('Git', siGit),
      tech('GitHub', siGithub, ink),
      tech('Maven', siApachemaven, { colorDark: '#F0637A' }),
      textTech('sqlc'),
      tech('Postman', siPostman),
    ],
  },
]

export const concepts = [
  'Microservices',
  'Event-driven architecture',
  'REST API design',
  'System design',
  'OOP',
]
