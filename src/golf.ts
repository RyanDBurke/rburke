// A round's hole-by-hole card: par and Ryan's score for holes 1-18.
export type Card = { pars: number[]; scores: number[] }
export type Round = { score: number; date: string; course: string; card?: Card }

// Laytonsville Golf Course, par 71 (36 out, 35 in), from its published scorecard.
const laytonsvillePars = [4, 4, 3, 5, 3, 5, 4, 4, 4, 4, 4, 3, 4, 4, 4, 3, 4, 5]

// Ryan's best round, shown on the golf tile. Its `card` shows when the tile is clicked. Replace it
// when the record falls.
export const best: Round = {
  score: 93, date: 'July 15, 2026', course: 'Laytonsville',
  card: { pars: laytonsvillePars, scores: [5, 4, 5, 7, 3, 6, 4, 6, 5, 6, 6, 5, 4, 5, 6, 5, 4, 7] },
}

export const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)

// A card split into its two nines, as on a paper scorecard. The back nine also carries the total.
export function nines(card: Card) {
  return [
    { label: 'Out', start: 0, total: false },
    { label: 'In', start: 9, total: true },
  ].map(({ label, start, total }) => ({
    label,
    holes: Array.from({ length: 9 }, (_, i) => ({
      number: start + i + 1,
      par: card.pars[start + i],
      score: card.scores[start + i],
    })),
    par: sum(card.pars.slice(start, start + 9)),
    score: sum(card.scores.slice(start, start + 9)),
    total: total ? { par: sum(card.pars), score: sum(card.scores) } : undefined,
  }))
}

// Scorecard markings: a circle under par, a box for a bogey, a double box for worse.
export function mark(score: number, par: number) {
  const diff = score - par
  if (diff < 0) return 'under'
  if (diff === 1) return 'bogey'
  if (diff >= 2) return 'double'
  return ''
}
