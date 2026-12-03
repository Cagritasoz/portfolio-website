const GATE_X = 212
const SEAT_Y = 111.5 // centre of the free seat

// Starting positions of the competing requests.
const requests = Array.from({ length: 21 }, (_, i) => ({
  x: 22 + (i % 3) * 26 + (i % 2) * 8,
  y: 46 + Math.floor(i / 3) * 24,
}))
const WINNER = 10

const ROWS = 6
const COLS = 6
const FREE_SEAT = '2-0'
const taken = new Set(['0-2', '0-3', '1-1', '1-4', '2-3', '2-5', '3-2', '3-5', '4-0', '4-3', '5-1', '5-4'])

const seats = Array.from({ length: ROWS * COLS }, (_, i) => {
  const row = Math.floor(i / COLS)
  const col = i % COLS
  return { id: `${row}-${col}`, x: 266 + col * 27, y: 46 + row * 27.5 }
})

/** Many requests race for one seat. Exactly one of them gets it. */
export function TicketDiagram() {
  return (
    <svg
      className="diagram w-full"
      viewBox="0 0 440 250"
      role="img"
      aria-label="Thousands of concurrent requests race for the same seat. One passes the Redis hold and gets the seat, the rest are turned away."
    >
      {seats.map((seat) => {
        const shape = { x: seat.x, y: seat.y, width: 21, height: 21, rx: 5 }
        return (
          <g key={seat.id}>
            <rect
              className="box"
              {...shape}
              style={taken.has(seat.id) ? { fill: 'var(--line)' } : undefined}
            />
            {seat.id === FREE_SEAT && <rect className="flash ticket-seat" {...shape} />}
          </g>
        )
      })}

      <path className="wire dashed" d={`M${GATE_X} 40V100M${GATE_X} 123V210`} />

      {requests.map((request, i) => {
        const start = { '--x': `${request.x}px`, '--y': `${request.y}px` } as const

        if (i === WINNER) {
          return <circle key={i} r="6" className="dot ticket-winner" style={start} />
        }

        // Where the request hits the gate, and where it drifts off to after.
        const gateY = SEAT_Y + (request.y - SEAT_Y) * 0.5
        return (
          <circle
            key={i}
            r="4.5"
            className="ticket-loser"
            style={{
              ...start,
              '--gx': `${GATE_X - 9}px`,
              '--gy': `${gateY}px`,
              '--by': `${gateY + (request.y - SEAT_Y) * 0.3}px`,
              animationDelay: `${(i % 5) * 70}ms`,
            }}
          />
        )
      })}

      <text className="quiet" x="62" y="234">10,000 goroutines</text>
      <text className="quiet" x={GATE_X} y="234">Redis hold</text>
      <text className="quiet" x="344" y="234">1 booking</text>
    </svg>
  )
}
