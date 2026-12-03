import { firstName, lastName, type Word } from './nameGlyphs'

const SPACE = 260 // gap between the two words, in font units
const lineWidth = firstName.width + SPACE + lastName.width
const maxWidth = Math.max(firstName.width, lastName.width)

function WordShape({ word, startIndex }: { word: Word; startIndex: number }) {
  return (
    <svg viewBox={`0 -735 ${word.width} 940`} style={{ '--w': word.width }} aria-hidden="true">
      {word.letters.map((letter, i) => {
        // Cedillas hang below the letter, so they move down instead of up.
        const hangsBelow = 'Çş'.includes(letter.char)
        return (
          <g
            key={i}
            className="name-letter"
            style={{ '--i': startIndex + i, '--hop': hangsBelow ? '32px' : '-32px' }}
          >
            {letter.mark && (
              <g className="name-hop">
                <path className="name-mark" d={letter.mark} />
              </g>
            )}
            <path className="name-base" d={letter.base} />
          </g>
        )
      })}
    </svg>
  )
}

export function Name() {
  return (
    <h1 lang="tr">
      <span className="sr-only">Çağrı Taşöz</span>
      <span className="name" style={{ '--w-line': lineWidth, '--w-max': maxWidth }}>
        <WordShape word={firstName} startIndex={0} />
        <WordShape word={lastName} startIndex={firstName.letters.length} />
      </span>
    </h1>
  )
}
