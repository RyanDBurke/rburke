// Ryan's best round of golf: par and Ryan's score for holes 1-18. Replace it when the record falls.
export const best = {
  score: 93,
  date: 'July 15, 2026',
  course: 'Laytonsville',
  // From Laytonsville Golf Course's published scorecard: par 71 (36 out, 35 in).
  pars: [4, 4, 3, 5, 3, 5, 4, 4, 4, 4, 4, 3, 4, 4, 4, 3, 4, 5],
  scores: [5, 4, 5, 7, 3, 6, 4, 6, 5, 6, 6, 5, 4, 5, 6, 5, 4, 7],
}

export const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
